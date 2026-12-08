// Read a purchase register (TallyPrime: Display More Reports > Account Books > Purchase Register, Alt+E to Excel,
// with "Supplier Invoice No.", "Supplier Invoice Date" and "GSTIN/UIN" switched on via F12/F8; or any Excel/CSV) into Doc rows.
// Tally puts each tax ledger in its own column ("Input CGST 9%", "Input CGST 2.5%"), so tax heads and the taxable
// value can be the sum of several columns.
import Papa from 'papaparse';
import { parseAmount, parseDate } from '../format';
import { trimToHeader } from '../readfile';
import { guessColumn, type Table } from '../csv';
import { normGstin } from './normalise';
import type { Doc } from './types';

export type BooksMap = {
  gstin: string; name: string; invNo: string; invDate: string; vchType: string; invValue: string;
  taxable: string[]; igst: string[]; cgst: string[]; sgst: string[]; cess: string[];
};
export const EMPTY_MAP: BooksMap = { gstin: '', name: '', invNo: '', invDate: '', vchType: '', invValue: '', taxable: [], igst: [], cgst: [], sgst: [], cess: [] };

export const BOOKS_FIELDS: { key: keyof BooksMap; label: string; multi?: boolean; required?: boolean }[] = [
  { key: 'gstin', label: 'Supplier GSTIN', required: true },
  { key: 'invNo', label: 'Supplier invoice no.', required: true },
  { key: 'invDate', label: 'Supplier invoice date' },
  { key: 'name', label: 'Supplier name' },
  { key: 'vchType', label: 'Voucher type (optional)' },
  { key: 'invValue', label: 'Invoice value / gross total' },
  { key: 'taxable', label: 'Taxable value', multi: true },
  { key: 'igst', label: 'IGST', multi: true },
  { key: 'cgst', label: 'CGST', multi: true },
  { key: 'sgst', label: 'SGST / UTGST', multi: true },
  { key: 'cess', label: 'Cess', multi: true },
];

/** CSV text (possibly with a company name and period above the header) to a Table. */
export function csvToTable(text: string): Table {
  const res = Papa.parse<string[]>(text.trim(), { skipEmptyLines: 'greedy' });
  const rows = trimToHeader(res.data.map((r) => r.map((c) => String(c ?? '').trim())));
  const headers = (rows[0] ?? []).map((h, i) => h || `Column ${i + 1}`);
  const seen = new Map<string, number>();
  const uniq = headers.map((h) => { const k = seen.get(h) ?? 0; seen.set(h, k + 1); return k ? `${h} (${k + 1})` : h; });
  return { headers: uniq, rows: rows.slice(1).map((r) => Object.fromEntries(uniq.map((h, i) => [h, r[i] ?? '']))) };
}

const low = (s: string) => s.toLowerCase();
const isSalesOrPurchase = (h: string) => /purchase|sales|sale\b/.test(low(h));

/** Best guess of each column from the header names. */
export function guessBooksMap(headers: string[]): BooksMap {
  const m: BooksMap = { ...EMPTY_MAP, taxable: [], igst: [], cgst: [], sgst: [], cess: [] };
  m.gstin = guessColumn(headers, ['gstin/uin', 'party gstin', 'supplier gstin', 'gstin of supplier', 'gstin', 'gst no', 'gstn']);
  m.invNo = guessColumn(headers, ['supplier invoice no.', 'supplier invoice no', 'supplier inv no', 'supplier invoice number', 'invoice number', 'invoice no', 'bill no', 'reference no', 'ref no', 'voucher ref', 'voucher no.', 'voucher no']);
  m.invDate = guessColumn(headers, ['supplier invoice date', 'invoice date', 'bill date', 'reference date', 'date']);
  m.name = guessColumn(headers, ['particulars', 'party name', 'supplier name', "party's name", 'supplier', 'party', 'vendor', 'name']);
  m.vchType = guessColumn(headers, ['voucher type', 'vch type', 'type']);
  m.invValue = guessColumn(headers, ['gross total', 'invoice value', 'invoice amount', 'bill amount', 'total amount', 'total', 'value']);
  const taken = new Set([m.gstin, m.invNo, m.invDate, m.name, m.vchType, m.invValue].filter(Boolean));
  for (const h of headers) {
    if (taken.has(h)) continue;
    const s = low(h);
    if (isSalesOrPurchase(h) && !/voucher|gstin|type|no\.?$/.test(s)) { m.taxable.push(h); continue; }
    if (/taxable|assessable/.test(s)) { m.taxable.push(h); continue; }
    if (/cess/.test(s)) { m.cess.push(h); continue; }
    if (/igst|integrated/.test(s)) { m.igst.push(h); continue; }
    if (/cgst|central tax/.test(s)) { m.cgst.push(h); continue; }
    if (/sgst|utgst|state tax|state\/ut/.test(s)) { m.sgst.push(h); continue; }
  }
  return m;
}

const num = (v: unknown) => { const x = parseAmount(v); return isFinite(x) ? x : 0; };
const sum = (r: Record<string, string>, cols: string[]) => cols.reduce((s, c) => s + num(r[c]), 0);

export function docsFromBooks(table: Table, map: BooksMap): { docs: Doc[]; skipped: number } {
  const docs: Doc[] = [];
  let skipped = 0;
  table.rows.forEach((r, i) => {
    const invNo = (r[map.invNo] ?? '').trim();
    const name = map.name ? (r[map.name] ?? '').trim() : '';
    if (!invNo || /^(grand )?total/i.test(name) || /^(grand )?total/i.test(invNo)) { skipped++; return; }
    let igst = sum(r, map.igst), cgst = sum(r, map.cgst), sgst = sum(r, map.sgst), cess = sum(r, map.cess);
    const invValueRaw = map.invValue ? num(r[map.invValue]) : 0;
    let taxable = map.taxable.length ? sum(r, map.taxable) : 0;
    const vt = map.vchType ? low(r[map.vchType] ?? '') : '';
    const negative = invValueRaw < 0 || taxable < 0 || igst + cgst + sgst < 0;
    const isNote = /debit note|credit note|purchase return/.test(vt) || negative;
    igst = Math.abs(igst); cgst = Math.abs(cgst); sgst = Math.abs(sgst); cess = Math.abs(cess); taxable = Math.abs(taxable);
    const invValue = Math.abs(invValueRaw);
    if (!map.taxable.length && invValue) taxable = Math.max(0, invValue - igst - cgst - sgst - cess);
    if (!taxable && !igst && !cgst && !sgst && !invValue) { skipped++; return; }
    docs.push({
      src: 'books', row: i + 2, sheet: 'Purchase register',
      gstin: normGstin(r[map.gstin]), name, invNo,
      invDate: map.invDate ? parseDate(r[map.invDate]) : null,
      // A debit note or purchase return in your books answers the supplier's credit note in the 2B.
      docType: isNote ? 'CN' : 'INV',
      taxable, igst, cgst, sgst, cess, invValue,
    });
  });
  return { docs, skipped };
}
