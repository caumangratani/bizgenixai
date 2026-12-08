// The matching engine for /tools/gst-reconciliation. Pure functions, no browser APIs, so it can be tested in Node.
//
// Order of passes (each pass only sees rows the earlier passes left unpaired):
//   0. Duplicates: the same GSTIN + document type + strict invoice key twice in one file. Extra copies are set aside.
//   1. Exact: same GSTIN, same document type, same strict invoice key.
//   2. Number format: same GSTIN and type, same loose key (FY tokens, prefixes, separators, zeros removed), one candidate each side.
//   3. Amount and date: same GSTIN and type, taxable value and total tax within tolerance, dates within the day limit, one candidate each side.
//   4. GSTIN differs: same loose key, taxable value and tax within tolerance, dates within the limit, different GSTIN.
// Then each pair is graded, and the leftovers become "in books, not in 2B" or "in 2B, not in books".
import { checkGstin } from '../gst';
import { invKey, invLoose, monthLabel, periodYm, reasonText, round2, ym } from './normalise';
import { DEFAULT_OPTIONS, totalTax, type Category, type Diff, type Doc, type Options, type ResultRow, type Summary } from './types';

const ZERO: Diff = { taxable: 0, igst: 0, cgst: 0, sgst: 0, cess: 0, tax: 0 };
const fmt = (n: number) => n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const dayGap = (a: Date | null, b: Date | null) => (a && b ? Math.abs(Math.round((a.getTime() - b.getTime()) / 86400000)) : 0);

function within(a: number, b: number, o: Options) {
  const limit = Math.max(o.tolerance, (Math.max(Math.abs(a), Math.abs(b)) * o.tolerancePct) / 100);
  return Math.abs(a - b) <= limit + 1e-9;
}

const strictK = (d: Doc) => `${d.gstin}|${d.docType}|${invKey(d.invNo)}`;
const looseK = (d: Doc) => `${d.gstin}|${d.docType}|${invLoose(d.invNo)}`;

function splitDuplicates(docs: Doc[]) {
  const seen = new Map<string, Doc>();
  const keep: Doc[] = [];
  const dups: { doc: Doc; first: Doc }[] = [];
  for (const d of docs) {
    const k = strictK(d);
    const first = seen.get(k);
    if (first) dups.push({ doc: d, first });
    else { seen.set(k, d); keep.push(d); }
  }
  return { keep, dups };
}

type Pair = { a: Doc; b: Doc; how: NonNullable<ResultRow['how']> };

/** Pair rows of `a` (2B) and `b` (books) that share a key. With `unique`, pair only when the key is unique on both sides. */
function pairBy(a: Doc[], b: Doc[], key: (d: Doc) => string, how: Pair['how'], unique: boolean, ok: (x: Doc, y: Doc) => boolean = () => true) {
  const mapB = new Map<string, Doc[]>();
  for (const d of b) { const k = key(d); if (!mapB.has(k)) mapB.set(k, []); mapB.get(k)!.push(d); }
  const countA = new Map<string, number>();
  if (unique) for (const d of a) countA.set(key(d), (countA.get(key(d)) ?? 0) + 1);
  const pairs: Pair[] = [];
  const usedB = new Set<Doc>();
  const restA: Doc[] = [];
  for (const d of a) {
    const k = key(d);
    const cands = (mapB.get(k) ?? []).filter((x) => !usedB.has(x) && ok(d, x));
    if (cands.length === 0 || (unique && (cands.length > 1 || (countA.get(k) ?? 0) > 1))) { restA.push(d); continue; }
    usedB.add(cands[0]);
    pairs.push({ a: d, b: cands[0], how });
  }
  return { pairs, restA, restB: b.filter((x) => !usedB.has(x)) };
}

function diffOf(b2b: Doc, books: Doc): Diff {
  const d = {
    taxable: round2(books.taxable - b2b.taxable),
    igst: round2(books.igst - b2b.igst),
    cgst: round2(books.cgst - b2b.cgst),
    sgst: round2(books.sgst - b2b.sgst),
    cess: round2(books.cess - b2b.cess),
    tax: 0,
  };
  d.tax = round2(d.igst + d.cgst + d.sgst + d.cess);
  return d;
}

