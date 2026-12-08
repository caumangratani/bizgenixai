// Shared types for the GST reconciliation tool (/tools/gst-reconciliation).
// Everything here runs in the visitor's browser. No file or row is uploaded anywhere.

export type DocType = 'INV' | 'CN' | 'DN';

/** One invoice or note, from the GSTR-2B or from the purchase register, in one common shape. */
export type Doc = {
  src: '2b' | 'books';
  /** Row number in the source file or sheet, so the user can find it again. */
  row: number;
  sheet: string;
  gstin: string;
  name: string;
  invNo: string;
  invDate: Date | null;
  docType: DocType;
  taxable: number;
  igst: number;
  cgst: number;
  sgst: number;
  cess: number;
  invValue: number;
  /** GSTR-2B only: the supplier's GSTR-1/IFF period, as written in the file (e.g. "Oct'26" or "102026"). */
  period?: string;
  /** GSTR-2B only: the ITC Availability column. */
  itcAvailable?: boolean;
  reason?: string;
  /** Supply attracts reverse charge. */
  rcm?: boolean;
  /** GSTR-2B only: came from an amendment sheet (B2BA, B2B-CDNRA). */
  amended?: boolean;
};

export const totalTax = (d: Pick<Doc, 'igst' | 'cgst' | 'sgst' | 'cess'>) => d.igst + d.cgst + d.sgst + d.cess;

export type Category =
  | 'matched'
  | 'partial'
  | 'missing2b'
  | 'missingBooks'
  | 'duplicate'
  | 'wrongGstin'
  | 'wrongPeriod'
  | 'itcNotAvailable';

export const CATEGORIES: { id: Category; label: string; help: string }[] = [
  { id: 'matched', label: 'Matched', help: 'Same supplier GSTIN, same invoice and the same values within your tolerance.' },
  { id: 'partial', label: 'Partial match', help: 'Same invoice, but the taxable value, a tax head, the date or the invoice number differs.' },
  { id: 'missing2b', label: 'In books, not in 2B', help: 'You booked it, but the supplier has not reported it, so it is not in this GSTR-2B. ITC is at risk until it appears (section 16(2)(aa), rule 36(4)).' },
  { id: 'missingBooks', label: 'In 2B, not in books', help: 'The supplier reported it, but it is not in your purchase register. Book it if it is genuine, or ask the supplier why it is there.' },
  { id: 'duplicate', label: 'Duplicates', help: 'The same supplier GSTIN and invoice number appear more than once in the same file.' },
  { id: 'wrongGstin', label: 'Wrong GSTIN', help: 'Invoice and values match, but the supplier GSTIN differs, or the GSTIN in your books fails the check digit.' },
  { id: 'wrongPeriod', label: 'Wrong period', help: 'Matched, but booked in a different month from the one the supplier reported it in.' },
  { id: 'itcNotAvailable', label: 'ITC not available', help: 'The GSTR-2B marks this ITC as not available (for example the section 16(4) time limit or a place-of-supply rule).' },
];

export type Diff = { taxable: number; igst: number; cgst: number; sgst: number; cess: number; tax: number };

export type ResultRow = {
  cat: Category;
  reasons: string[];
  b2b?: Doc;
  books?: Doc;
  /** books minus 2B, per head. Zero when one side is missing. */
  diff: Diff;
  /** Tax you have booked (or must reverse) that this GSTR-2B does not support. */
  itcAtRisk: number;
  /** ITC in this GSTR-2B that is not in your books yet. */
  itcNotBooked: number;
  /** How the pair was found. */
  how?: 'exact' | 'number-format' | 'amount-and-date' | 'gstin-differs';
};

export type Options = {
  /** Rupee tolerance per head (taxable value and each tax). Default 1. */
  tolerance: number;
  /** Extra tolerance as a percent of the value. Default 0. */
  tolerancePct: number;
  /** Allowed difference between invoice dates, in days. Default 3. */
  dateDays: number;
  /** The GSTR-2B return period, as yyyy-mm. Used to spot period differences. Optional. */
  returnPeriod?: string;
};

export const DEFAULT_OPTIONS: Options = { tolerance: 1, tolerancePct: 0, dateDays: 3 };

export type Summary = {
  counts: Record<Category, number>;
  itcIn2b: number;
  itcIn2bAvailable: number;
  itcInBooks: number;
  itcAtRisk: number;
  itcNotBooked: number;
  docs2b: number;
  docsBooks: number;
};
