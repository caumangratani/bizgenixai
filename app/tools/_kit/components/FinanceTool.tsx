'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { gaEvent } from '../../../Analytics';
import { analyse, drawingPower, emptyFigures, mpbf, sampleFasteners, scaleFigures, turnoverMethod, type Figures, type Unit } from '../lib/ratios/calc';
import { downloadBytes } from '../lib/download';
import { buildXlsx } from '../lib/gstreco/xlsx';
import { PromptPack } from './PromptPack';
import { ResultEnquiry } from './ResultEnquiry';
import { RulesChecked } from './RulesChecked';
import { PRIVACY, ToolByline } from './ToolByline';

const CHECKED = '2026-12-08';
const moneyKeys: (keyof Figures)[] = [
  'revenue', 'otherIncome', 'cogs', 'operatingExpenses', 'depreciation', 'financeCost', 'tax',
  'equity', 'ltBorrowings', 'stBorrowings', 'currentMaturities', 'tradePayables', 'otherCurrentLiabilities',
  'fixedAssets', 'inventory', 'receivables', 'cash', 'otherCurrentAssets', 'principalRepaid', 'leasePayments',
];
const labels: Record<string, string> = {
  revenue: 'Revenue from operations', otherIncome: 'Other income', cogs: 'Cost of goods sold',
  operatingExpenses: 'Operating expenses, excluding depreciation', depreciation: 'Depreciation',
  financeCost: 'Finance cost', tax: 'Tax', equity: 'Equity (share capital + reserves)',
  ltBorrowings: 'Long-term borrowings', stBorrowings: 'Short-term bank borrowings',
  currentMaturities: 'Current maturities of long-term debt', tradePayables: 'Trade payables',
  otherCurrentLiabilities: 'Other current liabilities', fixedAssets: 'Fixed assets (net)',
  inventory: 'Inventory', receivables: 'Trade receivables', cash: 'Cash and bank',
  otherCurrentAssets: 'Other current assets', principalRepaid: 'Principal repaid this year',
  leasePayments: 'Lease payments',
};

function bagFrom(figures: Figures): Record<string, string> {
  const bag: Record<string, string> = {};
  for (const key of moneyKeys) bag[key] = String(figures[key] ?? '');
  return bag;
}

function toFigures(bag: Record<string, string>, openings: Record<string, string>, share: string): Figures {
  const figures = emptyFigures();
  for (const key of moneyKeys) {
    const n = Number(String(bag[key] ?? '').replace(/,/g, ''));
    (figures[key] as number) = Number.isFinite(n) ? n : 0;
  }
  const open = (key: keyof Figures, from: string) => {
    const raw = openings[from];
    if (raw == null || raw.trim() === '') return;
    const n = Number(raw.replace(/,/g, ''));
    if (Number.isFinite(n)) (figures[key] as number) = n;
  };
  open('equityOpening', 'equity');
  open('inventoryOpening', 'inventory');
  open('receivablesOpening', 'receivables');
  open('tradePayablesOpening', 'tradePayables');
  open('otherCurrentAssetsOpening', 'otherCurrentAssets');
  open('otherCurrentLiabilitiesOpening', 'otherCurrentLiabilities');
  const shareN = Number(share);
  figures.creditSalesShare = Number.isFinite(shareN) && shareN > 0 ? shareN / 100 : 1;
  return figures;
}

const fmt = (n: number) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 });

