// Worked cases from the 8 Dec 2026 HR letter brief.
import { amountInWords } from '../app/tools/_kit/lib/format';
import { zipStore } from '../app/tools/_kit/lib/gstreco/xlsx';
import {
  leaveEncashment, missingAppointmentFields, salaryToLastDay, serviceSpan, settlementNet, settlementWords, wageWarning, WAGE_WARNING, incrementWork,
} from '../app/tools/_kit/lib/hr/calc';
import { assignExportRef, bulkPlan, letterToHtml, letterTypeFromQuery, renderLetter, type LetterFields } from '../app/tools/_kit/lib/hr/letters';

let failed = 0;
function check(name: string, ok: boolean, detail = '') {
  if (ok) console.log(`ok  ${name}`);
  else { failed += 1; console.error(`FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
}

check('T1 duration', serviceSpan('2022-06-01', '2026-11-30').text === '4 years and 6 months', serviceSpan('2022-06-01', '2026-11-30').text);
check('T2 duration', serviceSpan('2025-01-15', '2026-07-14').text === '1 year and 6 months', serviceSpan('2025-01-15', '2026-07-14').text);

const filled = {
  name: 'R. Mehta', dob: '1994-04-02', parentName: 'K. Mehta', designation: 'Accountant',
  employmentType: 'Regular', doj: '2024-01-01', basic: '30000', allowances: 'HRA 12000',
  epf: 'EPF applies. ESIC does not.', duties: 'Books, billing and bank reconciliation.', signatory: 'A. Shah',
};
const missing = missingAppointmentFields({ ...filled, uan: '', esic: '', skill: '', lin: '' });
check('T3 three missing', missing.length === 3 && missing.includes('LIN') && missing.includes('UAN or ESIC number') && missing.includes('Skill category'), missing.join(', '));

const inc = incrementWork(600000, 10, '2026-04-01', '2026-12-08');
check('T4 increment', inc.newCtc === 660000 && inc.monthly === 55000 && inc.arrears === 40000 && inc.months === 8, JSON.stringify(inc));

check('T5 salary days', salaryToLastDay(31000, '2026-11-18', 'calendar') === 18600, String(salaryToLastDay(31000, '2026-11-18', 'calendar')));
const leave = leaveEncashment(20000, 12, 26);
check('T6 leave', Math.abs(leave.paise - 9230.77) < 0.01 && leave.rupees === 9231, JSON.stringify(leave));
const net = settlementNet([18600, 9231], [5000, 2000]);
check('T7 net', net === 20831, String(net));
check('T7 words', settlementWords(net) === amountInWords(20831, 'INR') && settlementWords(net).includes('Twenty Thousand Eight Hundred Thirty-One'), settlementWords(net));

const html = letterToHtml(base({ type: 'experience', employeeName: '<script>alert(1)</script>' }));
check('T8 escaped', !html.includes('<script>') && html.includes('&lt;script&gt;'), html.slice(0, 180));

const codes = Array.from({ length: 25 }, (_, i) => `E${String(i + 1).padStart(2, '0')}`);
const plan = bulkPlan(codes, 'increment', '2026-27');
const zip = zipStore(plan.map((row) => ({ name: row.file, data: new TextEncoder().encode('%PDF-1.4\n% increment letter') })));
const zipText = Buffer.from(zip).toString('latin1');
check('T9 count', plan.length === 25 && plan[0].ref === '001' && plan[24].ref === '025');
check('T9 names', plan.every((row) => zipText.includes(row.file)) && plan[0].file === 'E01-increment-2026-27.pdf' && plan[24].file === 'E25-increment-2026-27.pdf');

check('T10 wage warning', wageWarning(240000, 0, 0, 600000) === WAGE_WARNING);
check('T10 no warning at half', wageWarning(300000, 0, 0, 600000) === null);

const fixed = renderLetter(base({ type: 'offer', employmentType: 'Fixed-term' }));
check('T11 parity', fixed.blocks.some((block) => block.type === 'paragraph' && block.text.includes('pro rata')));

check('T12 query', letterTypeFromQuery('relieving') === 'relieving');
const firstExport = assignExportRef({ lock: null, key: 'same-letter', liveRef: 'HR/26-27/001', seq: 1 });
const secondExport = assignExportRef({ lock: firstExport.lock, key: 'same-letter', liveRef: 'HR/26-27/002', seq: firstExport.seq });
check('PDF and Word share one number', firstExport.ref === 'HR/26-27/001' && secondExport.ref === 'HR/26-27/001' && secondExport.seq === 2, `${firstExport.ref} ${secondExport.ref}`);
check('LWD before DOJ blocked', !!serviceSpan('2026-12-01', '2026-01-01').error);

function base(partial: Partial<LetterFields> & Pick<LetterFields, 'type'>): LetterFields {
  return {
    tone: 'formal', ref: 'HR/26-27/001', date: '2026-12-08', companyName: 'Sample Traders Pvt Ltd',
    companyAddress: 'Ahmedabad', signatory: 'A. Shah', designationSign: 'Director',
    employeeName: 'R. Mehta', firstName: 'R.', designation: 'Accountant', ...partial,
  };
}

if (failed) {
  console.error(`\n${failed} failed`);
  process.exit(1);
}
console.log('\nall HR letter checks passed');
