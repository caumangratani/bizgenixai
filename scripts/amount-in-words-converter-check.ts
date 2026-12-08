import { amountInWords } from '../app/tools/_kit/lib/format';

let failed = 0;
function check(name: string, ok: boolean, detail = '') {
  if (ok) console.log(`ok  ${name}`);
  else { failed += 1; console.error(`FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
}

check('cheque hyphen', amountInWords(32400, 'INR', { cheque: true }) === 'Rupees Thirty-Two Thousand Four Hundred Only', amountInWords(32400, 'INR', { cheque: true }));
check('plain still has a space', amountInWords(32, 'INR') === 'Rupees Thirty Two Only', amountInWords(32, 'INR'));
check('lakh', amountInWords(100000, 'INR') === 'Rupees One Lakh Only');
check('crore', amountInWords(10000000, 'INR') === 'Rupees One Crore Only');
check('international lakh', amountInWords(100000, 'INR', { system: 'international' }) === 'Rupees One Hundred Thousand Only', amountInWords(100000, 'INR', { system: 'international' }));
check('paise', amountInWords(1.5, 'INR') === 'Rupees One and Fifty Paise Only', amountInWords(1.5, 'INR'));
check('cheque paise', amountInWords(101.25, 'INR', { cheque: true }) === 'Rupees One Hundred One and Twenty-Five Paise Only', amountInWords(101.25, 'INR', { cheque: true }));
check('zero', amountInWords(0, 'INR') === 'Rupees Zero Only');
check('twelve million style', amountInWords(12345678, 'INR', { system: 'international', cheque: true }).includes('Million'));

if (failed) { console.error(`${failed} failed`); process.exit(1); }
console.log('amount in words checks passed');