function gradePair(p: Pair, o: Options): ResultRow {
  const b2b = p.a, books = p.b;
  const diff = diffOf(b2b, books);
  const reasons: string[] = [];
  let valueIssue = false;
  if (!within(books.taxable, b2b.taxable, o)) { valueIssue = true; reasons.push(`Taxable value differs by ₹${fmt(diff.taxable)} (books ${fmt(books.taxable)}, 2B ${fmt(b2b.taxable)}).`); }
  for (const h of ['igst', 'cgst', 'sgst', 'cess'] as const) {
    if (!within(books[h], b2b[h], o)) { valueIssue = true; reasons.push(`${h.toUpperCase()} differs by ₹${fmt(diff[h])} (books ${fmt(books[h])}, 2B ${fmt(b2b[h])}).`); }
  }
  if ((books.igst > 0) !== (b2b.igst > 0) && (books.cgst + books.sgst > 0 || b2b.cgst + b2b.sgst > 0)) {
    reasons.push('One side shows IGST and the other CGST + SGST: check the place of supply.');
  }
  const gap = dayGap(books.invDate, b2b.invDate);
  const dateIssue = gap > o.dateDays;
  if (dateIssue) reasons.push(`Invoice date differs by ${gap} days.`);
  const numberIssue = p.how === 'amount-and-date';
  if (p.how === 'number-format') reasons.push(`Invoice number written differently: books "${books.invNo}", 2B "${b2b.invNo}".`);
  if (numberIssue) reasons.push(`Invoice number differs: books "${books.invNo}", 2B "${b2b.invNo}". Matched on GSTIN, amount and date; confirm with the bill.`);
  if (b2b.rcm) reasons.push('Reverse charge: pay this tax in cash under reverse charge first; the ITC follows that payment.');
  if (b2b.amended) reasons.push('From an amendment sheet in the GSTR-2B: the supplier revised this document.');

  // Period: compare the month you booked it in with the month the supplier reported it in.
  const bookedYm = ym(books.invDate);
  const reportedYm = periodYm(b2b.period) || o.returnPeriod || '';
  const periodIssue = !!bookedYm && !!reportedYm && bookedYm !== reportedYm;
  if (periodIssue) reasons.push(`Booked in ${monthLabel(bookedYm)}; the supplier reported it for ${monthLabel(reportedYm)}. ITC follows the GSTR-2B in which it appears, so check which month's GSTR-3B claimed it.`);

  const booksTax = totalTax(books), b2bTax = totalTax(b2b);
  let cat: Category;
  let itcAtRisk = 0;
  if (b2b.itcAvailable === false) {
    cat = 'itcNotAvailable';
    itcAtRisk = booksTax;
    reasons.unshift(`GSTR-2B says ITC is not available${b2b.reason ? ` (reason: ${reasonText(b2b.reason)})` : ''}.`);
  } else if (valueIssue || dateIssue || numberIssue) {
    cat = 'partial';
    itcAtRisk = Math.max(0, round2(booksTax - b2bTax));
    if (b2b.docType === 'CN') itcAtRisk = Math.max(0, round2(b2bTax - booksTax)); // a larger credit note in 2B means more ITC to reverse
  } else if (periodIssue) {
    cat = 'wrongPeriod';
  } else {
    cat = 'matched';
  }
  return { cat, reasons, b2b, books, diff, itcAtRisk, itcNotBooked: 0, how: p.how };
}

