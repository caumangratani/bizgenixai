import type { DocMode } from './types';

export const SAMPLE_NOTE = 'Sample data. Names and numbers are made up.';

export const SAMPLE_SELLER = {
  legalName: 'Sample Traders Pvt Ltd',
  tradeName: 'Sample Traders',
  address: '12, CG Road, Navrangpura, Ahmedabad, Gujarat 380009',
  state: '24',
  gstin: '24AAACB1234C1ZL',
  phone: '079 4000 0000',
  email: 'accounts@example.com',
  website: '',
  upi: 'sampletraders@upi',
  bankName: 'Sample Bank',
  accountName: 'Sample Traders Pvt Ltd',
  accountNumber: '000000000000',
  ifsc: 'SAMP0000001',
  branch: 'Ashram Road',
  signatoryName: 'A. Shah',
  signatoryTitle: 'Director',
  composition: false,
  turnover: 'upto5' as const,
  terms: 'Payment due within 15 days. Please quote the invoice number with your payment.',
};

export const SAMPLE_CLIENTS = [
  { id: 'gj', name: 'Alpha Hardware', gstin: '24AABCU9603R1ZT', address: '45, Relief Road, Ahmedabad 380001', state: '24', email: 'alpha@example.com', phone: '079 4000 1111', unregistered: false },
  { id: 'mh', name: 'Beta Stores', gstin: '27AABCU9603R1ZN', address: '18, Lamington Road, Mumbai 400008', state: '27', email: 'beta@example.com', phone: '022 4000 2222', unregistered: false },
  { id: 'consumer', name: 'Mehta Stores', gstin: '', address: '8, Station Road, Surat 395003', state: '24', email: '', phone: '', unregistered: true },
];

export const SAMPLE_PRODUCTS = [
  { description: 'Stainless steel hinges, 4 inch', hsn: '8302', unit: 'Nos', rate: 85, gst: '18' },
  { description: 'Door handle set, brushed finish', hsn: '8302', unit: 'Sets', rate: 640, gst: '18' },
  { description: 'Cotton shirting, printed', hsn: '5208', unit: 'Mtr', rate: 180, gst: '5' },
  { description: 'Notebook, ruled, pack of 12', hsn: '4820', unit: 'Pac', rate: 240, gst: '18' },
  { description: 'Installation and fitting', hsn: '9954', unit: 'Nos', rate: 7500, gst: '18' },
  { description: 'Annual maintenance visit', hsn: '9987', unit: 'Nos', rate: 2500, gst: '18' },
];

export function sampleLines(mode: DocMode) {
  if (mode === 'quote') {
    return [
      { description: 'Door handle set, brushed finish', hsn: '8302', qty: '40', unit: 'Sets', rate: '640', gst: '18', discount: '0' },
      { description: 'Installation and fitting', hsn: '9954', qty: '1', unit: 'Nos', rate: '7500', gst: '18', discount: '0' },
    ];
  }
  return [
    { description: 'Cotton shirting, printed', hsn: '5208', qty: '10', unit: 'Mtr', rate: '1250', gst: '18', discount: '5' },
    { description: 'Notebook, ruled, pack of 12', hsn: '4820', qty: '2', unit: 'Pac', rate: '4999', gst: '5', discount: '0' },
  ];
}
