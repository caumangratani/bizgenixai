import { buildXlsx, type XSheet } from '../gstreco/xlsx';
import { money } from '../format';
import type { Firm } from '../company';
import type { DocTotals } from './types';
import type { Draft, SavedDoc } from './draft';

function rowsOf(draft: Draft, firm: Firm, totals: DocTotals): XSheet[] {
  const c = totals.currency;
  const m = (n: number) => money(n, c, 2);
  const head: XSheet = {
    name: 'Invoice',
    widths: [28, 42],
    rows: [
      ['Field', 'Value'],
      ['Document', totals.title],
      ['Number', draft.number],
      ['Date', draft.date],
      ['Due / valid', draft.due],
      ['Seller', firm.legalName],
      ['Seller GSTIN', firm.gstin],
      ['Buyer', draft.buyerName],
      ['Buyer GSTIN', draft.buyerGstin],
      ['Place of supply', draft.placeOfSupply],
      ['Taxable value', m(totals.taxable)],
      ['CGST', m(totals.cgst)],
      ['SGST', m(totals.sgst)],
      ['UTGST', m(totals.utgst)],
      ['IGST', m(totals.igst)],
      ['Cess', m(totals.cess)],
      ['Round off', m(totals.roundOff)],
      ['Total', m(totals.payable)],
      ['Notes', draft.notes],
      ['Terms', draft.terms],
    ],
  };
  const lines: XSheet = {
    name: 'Lines',
    widths: [28, 12, 10, 12, 12, 14, 10, 12, 12, 12, 12, 12],
    rows: [
      ['Description', 'HSN', 'Qty', 'Unit', 'Rate', 'Taxable', 'Rate label', 'CGST', 'SGST', 'UTGST', 'IGST', 'Cess'],
      ...totals.lines.map((line) => [
        line.description, line.hsn, line.qty, line.unit, line.rate, line.taxable, line.rateLabel, line.cgst, line.sgst, line.utgst, line.igst, line.cess,
      ]),
    ],
  };
  return [head, lines];
}

export function invoiceXlsx(draft: Draft, firm: Firm, totals: DocTotals): Uint8Array {
  return buildXlsx(rowsOf(draft, firm, totals));
}

export function registerXlsx(docs: SavedDoc[]): Uint8Array {
  const sheet: XSheet = {
    name: 'Register',
    widths: [18, 14, 28, 14, 12, 14, 12],
    rows: [
      ['Invoice no.', 'Invoice date', 'Party', 'Taxable', 'Tax', 'Total', 'Status'],
      ...docs.map((doc) => [doc.number, doc.date, doc.client, doc.taxable, doc.tax, doc.total, doc.status]),
    ],
  };
  return buildXlsx([sheet]);
}

export function linesCsv(totals: DocTotals): string {
  const esc = (value: string | number) => {
    const text = String(value ?? '');
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const header = ['Description', 'HSN', 'Qty', 'Unit', 'Rate', 'Taxable', 'CGST', 'SGST', 'IGST', 'Cess'];
  const rows = totals.lines.map((line) => [line.description, line.hsn, line.qty, line.unit, line.rate, line.taxable, line.cgst, line.sgst, line.igst, line.cess]);
  return [header, ...rows].map((row) => row.map(esc).join(',')).join('\n');
}
