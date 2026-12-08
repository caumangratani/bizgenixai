// Worked cases from the 8 Dec 2026 salary-slip brief, T1–T15.
import { amountInWords } from '../app/tools/_kit/lib/format';
import { computeSlip, payslipFileName, summarise, type PayComponent, type PayInput } from '../app/tools/_kit/lib/payroll/calc';
import { esicPeriodCovers } from '../app/tools/_kit/lib/payroll/rules';
import { zipStore } from '../app/tools/_kit/lib/gstreco/xlsx';

let failed = 0;
function check(name: string, ok: boolean, detail = '') {
  if (ok) console.log(`ok  ${name}`);
  else { failed += 1; console.error(`FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
}
const near = (actual: number, expected: number) => actual === expected;

function slip(partial: Partial<PayInput> & { components: PayComponent[] }) {
  return computeSlip({
    year: 2026, month: 11, daysInMonth: 30, daysPaid: 30,
    pfApplies: true, pfMode: 'ceiling', epsMember: true, esicApplies: false, disability: false,
    ptState: 'GJ', gender: 'man', ...partial,
  });
}
const comp = (name: string, amount: number, kind: 'wage' | 'excluded', prorate = true): PayComponent => ({ name, amount, kind, prorate });

const t1 = slip({ components: [comp('Basic', 20000, 'wage'), comp('HRA', 8000, 'excluded'), comp('Special allowance', 7000, 'excluded')] });
check('T1 gross', t1.gross === 35000, String(t1.gross));
check('T1 wage', t1.wage === 20000 && t1.addBack === 0, `${t1.wage} add ${t1.addBack}`);
check('T1 PF', t1.eePf === 2400 && t1.eps === 1666 && t1.erEpf === 734 && t1.edli === 100 && t1.admin === 100, JSON.stringify({ ee: t1.eePf, eps: t1.eps, er: t1.erEpf, edli: t1.edli, admin: t1.admin }));
check('T1 ESIC off', t1.eeEsic === 0 && t1.erEsic === 0);
check('T1 PT net cost', t1.pt === 200 && t1.net === 32400 && t1.employerCost === 37600, `pt ${t1.pt} net ${t1.net} cost ${t1.employerCost}`);

const t2 = slip({
  daysInMonth: 31, daysPaid: 28,
  components: [comp('Basic', 20000, 'wage'), comp('HRA', 8000, 'excluded'), comp('Special allowance', 7000, 'excluded')],
});
check('T2 proration', t2.earnings[0].amount === 18065 && t2.earnings[1].amount === 7226 && t2.earnings[2].amount === 6323 && t2.gross === 31614, JSON.stringify(t2.earnings));
check('T2 PF PT', t2.eePf === 2168 && t2.eps === 1505 && t2.erEpf === 663 && t2.pt === 200, JSON.stringify({ ee: t2.eePf, eps: t2.eps, er: t2.erEpf, pt: t2.pt }));

const t3 = slip({
  esicApplies: true,
  components: [comp('Basic', 9000, 'wage'), comp('HRA', 4500, 'excluded'), comp('Conveyance', 1600, 'excluded'), comp('Special allowance', 2900, 'excluded')],
});
check('T3 no add-back', t3.addBack === 0 && t3.wage === 9000 && t3.gross === 18000, `w ${t3.wage} add ${t3.addBack}`);
check('T3 statutory', t3.eePf === 1080 && t3.eps === 750 && t3.erEpf === 330 && t3.eeEsic === 135 && t3.erEsic === 585 && t3.pt === 200 && t3.net === 16585, JSON.stringify({ ee: t3.eePf, eps: t3.eps, er: t3.erEpf, eee: t3.eeEsic, ere: t3.erEsic, net: t3.net }));

const t4 = slip({ components: [comp('Basic', 10000, 'wage'), comp('HRA', 15000, 'excluded'), comp('Special allowance', 15000, 'excluded')] });
check('T4 add-back', t4.addBack === 10000 && t4.wage === 20000 && t4.eePf === 2400, `add ${t4.addBack} w ${t4.wage} pf ${t4.eePf}`);
check('T4 warning', t4.warnings.some((line) => line.includes('added back')));

const t5 = slip({ pfMode: 'ceiling', components: [comp('Basic', 40000, 'wage'), comp('HRA', 16000, 'excluded')] });
check('T5 ceiling', t5.pfBase === 25000 && t5.eePf === 3000 && t5.eps === 2083 && t5.erEpf === 917 && t5.edli === 125 && t5.admin === 125, JSON.stringify({ base: t5.pfBase, ee: t5.eePf, eps: t5.eps, er: t5.erEpf, edli: t5.edli, admin: t5.admin }));

const t6 = slip({ year: 2026, month: 8, components: [comp('Basic', 40000, 'wage'), comp('HRA', 16000, 'excluded')] });
check('T6 August ceiling', t6.ceiling === 15000 && t6.pfBase === 15000 && t6.eePf === 1800 && t6.eps === 1250 && t6.erEpf === 550 && t6.edli === 75 && t6.admin === 75, JSON.stringify({ c: t6.ceiling, base: t6.pfBase, ee: t6.eePf, eps: t6.eps, er: t6.erEpf }));

const t7 = slip({ ptState: 'MH', gender: 'woman', components: [comp('Basic', 24000, 'wage')] });
check('T7 Maharashtra woman', t7.pt === 0 && t7.gross === 24000, String(t7.pt));
const t8n = slip({ ptState: 'MH', gender: 'man', components: [comp('Basic', 9000, 'wage')] });
const t8f = slip({ ptState: 'MH', gender: 'man', month: 2, components: [comp('Basic', 9000, 'wage')] });
check('T8 Maharashtra man 9000', t8n.pt === 175 && t8f.pt === 175, `${t8n.pt} ${t8f.pt}`);
const t9 = slip({ ptState: 'MH', gender: 'man', month: 2, components: [comp('Basic', 30000, 'wage')] });
check('T9 February', t9.pt === 300, String(t9.pt));
const k1 = slip({ ptState: 'KA', components: [comp('Basic', 24999, 'wage')] });
const k2 = slip({ ptState: 'KA', components: [comp('Basic', 25000, 'wage')] });
const k3 = slip({ ptState: 'KA', month: 2, components: [comp('Basic', 25000, 'wage')] });
check('T10 Karnataka', k1.pt === 0 && k2.pt === 200 && k3.pt === 300, `${k1.pt} ${k2.pt} ${k3.pt}`);

const t11 = slip({ esicApplies: true, components: [comp('Basic', 23000, 'wage')] });
check('T11 ESIC next rupee', t11.eeEsic === 173 && t11.erEsic === 748, `${t11.eeEsic} ${t11.erEsic}`);
check('T11 stays covered in December', esicPeriodCovers({ month: 12, grossAtPeriodStart: 20500, disability: false }));
check('T11 stops in April when the new period starts above the ceiling', !esicPeriodCovers({ month: 4, grossAtPeriodStart: 23000, disability: false }));

const t12 = slip({ esicApplies: true, daysInMonth: 26, daysPaid: 26, averageDailyWage: 170, components: [comp('Basic', 4420, 'wage')] });
check('T12 low daily wage', t12.eeEsic === 0 && t12.erEsic === 144, `${t12.eeEsic} ${t12.erEsic}`);

const t13 = slip({ pfMode: 'actual', epsMember: false, components: [comp('Basic', 30000, 'wage')] });
check('T13 no EPS, PF on actual', t13.eePf === 3600 && t13.eps === 0 && t13.erEpf === 3600 && t13.edli === 125 && t13.admin === 150, JSON.stringify({ ee: t13.eePf, eps: t13.eps, er: t13.erEpf, edli: t13.edli, admin: t13.admin }));

check('T14 words', amountInWords(32400, 'INR', { cheque: true }) === 'Rupees Thirty-Two Thousand Four Hundred Only', amountInWords(32400, 'INR', { cheque: true }));
check('T14 slip words', t1.words === 'Rupees Thirty-Two Thousand Four Hundred Only', t1.words);

const totals = summarise([t1, t3, t5]);
check('T15 gross', totals.gross === 109000, String(totals.gross));
check('T15 PF', totals.eePf === 6480, String(totals.eePf));

const blocked = slip({ components: [comp('HRA', 5000, 'excluded')] });
check('zero basic blocked', blocked.error === 'Basic or DA must be entered.');
check('September note', slip({ month: 9, components: [comp('Basic', 20000, 'wage')] }).septemberNote);
check('near helper', near(1, 1));

const { inflateSync } = await import('node:zlib');
const { buildLetterPdf } = await import('../app/tools/_kit/lib/pdf');
const rupeeLine = `Net pay ₹${t1.net.toLocaleString('en-IN')}`;
const names = [
  payslipFileName('E01', 'Asha Patel', 2026, 11),
  payslipFileName('E02', 'Ravi Shah', 2026, 11),
  payslipFileName('E03', 'Neel Joshi', 2026, 11),
];
const pdfs = await Promise.all(names.map(() => buildLetterPdf({
  title: 'Payslip',
  paragraphs: [rupeeLine],
})));
function pdfHasRupee(bytes: Uint8Array): boolean {
  const latin = Buffer.from(bytes).toString('latin1');
  const streams = [...latin.matchAll(/stream\r?\n([\s\S]*?)\r?\nendstream/g)];
  return streams.some((match) => {
    const raw = Buffer.from(match[1], 'latin1');
    let text = '';
    try { text = inflateSync(raw).toString('latin1'); } catch { text = raw.toString('latin1'); }
    return text.includes('<20B9>');
  });
}
check('payslip pdf is a real PDF', pdfs[0][0] === 0x25 && pdfs[0][1] === 0x50 && pdfs[0][2] === 0x44 && pdfs[0][3] === 0x46);
check('payslip pdf contains the rupee sign', pdfs.every(pdfHasRupee));
const zip = zipStore(names.map((name, index) => ({ name, data: pdfs[index] })));
const zipText = new TextDecoder().decode(zip);
check('T15 zip has 3 pdf names', names.every((name) => zipText.includes(name)) && zip[0] === 0x50 && zip[1] === 0x4b, names.join(', '));

if (failed) { console.error(`${failed} failed`); process.exit(1); }
console.log('salary slip checks passed');
