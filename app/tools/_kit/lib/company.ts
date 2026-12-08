export const COMPANY_PREFIX = 'bgx-company-';
export const COMPANY_VERSION = 1;

export type TurnoverBand = 'upto5' | 'above5';

export type Firm = {
  id: string;
  legalName: string;
  tradeName: string;
  address: string;
  state: string;
  gstin: string;
  phone: string;
  email: string;
  website: string;
  upi: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
  ifsc: string;
  branch: string;
  signatoryName: string;
  signatoryTitle: string;
  logo: string;
  signature: string;
  seal: string;
  lin: string;
  cin: string;
  composition: boolean;
  turnover: TurnoverBand;
  terms: string;
  footerBrand: boolean;
};

export function blankFirm(): Firm {
  return {
    id: '',
    legalName: '', tradeName: '', address: '', state: '24', gstin: '', phone: '', email: '', website: '',
    upi: '', bankName: '', accountName: '', accountNumber: '', ifsc: '', branch: '',
    signatoryName: '', signatoryTitle: '', logo: '', signature: '', seal: '', lin: '', cin: '',
    composition: false, turnover: 'upto5', terms: '', footerBrand: false,
  };
}

export function newId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
