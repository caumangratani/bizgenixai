// Worked cases from the 8 Dec 2026 GST invoice and quotation brief.
import { amountInWords } from '../app/tools/_kit/lib/format';
import { checkGstin } from '../app/tools/_kit/lib/gst';
import { upiPayUrl } from '../app/tools/_kit/lib/qr';
import { computeDocument } from '../app/tools/_kit/lib/invoice/calc';
import { reviewDocument } from '../app/tools/_kit/lib/invoice/checks';
import { checkInvoiceNumber, convertQuotation, nextNumber } from '../app/tools/_kit/lib/invoice/number';
import type { LineIn } from '../app/tools/_kit/lib/invoice/types';

let failed = 0;
function check(name: string, ok: boolean, detail = '') {
  if (ok) console.log(`ok  ${name}`);
  else { failed += 1; console.error(`FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
}
const near = (a: number, b: number) => Math.abs(a - b) < 0.001;

const linesAB: LineIn[] = [
  { description: 'A', hsn: '5208', qty: 10, rate: 1250, discountPct: 5, gstRate: 18, unit: 'Mtr' },
  { description: 'B', hsn: '4820', qty: 2, rate: 4999, gstRate: 5, unit: 'Pac' },
];

const t1 = computeDocument({ mode: 'tax', sellerState: '24', placeOfSupply: '24', roundOff: true, lines: linesAB });
const a = t1.lines[0];
const b = t1.lines[1];
check('T1 A taxable', near(a.taxable, 11875), String(a.taxable));
check('T1 A CGST SGST', near(a.cgst, 1068.75) && near(a.sgst, 1068.75), `${a.cgst} ${a.sgst}`);
check('T1 B taxable', near(b.taxable, 9998), String(b.taxable));
check('T1 B CGST SGST', near(b.cgst, 249.95) && near(b.sgst, 249.95), `${b.cgst} ${b.sgst}`);
check('T1 before round', near(t1.totalBeforeRound, 24510.4), String(t1.totalBeforeRound));
check('T1 round-off', near(t1.roundOff, -0.4) && near(t1.payable, 24510), `${t1.roundOff} ${t1.payable}`);

const t2 = computeDocument({ mode: 'tax', sellerState: '24', placeOfSupply: '27', roundOff: false, lines: linesAB });
check('T2 IGST', near(t2.lines[0].igst, 2137.5) && near(t2.lines[1].igst, 499.9), `${t2.lines[0].igst} ${t2.lines[1].igst}`);
check('T2 no CGST', t2.cgst === 0 && t2.sgst === 0 && near(t2.totalBeforeRound, 24510.4), String(t2.totalBeforeRound));

const t3 = computeDocument({
  mode: 'tax', priceMode: 'inclusive', sellerState: '24', placeOfSupply: '24', roundOff: false,
  lines: [{ description: 'Inclusive', hsn: '9983', qty: 1, rate: 1180, gstRate: 18 }],
});
check('T3 inclusive', near(t3.lines[0].taxable, 1000) && near(t3.lines[0].cgst, 90) && near(t3.lines[0].sgst, 90) && near(t3.payable, 1180), JSON.stringify(t3.lines[0]));

const odd = (taxable: number, rate: number) => computeDocument({
  mode: 'tax', sellerState: '24', placeOfSupply: '24', roundOff: false,
  lines: [{ description: 'Odd', hsn: '1111', qty: 1, rate: taxable, gstRate: rate }],
});
const t4a = odd(100.05, 5);
const t4b = odd(100.3, 5);
const t4c = odd(100.2, 5);
check('T4 100.05 tax 5.00', near(t4a.lines[0].tax, 5), String(t4a.lines[0].tax));
check('T4 100.30 tax 5.02', near(t4b.lines[0].tax, 5.02) && near(t4b.lines[0].cgst, 2.51) && near(t4b.lines[0].sgst, 2.51), `${t4b.lines[0].tax} ${t4b.lines[0].cgst}`);
check('T4 odd paisa split', near(t4c.lines[0].tax, 5.01) && near(t4c.lines[0].cgst, 2.51) && near(t4c.lines[0].sgst, 2.5), `${t4c.lines[0].tax} ${t4c.lines[0].cgst} ${t4c.lines[0].sgst}`);

check('T5 words', amountInWords(12345678.5, 'INR') === 'Rupees One Crore Twenty-Three Lakh Forty-Five Thousand Six Hundred Seventy-Eight and Fifty Paise Only', amountInWords(12345678.5, 'INR'));
check('T6 zero', amountInWords(0, 'INR') === 'Rupees Zero Only');
check('T6 lakh', amountInWords(100000, 'INR') === 'Rupees One Lakh Only');
check('T6 1001', amountInWords(1001, 'INR') === 'Rupees One Thousand One Only');

const t7 = checkInvoiceNumber('BGX/26-27/00042');
check('T7 valid 15', t7.ok && t7.length === 15, String(t7.length));
const t8 = checkInvoiceNumber('BIZGENIX/2026-27/0001');
check('T8 too long', !t8.ok && t8.problems.some((p) => p.includes('21') && p.includes('16')), t8.problems.join('; '));
const t9 = checkInvoiceNumber('INV#001');
check('T9 bad character', !t9.ok && t9.problems.some((p) => p.includes('letters')), t9.problems.join('; '));

const good = checkGstin('24AAACB1234C1ZL');
const bad = checkGstin('24AAACB1234C1ZM');
check('T10 valid GSTIN', good.ok && good.state === 'Gujarat' && good.pan === 'AAACB1234C', good.problems.join('; '));
check('T10 bad check digit', !bad.ok && bad.problems.some((p) => p.includes('expected L')), bad.problems.join('; '));

const t11 = reviewDocument({
  mode: 'tax', buyerGstin: '', buyerState: '', buyerAddress: '', sellerGstin: '24AAACB1234C1ZL',
  taxable: 60000, lines: [], turnover: 'upto5', placeOfSupply: '', sellerState: '24',
  supply: 'domestic', currency: 'INR', country: '', numberProblems: [], duplicateNumber: false, b2b: false,
});
check('T11 unregistered', t11.some((f) => f.message === 'Buyer state and address are required for unregistered buyers when the value is ₹50,000 or more'), t11.map((f) => f.message).join(' | '));

const t12 = reviewDocument({
  mode: 'tax', buyerGstin: '27AABCU9603R1ZM', buyerState: '27', buyerAddress: 'Mumbai', sellerGstin: '24AAACB1234C1ZL',
  taxable: 10000, lines: [{ hsn: '8471' }], turnover: 'above5', placeOfSupply: '27', sellerState: '24',
  supply: 'domestic', currency: 'INR', country: 'India', numberProblems: [], duplicateNumber: false, b2b: true,
});
check('T12 six digit HSN', t12.some((f) => f.message === 'Use 6-digit HSN'), t12.map((f) => f.message).join(' | '));

const t13 = computeDocument({
  mode: 'bill', sellerState: '24', placeOfSupply: '24', roundOff: false,
  lines: [
    { description: 'One', hsn: '1001', qty: 1, rate: 100, gstRate: 18 },
    { description: 'Two', hsn: '1002', qty: 2, rate: 50, gstRate: 5 },
    { description: 'Three', hsn: '1003', qty: 1, rate: 25, gstRate: 18 },
  ],
});
check('T13 bill of supply', t13.title === 'Bill of Supply' && !t13.showTax && t13.cgst === 0 && t13.igst === 0 && near(t13.payable, 225), `${t13.title} ${t13.payable} ${t13.showTax}`);

const t14 = computeDocument({
  mode: 'export', supply: 'export', exportPay: 'lut', currency: 'USD', sellerState: '24', placeOfSupply: 'XX', roundOff: false,
  lines: [{ description: 'Export goods', hsn: '6109', qty: 1, rate: 1000, gstRate: 18 }],
});
check('T14 LUT', t14.igst === 0 && t14.endorsement === 'SUPPLY MEANT FOR EXPORT UNDER BOND OR LETTER OF UNDERTAKING WITHOUT PAYMENT OF INTEGRATED TAX', t14.endorsement || '');
check('T14 words', amountInWords(1000, 'USD') === 'US Dollars One Thousand Only' && near(t14.payable, 1000), amountInWords(t14.payable, 'USD'));

const t15 = upiPayUrl({ pa: 'bizgenix@okicici', pn: 'Bizgenix AI', am: 24510, tn: 'BGX/26-27/0042' });
check('T15 UPI', t15 === 'upi://pay?pa=bizgenix%40okicici&pn=Bizgenix%20AI&am=24510.00&cu=INR&tn=BGX%2F26-27%2F0042', t15);

const quoteLines: LineIn[] = [{ description: 'Hinges', hsn: '8302', qty: 10, rate: 85, gstRate: 18 }];
const t16 = convertQuotation('Q/26-27/0007', quoteLines, ['BGX/26-27/0041'], 'BGX', '26-27', 4);
check('T16 next number', t16.number === 'BGX/26-27/0042' && t16.reference === 'Ref: Q/26-27/0007', `${t16.number} ${t16.reference}`);
check('T16 same lines', t16.lines[0].description === 'Hinges' && t16.lines[0].qty === 10 && t16.lines[0] !== quoteLines[0]);
check('T16 series helper', nextNumber(['INV/26-27/0007'], 'INV', '26-27', 4) === 'INV/26-27/0008');

const t17 = computeDocument({
  mode: 'tax', sellerState: '24', placeOfSupply: '24', docDiscount: 1000, roundOff: false,
  lines: [
    { description: 'A', hsn: '1111', qty: 1, rate: 3000, gstRate: 18 },
    { description: 'B', hsn: '2222', qty: 1, rate: 7000, gstRate: 18 },
  ],
});
check('T17 discount split', near(t17.lines[0].discount, 300) && near(t17.lines[1].discount, 700), `${t17.lines[0].discount} ${t17.lines[1].discount}`);
check('T17 taxable and tax', near(t17.lines[0].taxable, 2700) && near(t17.lines[1].taxable, 6300) && near(t17.lines[0].tax, 486) && near(t17.lines[1].tax, 1134), `${t17.lines[0].taxable} ${t17.lines[1].tax}`);

if (failed) {
  console.error(`\n${failed} failed`);
  process.exit(1);
}
console.log('\nall invoice checks passed');
