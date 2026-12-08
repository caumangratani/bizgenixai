import type { CurrencyCode } from '../format';

export type DocMode = 'tax' | 'bill' | 'proforma' | 'quote' | 'export' | 'credit' | 'debit';
export type PriceMode = 'exclusive' | 'inclusive';
export type SupplyKind = 'domestic' | 'export' | 'sez';
export type ExportPay = 'lut' | 'with-tax';
export type RateKind = 'tax' | 'exempt' | 'nil' | 'nongst';
export type TurnoverBand = 'upto5' | 'above5';
export type TemplateId = 'classic' | 'modern' | 'minimal' | 'compact';
export type DocStatus = 'Draft' | 'Sent' | 'Paid';

export type LineIn = {
  description: string;
  hsn: string;
  qty: number;
  unit?: string;
  rate: number;
  discountPct?: number;
  discountAmt?: number;
  gstRate?: number;
  kind?: RateKind;
  cessPct?: number;
};

export type ComputeInput = {
  mode: DocMode;
  priceMode?: PriceMode;
  sellerState: string;
  placeOfSupply: string;
  supply?: SupplyKind;
  exportPay?: ExportPay;
  currency?: CurrencyCode;
  lines: LineIn[];
  docDiscount?: number;
  roundOff?: boolean;
  tcsPct?: number;
  reverseCharge?: boolean;
};

export type LineOut = {
  description: string;
  hsn: string;
  qty: number;
  unit: string;
  rate: number;
  discount: number;
  gstRate: number;
  kind: RateKind;
  rateLabel: string;
  cessPct: number;
  taxable: number;
  cgst: number;
  sgst: number;
  utgst: number;
  igst: number;
  cess: number;
  tax: number;
};

export type HsnRow = {
  hsn: string;
  rateLabel: string;
  taxable: number;
  cgst: number;
  sgst: number;
  utgst: number;
  igst: number;
  cess: number;
};

export type DocTotals = {
  title: string;
  showTax: boolean;
  intra: boolean;
  /** True when the intra-state tax uses UTGST rather than SGST. */
  useUtgst: boolean;
  lines: LineOut[];
  taxable: number;
  cgst: number;
  sgst: number;
  utgst: number;
  igst: number;
  cess: number;
  tcs: number;
  totalBeforeRound: number;
  roundOff: number;
  payable: number;
  hsn: HsnRow[];
  endorsement: string | null;
  reverseCharge: boolean;
  currency: CurrencyCode;
};