export function reconcile(docs2b: Doc[], docsBooks: Doc[], options: Partial<Options> = {}): { rows: ResultRow[]; summary: Summary } {
  const o: Options = { ...DEFAULT_OPTIONS, ...options };
  const rows: ResultRow[] = [];

  const d2 = splitDuplicates(docs2b);
  const db = splitDuplicates(docsBooks);
  for (const { doc, first } of d2.dups) {
    rows.push({ cat: 'duplicate', b2b: doc, diff: ZERO, itcAtRisk: 0, itcNotBooked: 0,
      reasons: [`Appears more than once in the GSTR-2B (also row ${first.row}${first.sheet ? `, ${first.sheet}` : ''}). Check whether the supplier reported it twice.`] });
  }
  for (const { doc, first } of db.dups) {
    rows.push({ cat: 'duplicate', books: doc, diff: ZERO, itcAtRisk: doc.docType === 'INV' ? totalTax(doc) : 0, itcNotBooked: 0,
      reasons: [`Entered more than once in your books (also row ${first.row}). If both entries claimed ITC, one is a double claim.`] });
  }

  // Pass 1-4.
  const p1 = pairBy(d2.keep, db.keep, strictK, 'exact', false);
  const p2 = pairBy(p1.restA, p1.restB, looseK, 'number-format', true);
  const amountKey = (d: Doc) => `${d.gstin}|${d.docType}`;
  const p3 = pairBy(p2.restA, p2.restB, amountKey, 'amount-and-date', true,
    (x, y) => within(x.taxable, y.taxable, o) && within(totalTax(x), totalTax(y), o) && dayGap(x.invDate, y.invDate) <= o.dateDays);
  // unique on GSTIN alone is too strict for pass 3 when a supplier has many bills; retry per amount bucket.
  const p3b = pairBy(p3.restA, p3.restB, (d) => `${d.gstin}|${d.docType}|${Math.round(d.taxable)}`, 'amount-and-date', true,
    (x, y) => within(x.taxable, y.taxable, o) && within(totalTax(x), totalTax(y), o) && dayGap(x.invDate, y.invDate) <= o.dateDays);
  const p4 = pairBy(p3b.restA, p3b.restB, (d) => `${d.docType}|${invLoose(d.invNo)}`, 'gstin-differs', true,
    (x, y) => x.gstin !== y.gstin && within(x.taxable, y.taxable, o) && within(totalTax(x), totalTax(y), o) && dayGap(x.invDate, y.invDate) <= o.dateDays);

  for (const p of [...p1.pairs, ...p2.pairs, ...p3.pairs, ...p3b.pairs]) rows.push(gradePair(p, o));
  for (const p of p4.pairs) {
    const r = gradePair(p, o);
    const chk = checkGstin(p.b.gstin);
    const sameStatePan = p.a.gstin.slice(0, 12) === p.b.gstin.slice(0, 12);
    const samePan = p.a.gstin.slice(2, 12) === p.b.gstin.slice(2, 12);
    const hint = sameStatePan ? ' Same state and PAN, so it is most likely a typo in the last characters: correct the party master.'
      : samePan ? ' Same PAN, different state or registration: check which branch of the supplier billed you.' : '';
    r.cat = 'wrongGstin';
    r.itcAtRisk = totalTax(p.b);
    r.reasons.unshift(`GSTIN differs: books ${p.b.gstin || '(blank)'}, 2B ${p.a.gstin}.${!chk.ok ? ' The GSTIN in your books fails the GSTIN format or check digit.' : ''}${hint}`);
    rows.push(r);
  }

  for (const d of p4.restA) {
    const tax = totalTax(d);
    if (d.itcAvailable === false) {
      rows.push({ cat: 'itcNotAvailable', b2b: d, diff: ZERO, itcAtRisk: 0, itcNotBooked: 0,
        reasons: [`In the GSTR-2B with ITC not available${d.reason ? ` (reason: ${reasonText(d.reason)})` : ''}, and not in your books.`] });
      continue;
    }
    const reasons: string[] = [];
    const reportedYm = periodYm(d.period) || o.returnPeriod || '';
    if (d.docType === 'CN') reasons.push('Supplier credit note not in your books: the ITC on it has to be reduced once you accept it in IMS.');
    else reasons.push('Reported by the supplier but not found in your purchase register. Book it if it is genuine; if you never received it, reject it in IMS and ask the supplier.');
    if (ym(d.invDate) && reportedYm && ym(d.invDate) < reportedYm) reasons.push(`Invoice dated ${monthLabel(ym(d.invDate))} but reported for ${monthLabel(reportedYm)}: you may have booked it in an earlier month.`);
    if (d.rcm) reasons.push('Reverse charge supply.');
    rows.push({ cat: 'missingBooks', b2b: d, diff: ZERO, reasons,
      itcAtRisk: d.docType === 'CN' ? tax : 0, itcNotBooked: d.docType === 'CN' ? 0 : tax });
  }
  for (const d of p4.restB) {
    const chk = d.gstin ? checkGstin(d.gstin) : null;
    const reasons = ['Not in this GSTR-2B. ITC can be claimed only once the supplier reports it and it appears in your GSTR-2B (section 16(2)(aa), rule 36(4)). Follow up with the supplier; it may come in a later month.'];
    if (!d.gstin) reasons.push('No supplier GSTIN in your books for this entry.');
    else if (chk && !chk.ok) reasons.push(`The GSTIN in your books looks wrong: ${chk.problems.join(' ')}`);
    rows.push({ cat: chk && !chk.ok ? 'wrongGstin' : 'missing2b', books: d, diff: ZERO, reasons,
      itcAtRisk: d.docType === 'CN' ? 0 : totalTax(d), itcNotBooked: 0 });
  }

  const counts = { matched: 0, partial: 0, missing2b: 0, missingBooks: 0, duplicate: 0, wrongGstin: 0, wrongPeriod: 0, itcNotAvailable: 0 } as Record<Category, number>;
  for (const r of rows) counts[r.cat]++;
  const signed = (d: Doc) => (d.docType === 'CN' ? -1 : 1) * totalTax(d);
  const summary: Summary = {
    counts,
    itcIn2b: round2(docs2b.reduce((s, d) => s + signed(d), 0)),
    itcIn2bAvailable: round2(docs2b.filter((d) => d.itcAvailable !== false).reduce((s, d) => s + signed(d), 0)),
    itcInBooks: round2(docsBooks.reduce((s, d) => s + signed(d), 0)),
    itcAtRisk: round2(rows.reduce((s, r) => s + r.itcAtRisk, 0)),
    itcNotBooked: round2(rows.reduce((s, r) => s + r.itcNotBooked, 0)),
    docs2b: docs2b.length,
    docsBooks: docsBooks.length,
  };
  const order: Category[] = ['partial', 'missing2b', 'missingBooks', 'wrongGstin', 'itcNotAvailable', 'duplicate', 'wrongPeriod', 'matched'];
  rows.sort((x, y) => order.indexOf(x.cat) - order.indexOf(y.cat) || (y.itcAtRisk + y.itcNotBooked) - (x.itcAtRisk + x.itcNotBooked));
  return { rows, summary };
}
