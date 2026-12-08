import type { DocMode, TurnoverBand } from './types';

export type Finding = { level: 'error' | 'warn'; message: string };

export function reviewDocument(input: {
  mode: DocMode;
  buyerGstin: string;
  buyerState: string;
  buyerAddress: string;
  sellerGstin: string;
  taxable: number;
  lines: { hsn: string; b2b?: boolean }[];
  turnover: TurnoverBand;
  placeOfSupply: string;
  sellerState: string;
  supply: 'domestic' | 'export' | 'sez';
  currency: string;
  country: string;
  numberProblems: string[];
  duplicateNumber: boolean;
  b2b: boolean;
}): Finding[] {
  const out: Finding[] = [];
  for (const problem of input.numberProblems) out.push({ level: 'error', message: problem });
  if (input.duplicateNumber) out.push({ level: 'warn', message: 'This number is already in the register on this device.' });
  const unregistered = !input.buyerGstin.trim();
  if (unregistered && input.taxable >= 50000 && (!input.buyerState.trim() || !input.buyerAddress.trim())) {
    out.push({ level: 'error', message: 'Buyer state and address are required for unregistered buyers when the value is ₹50,000 or more' });
  }
  if (input.b2b && unregistered && input.mode !== 'quote' && input.mode !== 'proforma') {
    out.push({ level: 'warn', message: 'A registered buyer needs a GSTIN on the invoice.' });
  }
  if (input.sellerGstin && input.buyerGstin && input.sellerGstin.trim().toUpperCase() === input.buyerGstin.trim().toUpperCase()) {
    out.push({ level: 'warn', message: 'Buyer GSTIN is the same as the seller GSTIN.' });
  }
  const needDigits = input.turnover === 'above5' ? 6 : 4;
  for (const line of input.lines) {
    const digits = line.hsn.replace(/\s/g, '');
    if (!digits) continue;
    if (input.turnover === 'above5' && input.b2b && digits.length < 6) {
      out.push({ level: 'warn', message: 'Use 6-digit HSN' });
      break;
    }
    if (input.turnover === 'upto5' && digits.length < needDigits && input.b2b) {
      out.push({ level: 'warn', message: `HSN should be at least ${needDigits} digits for this turnover band.` });
      break;
    }
  }
  if (input.sellerState !== input.placeOfSupply && !input.placeOfSupply.trim() && input.supply === 'domestic') {
    out.push({ level: 'error', message: 'Place of supply is required on an inter-state invoice.' });
  }
  if (input.turnover === 'above5' && input.b2b && (input.mode === 'tax' || input.mode === 'export' || input.mode === 'credit' || input.mode === 'debit')) {
    out.push({ level: 'warn', message: 'You may need an IRN from the e-invoice portal. This tool does not generate IRNs.' });
  }
  if (input.supply === 'export' && (!input.currency || input.currency === 'INR' && !input.country.trim())) {
    if (!input.country.trim()) out.push({ level: 'warn', message: 'Add the destination country on an export invoice.' });
  }
  if (input.supply === 'export' && !input.currency) {
    out.push({ level: 'warn', message: 'Add the invoice currency.' });
  }
  return out;
}
