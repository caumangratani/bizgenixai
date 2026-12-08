// Worked cases from the 8 Dec 2026 ratio and working-capital brief. Sample company: Shree Fasteners, ₹ lakh.
import { analyse, drawingPower, mpbf, sampleFasteners, scaleFigures, turnoverMethod } from '../app/tools/_kit/lib/ratios/calc';

let failed = 0;
function check(name: string, ok: boolean, detail = '') {
  if (ok) console.log(`ok  ${name}`);
  else { failed += 1; console.error(`FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
}

const near = (a: number | null, b: number, places = 2) => a != null && Math.abs(a - b) < 10 ** -(places - 1) / 2;

const sample = sampleFasteners();
const report = analyse(sample, { debtEquity: 0.55, current: 1.95 });
const get = (id: string) => report.rows.find((row) => row.id === id)!;
const d = report.derived;

check('derived PAT 81', d.pat === 81, String(d.pat));
check('derived EBITDA 168 EBIT 144 PBT 108', d.ebitda === 168 && d.ebit === 144 && d.pbt === 108, `${d.ebitda} ${d.ebit} ${d.pbt}`);
check('CA 450 CL 280', d.currentAssets === 450 && d.currentLiabilities === 280);

check('T1 current ratio 1.61', get('current').display === '1.61', get('current').display);
check('T2 quick ratio 0.96', get('quick').display === '0.96', get('quick').display);
check('T3 debt-equity 0.78', get('debtEquity').display === '0.78', get('debtEquity').display);
check('T4 DSCR 2.52', get('dscr').display === '2.52', get('dscr').display);
check('T5 ROE 24.5%', get('roe').display === '24.5%', get('roe').display);
check('T6 inventory turnover 4.94 and 74 days', get('inventoryTurnover').display.startsWith('4.94') && get('inventoryDays').display === '74 days', `${get('inventoryTurnover').display} ${get('inventoryDays').display}`);
check('T7 receivables 6.32 and 58 days', get('receivablesTurnover').display.startsWith('6.32') && get('debtorDays').display === '58 days', `${get('receivablesTurnover').display} ${get('debtorDays').display}`);
check('T8 purchases 860, payables 8.19, 45 days', d.purchases === 860 && get('payablesTurnover').display.startsWith('8.19') && get('creditorDays').display === '45 days', `${d.purchases} ${get('payablesTurnover').display} ${get('creditorDays').display}`);
check('T9 cash cycle 87', get('cashCycle').display === '87 days', get('cashCycle').display);
check('T10 net capital turnover 7.06', get('netCapitalTurnover').display === '7.06', get('netCapitalTurnover').display);
check('T11 margins', get('netProfit').display === '6.8%' && get('gross').display === '30.0%' && get('ebitda').display === '14.0%', `${get('netProfit').display} ${get('gross').display} ${get('ebitda').display}`);
check('T12 ROCE 22.5%', get('roce').display === '22.5%', get('roce').display);
check('T13 interest coverage 4.00', get('interestCoverage').display === '4.00', get('interestCoverage').display);

const de = get('debtEquity');
const cr = get('current');
check('T14 debt-equity reason required', de.reasonRequired && (de.changeDisplay === '+41.4%' || de.changeDisplay === '+41.5%'), de.changeDisplay);
check('T14 current ratio no reason', !cr.reasonRequired && cr.changeDisplay === '-17.6%', cr.changeDisplay);

const bank = mpbf(sample);
check('T15 MPBF', near(bank.gap, 290, 1) && near(bank.methodI, 217.5, 1) && near(bank.methodII, 177.5, 1) && bank.withinBoth, JSON.stringify(bank));

const small = turnoverMethod(40_000_000, 'rupee');
check('T16 turnover ₹4 crore', small.requirement === 10_000_000 && small.bank === 8_000_000 && small.margin === 2_000_000 && !small.above, JSON.stringify(small));
const big = turnoverMethod(120_000_000, 'rupee');
check('T16 above ₹5 crore note', big.above && (big.note || '').includes('Above ₹5 crore'), big.note);

const dp = drawingPower({
  inventory: 180, unpaidCreditors: 110, lessCreditors: true, stockMargin: 0.25,
  eligibleReceivables: 170, debtorMargin: 0.4, sanctioned: 150, outstanding: 120,
});
check('T17 drawing power', near(dp.drawingPower, 154.5, 1) && dp.used === 150 && dp.headroom === 30, JSON.stringify(dp));
check('T18 operating cash flow 111', d.operatingCashFlowBeforeTax === 138 && d.operatingCashFlow === 111, `${d.operatingCashFlowBeforeTax} ${d.operatingCashFlow}`);

const noInterest = analyse({ ...sample, financeCost: 0 });
check('T19 no finance cost', noInterest.rows.find((row) => row.id === 'interestCoverage')?.display === '–' && noInterest.rows.find((row) => row.id === 'interestCoverage')?.note === 'no finance cost');

const scaled = analyse(scaleFigures(sample, 100_000));
check('T20 ratios unchanged after unit switch', get('current').value === scaled.rows.find((row) => row.id === 'current')?.value);
check('T20 amounts scale', scaled.derived.pat === 81 * 100_000);

check('negative equity wording', analyse({ ...sample, equity: -10 }).rows.find((row) => row.id === 'debtEquity')?.display === 'negative net worth');
check('Schedule III has 11 ratios', report.scheduleIII.length === 11, String(report.scheduleIII.length));
check('ROI not applicable', get('roi').display === 'not applicable');

if (failed) {
  console.error(`\n${failed} failed`);
  process.exit(1);
}
console.log('\nall ratio checks passed');