export default function FinanceTool({ mode }: { mode: 'ratios' | 'working-capital' }) {
  const [unit, setUnit] = useState<Unit>('lakh');
  const [bag, setBag] = useState<Record<string, string>>(() => bagFrom(sampleFasteners()));
  const [last, setLast] = useState<Record<string, string>>({ equity: '300', inventory: '160', receivables: '180', tradePayables: '100' });
  const [share, setShare] = useState('100');
  const [priorCurrent, setPriorCurrent] = useState('1.95');
  const [priorDe, setPriorDe] = useState('0.55');
  const [projected, setProjected] = useState('400');
  const [stockMargin, setStockMargin] = useState('25');
  const [debtorMargin, setDebtorMargin] = useState('40');
  const [eligible, setEligible] = useState('170');
  const [sanctioned, setSanctioned] = useState('150');
  const [lessCreditors, setLessCreditors] = useState(true);
  const [brand, setBrand] = useState(false);
  const [filled, setFilled] = useState(true);

  const figures = useMemo(() => toFigures(bag, last, share), [bag, last, share]);
  const report = useMemo(() => {
    const prior: Partial<Record<string, number>> = {};
    if (priorCurrent.trim()) prior.current = Number(priorCurrent);
    if (priorDe.trim()) prior.debtEquity = Number(priorDe);
    return analyse(figures, prior);
  }, [figures, priorCurrent, priorDe]);
  const bank = mpbf(figures);
  const turn = turnoverMethod(Number(projected) || 0, unit);
  const dp = drawingPower({
    inventory: figures.inventory,
    unpaidCreditors: figures.tradePayables,
    lessCreditors,
    stockMargin: (Number(stockMargin) || 0) / 100,
    eligibleReceivables: Number(eligible) || 0,
    debtorMargin: (Number(debtorMargin) || 0) / 100,
    sanctioned: Number(sanctioned) || 0,
    outstanding: figures.stBorrowings,
  });
  const unitLabel = unit === 'lakh' ? '₹ lakh' : '₹';

  function setField(key: string, value: string) { setBag((prev) => ({ ...prev, [key]: value })); setFilled(true); }
  function loadSample() {
    setUnit('lakh');
    setBag(bagFrom(sampleFasteners()));
    setLast({ equity: '300', inventory: '160', receivables: '180', tradePayables: '100' });
    setPriorCurrent('1.95');
    setPriorDe('0.55');
    setProjected('400');
    setEligible('170');
    setSanctioned('150');
    setStockMargin('25');
    setDebtorMargin('40');
    setLessCreditors(true);
    setShare('100');
    setFilled(true);
    gaEvent('tool_used', { tool: mode === 'ratios' ? 'ratio-analysis-calculator' : 'working-capital-calculator' });
  }
  function clearAll() {
    setBag({});
    setLast({});
    setPriorCurrent('');
    setPriorDe('');
    setFilled(false);
  }
  function switchUnit(next: Unit) {
    if (next === unit) return;
    const factor = next === 'rupee' ? 100_000 : 1 / 100_000;
    const scaled = scaleFigures(toFigures(bag, {}, '100'), factor);
    setBag(bagFrom(scaled));
    const scaledLast: Record<string, string> = {};
    for (const [key, value] of Object.entries(last)) {
      const n = Number(value);
      if (Number.isFinite(n) && value.trim()) scaledLast[key] = String(n * factor);
    }
    setLast(scaledLast);
    setProjected((value) => value.trim() ? String((Number(value) || 0) * factor) : value);
    setEligible((value) => value.trim() ? String((Number(value) || 0) * factor) : value);
    setSanctioned((value) => value.trim() ? String((Number(value) || 0) * factor) : value);
    setUnit(next);
  }

  function excel() {
    const bytes = buildXlsx([
      { name: 'Inputs', rows: [['Field', 'This year', 'Last year'], ...moneyKeys.map((key) => [labels[key], bag[key] || '', last[key] || ''])] },
      { name: 'Ratios', rows: [['Ratio', 'This year', 'Change', 'Formula', 'Meaning'], ...report.rows.map((row) => [row.name, row.display, row.changeDisplay, row.formula, row.meaning])] },
      { name: 'Schedule III', rows: [['Ratio', 'This year', 'Change', 'Reason required'], ...report.scheduleIII.map((row) => [row.name, row.display, row.changeDisplay, row.reasonRequired ? 'Yes, above 25%' : 'No'])] },
      { name: 'Working capital', rows: [['Net working capital', report.derived.netWorkingCapital], ['Gap (CA − CL excl. bank)', bank.gap], ['MPBF method I', bank.methodI], ['MPBF method II', bank.methodII], ['Turnover requirement', turn.requirement], ['Bank finance 20%', turn.bank], ['Margin 5%', turn.margin], ['Drawing power', dp.drawingPower], ['Headroom', dp.headroom]] },
      { name: 'Cash flow', rows: [['Profit before tax', report.derived.pbt], ['Before tax paid', report.derived.operatingCashFlowBeforeTax], ['Operating cash flow', report.derived.operatingCashFlow], ['Note', report.derived.cashFlowNote]] },
    ]);
    downloadBytes(mode === 'ratios' ? 'ratio-analysis.xlsx' : 'working-capital.xlsx', bytes, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    gaEvent('file_downloaded', { tool: mode === 'ratios' ? 'ratio-analysis-calculator' : 'working-capital-calculator' });
  }

  async function pdf() {
    const { buildLetterPdf } = await import('../lib/pdf');
    const bytes = await buildLetterPdf({
      title: mode === 'ratios' ? 'Ratio analysis' : 'Working capital',
      subtitle: `Figures in ${unitLabel}. A helper, not a loan sanction or an audit opinion.`,
      footerBrand: brand,
      paragraphs: report.health,
      tables: [{ headers: ['Ratio', 'Value', 'Change'], rows: report.rows.slice(0, 16).map((row) => [row.name, row.display, row.changeDisplay]) }],
    });
    downloadBytes('finance-summary.pdf', bytes, 'application/pdf');
    gaEvent('file_downloaded', { tool: mode });
  }

  const current = report.rows.find((row) => row.id === 'current');
  const prompts = [
    { title: 'Three things to fix in 90 days', body: `Act as my CFO. Here are my ratios: ${report.rows.map((row) => `${row.name} ${row.display} (change ${row.changeDisplay})`).join('; ')}. Tell me the three things that improved, the three that worsened, and what to do in the next 90 days.` },
    { title: 'Schedule III wording', body: `Write the Schedule III ratio explanations for changes above 25% in audit-note language: ${report.scheduleIII.filter((row) => row.reasonRequired).map((row) => `${row.name} ${row.display}, change ${row.changeDisplay}`).join('; ') || 'No ratio moved by more than 25%.'}` },
    { title: 'Bank meeting questions', body: `I am meeting my bank for a working capital renewal. From these figures, list the questions the bank will ask and how I should answer each. Current ratio ${current?.display}. DSCR ${report.rows.find((row) => row.id === 'dscr')?.display}. MPBF I ${fmt(bank.methodI)}, MPBF II ${fmt(bank.methodII)} ${unitLabel}.` },
    { title: 'Profit versus cash', body: `My profit before tax is ${fmt(report.derived.pbt)} and operating cash flow is ${report.derived.operatingCashFlow == null ? 'not computed' : fmt(report.derived.operatingCashFlow)} ${unitLabel}. Explain where the cash went, in plain words for my partners.` },
    { title: 'Cut the cash cycle', body: `Suggest 5 ways to cut my cash cycle of ${report.rows.find((row) => row.id === 'cashCycle')?.display} in my business, with the effect of each in days and money. ${report.biggestLever}` },
    { title: 'Monthly MIS rows', body: 'Make a one-page monthly MIS format with these ratios tracked every month: current ratio, debtor days, inventory days, creditor days, cash cycle, DSCR, interest coverage, net profit ratio.' },
    { title: 'Explain each ratio simply', body: `Explain each of these ratios to a non-finance owner in one sentence, and what a weak value would mean: ${report.rows.map((row) => `${row.name} ${row.display}`).join('; ')}.` },
  ];

  return (
    <div className="ba">
      <p className="ba-privacy">{PRIVACY}</p>
      <ToolByline />
      <div className="ba-actions">
        <button type="button" className="ba-sample" onClick={loadSample}>Load Shree Fasteners (sample)</button>
        <button type="button" className="ba-ghost" onClick={clearAll}>Clear saved details</button>
        <button type="button" className="ba-chip" aria-pressed={unit === 'lakh'} onClick={() => switchUnit('lakh')}>₹ lakh</button>
        <button type="button" className="ba-chip" aria-pressed={unit === 'rupee'} onClick={() => switchUnit('rupee')}>₹</button>
      </div>
      <p className="ba-note">Sample figures are fictional. Last year’s closing balances are the opening balances for averages. Leave last year blank and the average uses the closing figure.</p>

      <section className="ba-card">
        <h2>Your figures ({unitLabel})</h2>
        <div className="ba-scroll">
          <table>
            <thead><tr><th>Line</th><th>This year</th><th>Last year</th></tr></thead>
            <tbody>
              {moneyKeys.map((key) => (
                <tr key={key}>
                  <th>{labels[key]}</th>
                  <td><input aria-label={`${labels[key]}, this year`} inputMode="decimal" value={bag[key] ?? ''} onChange={(event) => setField(key, event.target.value)} /></td>
                  <td><input aria-label={`${labels[key]}, last year`} inputMode="decimal" value={last[key] ?? ''} onChange={(event) => setLast((prev) => ({ ...prev, [key]: event.target.value }))} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="ba-grid cols-2">
          <label>Credit sales share (%)<input inputMode="decimal" value={share} onChange={(event) => setShare(event.target.value)} /></label>
          <label>Last year’s current ratio, if you know it<input inputMode="decimal" value={priorCurrent} onChange={(event) => setPriorCurrent(event.target.value)} /></label>
          <label>Last year’s debt-equity, if you know it<input inputMode="decimal" value={priorDe} onChange={(event) => setPriorDe(event.target.value)} /></label>
        </div>
      </section>

      {!filled ? <p className="ba-note">Enter this year’s revenue to see the ratios. Or load the sample.</p> : (
        <>
          {mode === 'ratios' && (
            <section className="ba-card" aria-live="polite">
              <p className="ba-kicker">Current ratio</p>
              <p className="ba-hero">{current?.display}</p>
              <p>{current?.meaning}</p>
              <ul>{report.health.map((line) => <li key={line}>{line}</li>)}</ul>
              <p className="ba-note">This is a helper, not an audit opinion or a bank sanction. Bands such as 1.33 are labelled as a bank method, not a rule.</p>
              <ResultEnquiry line="Want a monthly MIS pack with these ratios from your Tally data, ready for your bank and partners?" prefill="I used the ratio analysis tool. Turnover about ₹__. I want help with: (MIS / bank renewal / cash flow)" />
            </section>
          )}

          {mode === 'working-capital' && (
            <section className="ba-card" aria-live="polite">
              <p className="ba-kicker">Net working capital</p>
              <p className="ba-hero">{fmt(report.derived.netWorkingCapital)}</p>
              <p className="ba-note">{unitLabel}. Current assets {fmt(report.derived.currentAssets)} minus current liabilities {fmt(report.derived.currentLiabilities)}. Cash cycle: {report.rows.find((row) => row.id === 'cashCycle')?.display}.</p>
              <h3>Turnover method</h3>
              <label>Projected annual turnover ({unitLabel})<input inputMode="decimal" value={projected} onChange={(event) => setProjected(event.target.value)} /></label>
              <p>Requirement {fmt(turn.requirement)} · bank finance {fmt(turn.bank)} · your margin {fmt(turn.margin)}.</p>
              <p className="ba-warn">{turn.note}</p>
              <h3>MPBF, for reference</h3>
              <p>{bank.note}</p>
              <p>Working-capital gap {fmt(bank.gap)}. Method I {fmt(bank.methodI)}. Method II {fmt(bank.methodII)}. Current bank borrowing {fmt(bank.bankBorrowing)}{bank.withinBoth ? ' is within both methods in this working.' : ''}.</p>
              <h3>Drawing power</h3>
              <p className="ba-warn">{dp.note}</p>
              <div className="ba-grid cols-2">
                <label>Stock margin (%)<input inputMode="decimal" value={stockMargin} onChange={(event) => setStockMargin(event.target.value)} /></label>
                <label>Debtor margin (%)<input inputMode="decimal" value={debtorMargin} onChange={(event) => setDebtorMargin(event.target.value)} /></label>
                <label>Eligible receivables ({unitLabel})<input inputMode="decimal" value={eligible} onChange={(event) => setEligible(event.target.value)} /></label>
                <label>Sanctioned limit ({unitLabel})<input inputMode="decimal" value={sanctioned} onChange={(event) => setSanctioned(event.target.value)} /></label>
                <label className="ba-check"><input type="checkbox" checked={lessCreditors} onChange={(event) => setLessCreditors(event.target.checked)} /> Less unpaid creditors</label>
              </div>
              <p>Drawing power {fmt(dp.drawingPower)}. Amount used against the sanction {fmt(dp.used)}. Headroom {fmt(dp.headroom)}.</p>
              <ResultEnquiry line="Preparing for a working capital renewal or a CMA?" prefill="I used the working capital calculator. Turnover about ₹__. I want help with: (MIS / bank renewal / cash flow)" />
            </section>
          )}

          <section className="ba-card">
            <h2>{mode === 'ratios' ? 'Every ratio' : 'The ratios behind the working capital'}</h2>
            <div className="ba-scroll">
              <table>
                <thead><tr><th>Ratio</th><th>Value</th><th>Change</th><th>What it means</th></tr></thead>
                <tbody>
                  {(mode === 'ratios' ? report.rows : report.rows.filter((row) => ['current', 'quick', 'cashCycle', 'debtorDays', 'inventoryDays', 'creditorDays', 'dscr', 'interestCoverage'].includes(row.id))).map((row) => (
                    <tr key={row.id}>
                      <th>{row.name}{row.scheduleIII ? '' : ''}<br /><span className="ba-hint">{row.formula}</span></th>
                      <td className="ba-num">{row.display}{row.note ? <><br /><span className="ba-hint">{row.note}</span></> : null}</td>
                      <td>{row.changeDisplay}{row.reasonRequired ? <><br /><span className="ba-flag">Reason needed (above 25%)</span></> : null}</td>
                      <td>{row.meaning}<br /><span className="ba-hint">{row.worked}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {mode === 'working-capital' && <p><Link href="/tools/ratio-analysis-calculator">Open the full ratio analysis</Link>, including the Schedule III note.</p>}
            {mode === 'ratios' && <p><Link href="/tools/working-capital-calculator">Open the working capital view</Link> for the turnover method, MPBF and drawing power. For the “collect 15 days faster” money, use <Link href="/tools/where-is-my-money-stuck">Where is my money stuck?</Link></p>}
          </section>

          {mode === 'ratios' && (
            <section className="ba-card">
              <h2>Schedule III note</h2>
              <p>Companies disclose these 11 ratios and explain a change above 25%. The reason is yours to write. This table only flags the rows.</p>
              <div className="ba-scroll">
                <table>
                  <thead><tr><th>Ratio</th><th>This year</th><th>Change vs last year</th><th>Reason</th></tr></thead>
                  <tbody>
                    {report.scheduleIII.map((row) => (
                      <tr key={row.id}>
                        <th>{row.name}</th>
                        <td className="ba-num">{row.display}</td>
                        <td>{row.changeDisplay}</td>
                        <td>{row.reasonRequired ? 'Write why this moved by more than 25%.' : row.id === 'roi' && row.display === 'not applicable' ? 'Not applicable' : 'No explanation required on the 25% test.'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <section className="ba-card">
            <h2>Profit and cash</h2>
            <p>Operating cash flow (indirect method): {report.derived.operatingCashFlow == null ? '–' : fmt(report.derived.operatingCashFlow)} {unitLabel}.</p>
            <p className="ba-hint">{report.derived.cashFlowNote} Profit before tax {fmt(report.derived.pbt)}, plus depreciation and finance cost, adjusted for the change in inventory, receivables and payables, then less tax.</p>
            <div className="ba-actions">
              <button type="button" className="ba-btn" onClick={excel}>Download Excel</button>
              <button type="button" className="ba-ghost" onClick={() => { void pdf(); }}>PDF summary</button>
              <button type="button" className="ba-ghost" onClick={() => window.print()}>Print</button>
            </div>
            <label className="ba-check"><input type="checkbox" checked={brand} onChange={(event) => setBrand(event.target.checked)} /> Add a “Made with Bizgenix AI” footer on the PDF</label>
          </section>
        </>
      )}

      <PromptPack prompts={prompts} />
      <RulesChecked checked={CHECKED} sources={[
        { label: 'Schedule III ratio list (ICAI guidance note copy)', href: 'https://igcas.in/wp-content/uploads/2022/01/Guidance-note-on-Non-IND-AS-Schedule-III.pdf' },
        { label: 'RBI master direction cited for the MSME turnover method', href: 'https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=11060' },
      ]} />
    </div>
  );
}
