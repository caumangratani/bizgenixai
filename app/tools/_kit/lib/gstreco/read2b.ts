// Read a GSTR-2B downloaded from the GST portal (Returns > GSTR-2B > Download Excel or JSON) into Doc rows.
// Excel: sheets "B2B", "B2BA", "B2B-CDNR" and "B2B-CDNRA" are read. The header sits on two rows
// (e.g. "Invoice Details" above "Invoice number"), so the two rows are merged column by column.
// Other sheets (ISD, IMPG, ECO, rejected or reversal sheets) are counted and listed, not matched.
// JSON: data.docdata.b2b[].inv[], b2ba[], cdnr[].nt[], cdnra[]. Amounts are on the document or in items[].
import { parseAmount, parseDate } from '../format';
import { normGstin } from './normalise';
import type { Doc, DocType } from './types';

export type SheetRows = { name: string; rows: unknown[][] };
export type Read2bResult = { docs: Doc[]; info: { sheet: string; rows: number; used: boolean }[]; gstin?: string; period?: string; warnings: string[] };

const n = (s: unknown) => String(s ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
const num = (v: unknown) => { const x = parseAmount(v); return isFinite(x) ? x : 0; };
const cellText = (v: unknown) => (v == null ? '' : v instanceof Date ? v.toISOString().slice(0, 10) : String(v).trim());

const COLS: Record<string, string[]> = {
  gstin: ['gstinofsupplier', 'suppliergstin', 'gstinuin', 'gstin'],
  name: ['tradelegalname', 'tradename', 'legalname', 'suppliername'],
  invNo: ['invoicenumber', 'notenumber', 'invoiceno', 'noteno', 'documentnumber'],
  invDate: ['invoicedate', 'notedate', 'documentdate'],
  invType: ['notetype', 'invoicetype'],
  invValue: ['invoicevalue', 'notevalue'],
  taxable: ['taxablevalue'],
  igst: ['integratedtax', 'igst'],
  cgst: ['centraltax', 'cgst'],
  sgst: ['stateuttax', 'statetax', 'sgst'],
  cess: ['cess'],
  period: ['period'],
  itc: ['itcavailability'],
  reason: ['reason'],
  rcm: ['reversecharge'],
};

/** Index of the column for a field. `last` picks the last match (amendment sheets list original details first). */
function findCol(headers: string[], field: string, last = false): number {
  const keys = COLS[field];
  const hs = headers.map(n);
  for (const k of keys) {
    const idx = hs.map((h, i) => (h === k || (h.includes(k) && !(field === 'period' && h.includes('filingdate'))) ? i : -1)).filter((i) => i >= 0);
    if (idx.length) return last ? idx[idx.length - 1] : idx[0];
  }
  return -1;
}

const SHEETS: Record<string, { type: 'inv' | 'note'; amended: boolean }> = {
  b2b: { type: 'inv', amended: false },
  b2ba: { type: 'inv', amended: true },
  b2bcdnr: { type: 'note', amended: false },
  b2bcdnra: { type: 'note', amended: true },
};

function noteType(v: unknown): DocType {
  const s = n(v);
  if (s.startsWith('d')) return 'DN';
  return 'CN';
}

/** Turn a flat or two-row-header sheet into Doc rows. Exported so a single-sheet CSV/XLSX in 2B layout also works. */
export function docsFromSheet(sheet: SheetRows, kind: { type: 'inv' | 'note'; amended: boolean } = { type: 'inv', amended: false }): Doc[] {
  const rows = sheet.rows.map((r) => (r ?? []).map(cellText));
  const hr = rows.findIndex((r, i) => i < 30 && r.some((c) => ['gstinofsupplier', 'suppliergstin'].includes(n(c))));
  if (hr < 0) return [];
  const top = rows[hr];
  const sub = rows[hr + 1] ?? [];
  const subIsHeader = sub.some((c) => /invoicenumber|notenumber|integratedtax|taxablevalue/.test(n(c))) && !sub.some((c) => /^\d{2}[A-Z]{5}\d{4}/.test(c));
  const width = Math.max(top.length, sub.length);
  const headers = Array.from({ length: width }, (_, c) => (subIsHeader && sub[c] ? sub[c] : top[c] ?? ''));
  const start = hr + (subIsHeader ? 2 : 1);
  const amended = kind.amended;
  const col = Object.fromEntries(Object.keys(COLS).map((f) => [f, findCol(headers, f, amended && (f === 'invNo' || f === 'invDate' || f === 'gstin'))])) as Record<string, number>;
  const out: Doc[] = [];
  for (let i = start; i < rows.length; i++) {
    const r = rows[i];
    const gstin = normGstin(r[col.gstin]);
    const invNo = col.invNo >= 0 ? (r[col.invNo] ?? '').trim() : '';
    if (!gstin || !invNo || !/^\d{2}[0-9A-Z]{13}$/.test(gstin)) continue;
    const itcRaw = col.itc >= 0 ? n(r[col.itc]) : '';
    out.push({
      src: '2b', row: i + 1, sheet: sheet.name,
      gstin, name: col.name >= 0 ? r[col.name] ?? '' : '', invNo,
      invDate: col.invDate >= 0 ? parseDate(r[col.invDate]) : null,
      docType: kind.type === 'note' ? noteType(col.invType >= 0 ? r[col.invType] : 'C') : 'INV',
      taxable: Math.abs(num(r[col.taxable])), igst: Math.abs(num(r[col.igst])), cgst: Math.abs(num(r[col.cgst])), sgst: Math.abs(num(r[col.sgst])), cess: Math.abs(num(r[col.cess])),
      invValue: Math.abs(num(r[col.invValue])),
      period: col.period >= 0 ? r[col.period] : undefined,
      itcAvailable: itcRaw ? !itcRaw.startsWith('n') : undefined,
      reason: col.reason >= 0 ? r[col.reason] || undefined : undefined,
      rcm: col.rcm >= 0 ? n(r[col.rcm]).startsWith('y') : undefined,
      amended,
    });
  }
  return out;
}

export function docsFrom2bSheets(sheets: SheetRows[]): Read2bResult {
  const docs: Doc[] = [];
  const info: Read2bResult['info'] = [];
  const warnings: string[] = [];
  let gstin: string | undefined, period: string | undefined;
  for (const s of sheets) {
    const key = n(s.name);
    const kind = SHEETS[key];
    const filled = s.rows.filter((r) => (r ?? []).some((c) => c != null && String(c).trim() !== '')).length;
    if (kind) {
      const d = docsFromSheet(s, kind);
      docs.push(...d);
      info.push({ sheet: s.name, rows: d.length, used: true });
    } else {
      info.push({ sheet: s.name, rows: filled, used: false });
    }
    // The "Read me" sheet carries the recipient GSTIN and the tax period.
    if (key === 'readme' || key === 'itcavailable') {
      for (const r of s.rows) {
        const cells = (r ?? []).map(cellText);
        const ig = cells.findIndex((c) => n(c) === 'gstin');
        if (ig >= 0 && !gstin) gstin = normGstin(cells.slice(ig + 1).find((c) => c));
        const ip = cells.findIndex((c) => n(c) === 'taxperiod');
        if (ip >= 0 && !period) period = cells.slice(ip + 1).find((c) => c);
      }
    }
  }
  if (!info.some((x) => x.used)) {
    // Not a portal workbook: try the first sheet as a flat 2B-style table.
    const first = sheets[0];
    if (first) { const d = docsFromSheet(first); docs.push(...d); if (d.length) info.push({ sheet: `${first.name} (read as a 2B table)`, rows: d.length, used: true }); }
  }
  if (!docs.length) warnings.push('No invoices found. Use the Excel or JSON downloaded from the GST portal (Returns > GSTR-2B), or map the columns of your file.');
  return { docs, info, gstin, period, warnings };
}

type J = Record<string, unknown>;
const arr = (v: unknown): J[] => (Array.isArray(v) ? (v as J[]) : []);
function amounts(d: J) {
  const items = arr(d.items ?? d.itms);
  const pick = (k: string) => (d[k] != null ? num(d[k]) : items.reduce((s, it) => s + num((it as J)[k] ?? ((it as J).itm_det as J | undefined)?.[k]), 0));
  return { taxable: Math.abs(pick('txval')), igst: Math.abs(pick('igst')), cgst: Math.abs(pick('cgst')), sgst: Math.abs(pick('sgst')), cess: Math.abs(pick('cess')) };
}
const yesNo = (v: unknown) => (v == null || v === '' ? undefined : !String(v).toUpperCase().startsWith('N'));

export function docsFrom2bJson(obj: unknown): Read2bResult {
  const root = obj as J;
  const data = (root?.data as J) ?? root;
  const dd = ((data?.docdata as J) ?? (root?.docdata as J) ?? ((data?.data as J)?.docdata as J)) as J | undefined;
  const warnings: string[] = [];
  if (!dd) return { docs: [], info: [], warnings: ['This JSON does not look like a GSTR-2B download (no "docdata" section).'] };
  const docs: Doc[] = [];
  const info: Read2bResult['info'] = [];
  const add = (section: string, list: J[], kind: 'inv' | 'note', amended: boolean) => {
    let count = 0;
    for (const s of list) {
      const docsOf = kind === 'inv' ? arr(s.inv) : arr(s.nt);
      docsOf.forEach((d) => {
        count++;
        docs.push({
          src: '2b', row: count, sheet: section,
          gstin: normGstin(s.ctin), name: String(s.trdnm ?? ''),
          invNo: String((kind === 'inv' ? d.inum : d.ntnum) ?? ''),
          invDate: parseDate(d.dt),
          docType: kind === 'inv' ? 'INV' : String(d.typ ?? d.ntty ?? 'C').toUpperCase().startsWith('D') ? 'DN' : 'CN',
          ...amounts(d),
          invValue: Math.abs(num(d.val)),
          period: String(s.supprd ?? ''),
          itcAvailable: yesNo(d.itcavl),
          reason: d.rsn ? String(d.rsn) : undefined,
          rcm: d.rev != null ? String(d.rev).toUpperCase().startsWith('Y') : undefined,
          amended,
        });
      });
    }
    info.push({ sheet: section, rows: count, used: true });
  };
  add('B2B', arr(dd.b2b), 'inv', false);
  add('B2BA', arr(dd.b2ba), 'inv', true);
  add('B2B-CDNR', arr(dd.cdnr), 'note', false);
  add('B2B-CDNRA', arr(dd.cdnra), 'note', true);
  for (const k of Object.keys(dd)) if (!['b2b', 'b2ba', 'cdnr', 'cdnra'].includes(k)) info.push({ sheet: k.toUpperCase(), rows: arr(dd[k]).length, used: false });
  if (!docs.length) warnings.push('No B2B invoices or notes found in this GSTR-2B JSON.');
  return { docs: docs.filter((d) => d.gstin && d.invNo), info, gstin: data?.gstin ? String(data.gstin) : undefined, period: data?.rtnprd ? String(data.rtnprd) : undefined, warnings };
}
