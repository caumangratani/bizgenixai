import { money, type CurrencyCode } from '../format';
import type { Firm } from '../company';
import { GST_RATE_CHOICES, computeDocument } from './calc';
import { fyLabel, suggestNumber, SERIES_PREFIX } from './number';
import type { ComputeInput, DocMode, DocTotals, LineIn, PriceMode, RateKind, TemplateId } from './types';

export type ItemRow = {
  id: string;
  description: string;
  hsn: string;
  qty: string;
  unit: string;
  rate: string;
  discount: string;
  gst: string;
};

export type Draft = {
  id: string;
  mode: DocMode;
  priceMode: PriceMode;
  number: string;
  date: string;
  due: string;
  placeOfSupply: string;
  supply: 'domestic' | 'export' | 'sez';
  exportPay: 'lut' | 'with-tax';
  currency: CurrencyCode;
  country: string;
  services: boolean;
  copy: string;
  buyerName: string;
  buyerAddress: string;
  buyerState: string;
  buyerGstin: string;
  buyerEmail: string;
  buyerPhone: string;
  shipAddress: string;
  items: ItemRow[];
  docDiscount: string;
  roundOff: boolean;
  tcs: string;
  reverseCharge: boolean;
  terms: string;
  notes: string;
  reference: string;
  template: TemplateId;
  accent: string;
  logoAlign: 'left' | 'center';
  paper: 'a4' | 'a5';
  prefix: string;
  width: number;
  originalNumber: string;
  originalDate: string;
  showQr: boolean;
};

export const ACCENTS = [
  { id: 'forest', hex: '#1E6138', label: 'Forest' },
  { id: 'ink', hex: '#1F2A24', label: 'Ink' },
  { id: 'navy', hex: '#1B3A4B', label: 'Navy' },
  { id: 'brown', hex: '#5C3B2E', label: 'Brown' },
];

export const UNITS = ['Nos', 'Pcs', 'Set', 'Mtr', 'Kgs', 'Ltr', 'Box', 'Pac', 'Sqm', 'Hour'];

export function blankItem(): ItemRow {
  return { id: Math.random().toString(16).slice(2), description: '', hsn: '', qty: '1', unit: 'Nos', rate: '', discount: '', gst: '18' };
}

export function todayIso(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function addIsoDays(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() + days);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${dt.getFullYear()}-${p(dt.getMonth() + 1)}-${p(dt.getDate())}`;
}

export function blankDraft(mode: DocMode): Draft {
  const date = todayIso();
  return {
    id: '',
    mode,
    priceMode: 'exclusive',
    number: '',
    date,
    due: addIsoDays(date, mode === 'quote' ? 15 : 15),
    placeOfSupply: '24',
    supply: mode === 'export' ? 'export' : 'domestic',
    exportPay: 'lut',
    currency: 'INR',
    country: '',
    services: false,
    copy: 'ORIGINAL FOR RECIPIENT',
    buyerName: '', buyerAddress: '', buyerState: '', buyerGstin: '', buyerEmail: '', buyerPhone: '', shipAddress: '',
    items: [blankItem()],
    docDiscount: '',
    roundOff: true,
    tcs: '',
    reverseCharge: false,
    terms: mode === 'quote'
      ? 'Prices are valid until the date above. Delivery within 7 working days of confirmation.'
      : 'Payment is due by the date above. Please quote this number with your payment.',
    notes: '',
    reference: '',
    template: 'classic',
    accent: '#1E6138',
    logoAlign: 'left',
    paper: 'a4',
    prefix: SERIES_PREFIX[mode],
    width: 4,
    originalNumber: '',
    originalDate: '',
    showQr: true,
  };
}

export function parseChoice(value: string): { kind: RateKind; rate: number } {
  const found = GST_RATE_CHOICES.find((choice) => choice.value === value);
  if (found) return { kind: found.kind, rate: found.rate };
  const n = parseFloat(value);
  return { kind: 'tax', rate: isFinite(n) ? n : 0 };
}

export function draftInput(draft: Draft, sellerState: string): ComputeInput {
  const lines: LineIn[] = draft.items.map((item) => {
    const choice = parseChoice(item.gst);
    return {
      description: item.description,
      hsn: item.hsn,
      qty: parseFloat(item.qty) || 0,
      unit: item.unit || 'Nos',
      rate: parseFloat(item.rate) || 0,
      discountPct: parseFloat(item.discount) || 0,
      gstRate: choice.rate,
      kind: choice.kind,
    };
  });
  return {
    mode: draft.mode,
    priceMode: draft.priceMode,
    sellerState,
    placeOfSupply: draft.supply === 'domestic' ? (draft.placeOfSupply || draft.buyerState) : 'XX',
    supply: draft.supply,
    exportPay: draft.exportPay,
    currency: draft.currency,
    lines,
    docDiscount: parseFloat(draft.docDiscount) || 0,
    roundOff: draft.roundOff,
    tcsPct: parseFloat(draft.tcs) || 0,
    reverseCharge: draft.reverseCharge,
  };
}

export function totalsFor(draft: Draft, sellerState: string): DocTotals {
  return computeDocument(draftInput(draft, sellerState));
}

export function formatMoney(n: number, currency: CurrencyCode): string {
  return money(n, currency, 2);
}

export function suggestFor(draft: Draft, existing: string[]): string {
  return suggestNumber(existing, draft.mode, draft.date || todayIso(), draft.prefix || SERIES_PREFIX[draft.mode], draft.width || 4);
}

export function fyOf(draft: Draft): string {
  return fyLabel(draft.date || todayIso());
}

export function fileBase(number: string, client: string): string {
  const clean = (value: string) => value.replace(/[\\/:*?"<>|]+/g, '-').replace(/\s+/g, ' ').trim().slice(0, 60);
  return `${clean(number) || 'draft'}-${clean(client) || 'client'}`;
}

export const COPIES_GOODS = ['ORIGINAL FOR RECIPIENT', 'DUPLICATE FOR TRANSPORTER', 'TRIPLICATE FOR SUPPLIER'];
export const COPIES_SERVICES = ['ORIGINAL FOR RECIPIENT', 'DUPLICATE FOR SUPPLIER'];

export type SavedDoc = {
  id: string;
  number: string;
  date: string;
  client: string;
  mode: DocMode;
  taxable: number;
  tax: number;
  total: number;
  status: 'Draft' | 'Sent' | 'Paid';
  draft: Draft;
  firmId: string;
};

export function firmFromSample(partial: Partial<Firm>): Firm {
  return {
    id: partial.id || 'sample-firm',
    legalName: partial.legalName || '',
    tradeName: partial.tradeName || '',
    address: partial.address || '',
    state: partial.state || '24',
    gstin: partial.gstin || '',
    phone: partial.phone || '',
    email: partial.email || '',
    website: partial.website || '',
    upi: partial.upi || '',
    bankName: partial.bankName || '',
    accountName: partial.accountName || '',
    accountNumber: partial.accountNumber || '',
    ifsc: partial.ifsc || '',
    branch: partial.branch || '',
    signatoryName: partial.signatoryName || '',
    signatoryTitle: partial.signatoryTitle || '',
    logo: '', signature: '', seal: '', lin: '', cin: '',
    composition: false,
    turnover: partial.turnover || 'upto5',
    terms: partial.terms || '',
    footerBrand: false,
  };
}
