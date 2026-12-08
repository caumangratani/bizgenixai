import { cgstLateFee, daysLate, gstInterest, lateFeeResult } from '../app/tools/_kit/lib/gstlate/calc';

let failed = 0;
function check(name: string, ok: boolean, detail = '') {
  if (ok) console.log(`ok  ${name}`);
  else { failed += 1; console.error(`FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
}

check('on time', daysLate('2026-12-20', '2026-12-20') === 0);
check('five days', daysLate('2026-12-20', '2026-12-25') === 5);
check('fee 10 days', cgstLateFee(10).fee === 1000 && !cgstLateFee(10).capApplied);
check('fee cap', cgstLateFee(60).fee === 5000 && cgstLateFee(60).capApplied);
check('nil days', cgstLateFee(0).fee === 0);
const interest = gstInterest(100000, 10);
const expected = Math.round(100000 * 0.18 * 10 * 100 / 365) / 100;
check('interest 18% of cash tax', interest === expected, `${interest} vs ${expected}`);
check('no interest on zero cash', gstInterest(0, 10) === 0);
const full = lateFeeResult({ due: '2026-11-20', paid: '2026-12-20', cashTax: 50000 });
check('same formula for both returns', full.days === 30 && full.cgstLateFee === 3000);
check('waiver note is present', full.notes.some((line) => line.startsWith('Lower caps apply')));

if (failed) { console.error(`${failed} failed`); process.exit(1); }
console.log('GST late fee checks passed');
