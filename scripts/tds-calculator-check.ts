// Worked cases from the 8 Dec 2026 TDS calculator brief.
import { calculateTds, deductionInterest, depositDueDate, depositInterest, lateStatementFee } from '../app/tools/_kit/lib/tds/calc';
import { runBulk } from '../app/tools/_kit/lib/tds/bulk';
import { checkPan } from '../app/tools/_kit/lib/tds/pan';
import { sampleBulkRows } from '../app/tools/_kit/lib/tds/sample';
import type { TdsInput } from '../app/tools/_kit/lib/tds/calc';

let failed = 0;
function check(name: string, ok: boolean, detail = '') {
  if (ok) console.log(`ok  ${name}`);
  else { failed += 1; console.error(`FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
}

const base = (partial: Partial<TdsInput> & Pick<TdsInput, 'nature' | 'bill'>): TdsInput => ({
  payee: 'other', pan: true, excludeGst: true, specifiedPerson: true, buyerTurnoverAbove10Cr: true, ...partial,
});

const t1 = calculateTds(base({ nature: 'contractor', bill: 25_000, paidSoFar: 0 }));
check('T1 no TDS', !t1.deduct && t1.tds === 0, t1.why);

const t2 = calculateTds(base({ nature: 'contractor', payee: 'individual_huf', bill: 35_000 }));
check('T2 TDS 350', t2.tds === 350 && t2.net === 34_650 && t2.code === '1023', `${t2.tds} ${t2.net} ${t2.code}`);

const t3 = calculateTds(base({ nature: 'contractor', bill: 28_000, paidSoFar: 84_000 }));
check('T3 catch-up 2240', t3.tds === 2240 && t3.base === 112_000, String(t3.tds));
check('T3 earlier bills note', t3.earlierTds === 1680 && (t3.earlierNote || '').includes('1,680'), t3.earlierNote);
check('T3 why names the year total', t3.why.includes('1,12,000') && t3.why.includes('1,00,000'), t3.why);

const t4 = calculateTds(base({ nature: 'prof', payee: 'individual_huf', bill: 60_000 }));
check('T4 professional 6000', t4.tds === 6_000 && t4.code === '1027' && t4.sectionText.includes('6(iii)'), `${t4.tds} ${t4.sectionText}`);

const t5 = calculateTds(base({ nature: 'prof', payee: 'individual_huf', pan: false, bill: 60_000 }));
check('T5 no PAN 12000', t5.tds === 12_000 && t5.rate === 0.2, String(t5.tds));

const t6 = calculateTds(base({ nature: 'rent_bld', bill: 60_000 }));
check('T6 rent 6000 code 1009', t6.tds === 6_000 && t6.code === '1009', `${t6.tds} ${t6.code}`);

const t7 = calculateTds(base({ nature: 'rent_bld', bill: 45_000 }));
check('T7 rent below limit', !t7.deduct && t7.tds === 0);

const t8 = calculateTds(base({ nature: 'prof', payee: 'individual_huf', bill: 100_000, gst: 18_000, excludeGst: true }));
check('T8 TDS on 100000 not GST', t8.base === 100_000 && t8.tds === 10_000, String(t8.base));
check('T8 B17 note', (t8.gstNote || '').toLowerCase().includes('verify') || t8.verifyNotes.some((note) => note.includes('Please verify')));

const t9 = calculateTds(base({ nature: 'goods', bill: 500_000, paidSoFar: 4_800_000 }));
check('T9 goods base 3 lakh TDS 300', t9.base === 300_000 && t9.tds === 300, `${t9.base} ${t9.tds}`);

const t10 = calculateTds(base({ nature: 'goods', pan: false, bill: 500_000, paidSoFar: 4_800_000 }));
check('T10 goods no PAN 15000', t10.base === 300_000 && t10.tds === 15_000 && t10.rate === 0.05, String(t10.tds));

const t11 = calculateTds(base({ nature: 'commission', bill: 10_000, paidSoFar: 15_000 }));
check('T11 commission catch-up 500', t11.base === 25_000 && t11.tds === 500, String(t11.tds));

const onTime = depositInterest(10_000, '2026-06-10', '2026-07-07', '2026-07-07');
check('T12 on time interest 0', !onTime.late && onTime.calendar === 0 && onTime.thirty === 0);
check('T12 due date is 7 Jul', depositDueDate('2026-06-10', false) === '2026-07-07');

const late = depositInterest(10_000, '2026-06-10', '2026-07-09', '2026-07-07');
check('T13 calendar months interest 300', late.monthsCalendar === 2 && late.calendar === 300, JSON.stringify(late));
check('T14 30-day comparison 150', late.monthsThirty === 1 && late.thirty === 150, JSON.stringify(late));

const lateDed = deductionInterest(5_000, '2026-05-05', '2026-06-20');
check('T15 late deduction 100', lateDed.monthsCalendar === 2 && lateDed.calendar === 100, JSON.stringify(lateDed));

check('T16 March deposit due 30 Apr 2027', depositDueDate('2027-03-15', false) === '2027-04-30');

const fee = lateStatementFee('2026-07-31', '2026-08-30', 4_000);
check('T17 late fee capped at TDS', fee.days === 30 && fee.raw === 6_000 && fee.fee === 4_000, JSON.stringify(fee));

const t18 = calculateTds(base({ nature: 'contractor', bill: 40_000, creditDate: '2026-03-25', paymentDate: '2026-04-05' }));
check('T18 old Act shows 194C only', t18.oldAct && t18.sectionText === '194C', t18.sectionText);

const p1 = checkPan('AAAPA1234A');
const p2 = checkPan('AAACB1234C');
const p3 = checkPan('AAADA1234A');
const p4 = checkPan('ABCD1234F');
check('T19 individual PAN', p1.status === 'valid' && p1.holderCode === 'P');
check('T19 company PAN', p2.status === 'valid' && p2.holderCode === 'C');
check('T19 holder warning', p3.status === 'warning' && (p3.message.includes('D')));
check('T19 short PAN invalid', p4.status === 'invalid');

const t20 = runBulk([
  { row: 1, date: '2026-04-10', party: 'X', pan: 'AAACC1234C', nature: 'contractor', amount: 40_000, gst: 0, payee: 'other' },
  { row: 2, date: '2026-05-10', party: 'X', pan: 'AAACC1234C', nature: 'contractor', amount: 40_000, gst: 0, payee: 'other' },
  { row: 3, date: '2026-06-10', party: 'X', pan: 'AAACC1234C', nature: 'contractor', amount: 40_000, gst: 0, payee: 'other' },
]);
const byMonth = Object.fromEntries(t20.challans.map((line) => [line.month, line]));
check('T20 three bills of 800', t20.lines.every((line) => line.result.tds === 800) && t20.parties[0].tds === 2_400, t20.lines.map((line) => line.result.tds).join(','));
check('T20 challans', byMonth['2026-04']?.tds === 800 && byMonth['2026-04']?.due === '2026-05-07'
  && byMonth['2026-05']?.due === '2026-06-07' && byMonth['2026-06']?.due === '2026-07-07', JSON.stringify(t20.challans));

const sample = sampleBulkRows();
check('sample sheet has 25 rows and 8 parties', sample.length === 25 && new Set(sample.map((row) => row.party)).size === 8);
check('sample has two parties with a missing PAN', new Set(sample.filter((row) => !row.pan).map((row) => row.party)).size === 2);
const sampleRun = runBulk(sample);
const apex = sampleRun.lines.filter((line) => line.party === 'Apex Contracts' && line.nature === 'contractor');
check('sample contractor crosses ₹1,00,000', apex.reduce((sum, line) => sum + line.amount, 0) > 100_000 && apex.some((line) => line.result.tds > 0));

if (failed) {
  console.error(`\n${failed} failed`);
  process.exit(1);
}
console.log('\nall TDS checks passed');
