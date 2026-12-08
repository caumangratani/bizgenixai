// Build the downloadable Excel report: a summary sheet, one sheet per category, and every row in one sheet.
import { fmtDate } from '../format';
import { buildXlsx, type Cell, type XSheet } from './xlsx';
import { CATEGORIES, totalTax, type Doc, type ResultRow, type Summary } from './types';

const HEAD = ['Status', 'Supplier GSTIN (2B)', 'Supplier GSTIN (books)', 'Supplier name', 'Doc type',
  'Invoice no. (2B)', 'Invoice no. (books)', 'Invoice date (2B)', 'Invoice date (books)', 'Supplier period (2B)',
  'Taxable (2B)', 'Taxable (books)', 'IGST (2B)', 'IGST (books)', 'CGST (2B)', 'CGST (books)', 'SGST (2B)', 'SGST (books)',
  'Cess (2B)', 'Cess (books)', 'Total tax (2B)', 'Total tax (books)', 'Tax difference (books - 2B)',
  'ITC at risk', 'ITC not booked', 'ITC available in 2B', 'Row in 2B', 'Row in books', 'What to check'];
const WIDTHS = [16, 18, 18, 28, 8, 16, 16, 12, 12, 12, 13, 13, 11, 11, 11, 11, 11, 11, 9, 9, 13, 13, 14, 12, 12, 10, 12, 10, 80];
const label = (id: string) => CATEGORIES.find((c) => c.id === id)?.label ?? id;
const v = (d: Doc | undefined, k: 'taxable' | 'igst' | 'cgst' | 'sgst' | 'cess'): Cell => (d ? d[k] : null);
const date = (d?: Doc) => (d?.invDate ? fmtDate(d.invDate) : '');

export function rowCells(r: ResultRow): Cell[] {
  const a = r.b2b, b = r.books;
  return [label(r.cat), a?.gstin ?? '', b?.gstin ?? '', a?.name || b?.name || '', (a ?? b)?.docType ?? '',
    a?.invNo ?? '', b?.invNo ?? '', date(a), date(b), a?.period ?? '',
    v(a, 'taxable'), v(b, 'taxable'), v(a, 'igst'), v(b, 'igst'), v(a, 'cgst'), v(b, 'cgst'), v(a, 'sgst'), v(b, 'sgst'), v(a, 'cess'), v(b, 'cess'),
    a ? totalTax(a) : null, b ? totalTax(b) : null, a && b ? r.diff.tax : null,
    r.itcAtRisk || null, r.itcNotBooked || null, a ? (a.itcAvailable === false ? 'No' : 'Yes') : '',
    a ? `${a.sheet} ${a.row}` : '', b ? b.row : '', r.reasons.join(' ')];
}

export function buildReport(rows: ResultRow[], s: Summary, meta: { file2b: string; fileBooks: string; tolerance: number; dateDays: number }): Uint8Array {
  const summary: Cell[][] = [
    ['GST reconciliation: GSTR-2B vs purchase register', ''],
    ['Made with the free tool at bizgenix.ai/tools/gst-reconciliation. It ran in your browser; your files were saved only on your device.', ''],
    ['A helper, not advice. The returns filed on the GST portal are the authority; check every difference with the invoice and your tax adviser.', ''],
    ['', ''],
    ['GSTR-2B file', meta.file2b], ['Purchase register file', meta.fileBooks],
    ['Tolerance per head (₹)', meta.tolerance], ['Date tolerance (days)', meta.dateDays],
    ['Documents in GSTR-2B', s.docs2b], ['Documents in books', s.docsBooks],
    ['ITC in GSTR-2B (net of credit notes)', s.itcIn2b], ['  of which marked available', s.itcIn2bAvailable],
    ['ITC in books (net of notes)', s.itcInBooks],
    ['ITC at risk (booked but not supported by this 2B)', s.itcAtRisk],
    ['ITC in 2B not booked yet', s.itcNotBooked],
    ['', ''],
    ['Status', 'Count'],
    ...CATEGORIES.map((c) => [c.label, s.counts[c.id]] as Cell[]),
  ];
  const sheets: XSheet[] = [{ name: 'Summary', rows: summary, widths: [52, 50] }];
  for (const c of CATEGORIES) {
    const list = rows.filter((r) => r.cat === c.id);
    if (!list.length) continue;
    sheets.push({ name: c.label, rows: [HEAD, ...list.map(rowCells)], widths: WIDTHS });
  }
  sheets.push({ name: 'All rows', rows: [HEAD, ...rows.map(rowCells)], widths: WIDTHS });
  // The summary's first row is a title, not a header, but bold suits it too.
  return buildXlsx(sheets);
}
