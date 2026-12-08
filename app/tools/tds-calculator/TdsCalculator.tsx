'use client';

import { useState } from 'react';
import { gaEvent } from '../../Analytics';
import { PromptPack } from '../_kit/components/PromptPack';
import { ResultEnquiry } from '../_kit/components/ResultEnquiry';
import { RulesChecked } from '../_kit/components/RulesChecked';
import { PRIVACY, ToolByline } from '../_kit/components/ToolByline';
import { downloadBytes, downloadText } from '../_kit/lib/download';
import { parseAmount, parseDate } from '../_kit/lib/format';
import { formatLong } from '../_kit/lib/isoDate';
import { buildXlsx } from '../_kit/lib/gstreco/xlsx';
import { runBulk, type BulkRow } from '../_kit/lib/tds/bulk';
import { calculateTds, lateStatementFee, type InterestMethod, type Payee, type TdsInput } from '../_kit/lib/tds/calc';
import { checkPan } from '../_kit/lib/tds/pan';
import { TDS_RULES, type NatureKey } from '../_kit/lib/tds/rules';
import { CHECKED } from '../_kit/lib/calendar/types';
import { sampleBulkRows } from '../_kit/lib/tds/sample';

const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

function natureFromText(raw: string): NatureKey | null {
  const s = raw.toLowerCase();
  if (s.includes('194q') || s.includes('goods')) return 'goods';
  if (s.includes('194m')) return 'ind_contract';
  if (s.includes('194ib')) return 'rent_ind';
  if (s.includes('plant') || s.includes('machinery')) return 'rent_pm';
  if (s.includes('rent')) return 'rent_bld';
  if (s.includes('commission') || s.includes('194h')) return 'commission';
  if (s.includes('senior')) return 'interest_bank_sr';
  if (s.includes('director')) return 'director';
  if (s.includes('technical') || s.includes('call centre') || s.includes('call center')) return 'tech';
  if (s.includes('professional') || s.includes('194j')) return 'prof';
  if (s.includes('interest') && s.includes('bank')) return 'interest_bank';
  if (s.includes('interest') || s.includes('194a')) return 'interest_other';
  if (s.includes('contract') || s.includes('194c') || s.includes('labour') || s.includes('labor')) return 'contractor';
  return null;
}

function asIso(value: unknown): string {
  if (typeof value === 'number' && value > 20000 && value < 80000) {
    const dt = new Date(Date.UTC(1899, 11, 30) + Math.round(value) * 86400000);
    return dt.toISOString().slice(0, 10);
  }
  const parsed = parseDate(value);
  if (!parsed) return '';
  const p = (n: number) => String(n).padStart(2, '0');
  return `${parsed.getFullYear()}-${p(parsed.getMonth() + 1)}-${p(parsed.getDate())}`;
}

function payeeOf(raw: string): Payee {
  const s = raw.toLowerCase();
  if (s.includes('individual') || s.includes('huf') || s.includes('person') || s === 'p') return 'individual_huf';
  return 'other';
}

export default function TdsCalculator() {
  const [tab, setTab] = useState<'one' | 'chart' | 'bulk'>('one');
  const [nature, setNature] = useState<NatureKey>('prof');
  const [payee, setPayee] = useState<Payee>('individual_huf');
  const [panYes, setPanYes] = useState(true);
  const [panText, setPanText] = useState('AAAPA1234A');
  const [bill, setBill] = useState('60000');
  const [gst, setGst] = useState('');
  const [excludeGst, setExcludeGst] = useState(true);
  const [paidSoFar, setPaidSoFar] = useState('0');
  const [specified, setSpecified] = useState(true);
  const [buyer, setBuyer] = useState(true);
  const [lower, setLower] = useState('');
  const [credit, setCredit] = useState('2026-06-10');
  const [deducted, setDeducted] = useState('2026-06-10');
  const [deposited, setDeposited] = useState('2026-07-07');
  const [method, setMethod] = useState<InterestMethod>('calendar');
  const [statementDue, setStatementDue] = useState('2026-07-31');
  const [statementFiled, setStatementFiled] = useState('');
  const [party, setParty] = useState('Mehta Associates');
  const [chartQ, setChartQ] = useState('');
  const [bulk, setBulk] = useState<BulkRow[]>([]);
  const [bulkErrors, setBulkErrors] = useState<string[]>([]);
  const [brand, setBrand] = useState(false);
  const [fileError, setFileError] = useState('');

  const input: TdsInput = {
    nature, payee, pan: panYes, bill: parseAmount(bill) || 0, gst: gst.trim() ? parseAmount(gst) || 0 : 0,
    excludeGst, paidSoFar: parseAmount(paidSoFar) || 0, creditDate: credit || undefined,
    paymentDate: credit || undefined, deductedDate: deducted || undefined, depositedDate: deposited || undefined,
    lowerRatePct: lower.trim() ? parseAmount(lower) : undefined, specifiedPerson: specified, buyerTurnoverAbove10Cr: buyer,
  };
  const result = calculateTds(input);
  const pan = checkPan(panYes ? panText : '');
  const headline = method === 'calendar' ? result.depositInterest.calendar : result.depositInterest.thirty;
  const other = method === 'calendar' ? result.depositInterest.thirty : result.depositInterest.calendar;
  const fee = statementFiled ? lateStatementFee(statementDue, statementFiled, result.tds) : null;
  const chart = TDS_RULES.filter((rule) => `${rule.label} ${rule.search} ${rule.oldSection} ${rule.newSerial}`.toLowerCase().includes(chartQ.trim().toLowerCase()));
  const bulkRun = bulk.length ? runBulk(bulk, { excludeGst, specifiedPerson: specified, buyerTurnoverAbove10Cr: buyer }) : null;

  function loadSample() {
    setTab('one');
    setNature('contractor');
    setPayee('other');
    setPanYes(true);
    setPanText('AAACB1234C');
    setBill('28000');
    setGst('');
    setPaidSoFar('84000');
    setParty('Sample Contracts');
    setCredit('2026-06-20');
    setDeducted('2026-06-20');
    setDeposited('2026-07-09');
    setSpecified(true);
    gaEvent('tool_used', { tool: 'tds-calculator' });
  }

  function loadBulkSample() {
    setTab('bulk');
    setBulk(sampleBulkRows());
    setBulkErrors([]);
    gaEvent('tool_used', { tool: 'tds-calculator' });
  }

  async function onFile(file: File) {
    setFileError('');
    try {
      let grid: unknown[][];
      if (file.name.toLowerCase().endsWith('.csv')) {
        grid = await new Promise((resolve, reject) => {
          void import('papaparse').then(({ default: Papa }) => {
            Papa.parse(file, { complete: (res) => resolve(res.data as unknown[][]), error: () => reject(new Error('Could not read the CSV.')) });
          });
        });
      } else {
        const mod = await import('read-excel-file/browser');
        grid = await mod.readSheet(file) as unknown as unknown[][];
      }
      const [headerRow, ...body] = grid.filter((row) => row.some((cell) => String(cell ?? '').trim()));
      const headers = (headerRow || []).map((cell) => String(cell ?? '').trim().toLowerCase());
      const col = (...names: string[]) => headers.findIndex((header) => names.some((name) => header.includes(name)));
      const cDate = col('date');
      const cParty = col('party', 'vendor', 'name');
      const cPan = col('pan');
      const cNature = col('nature', 'section', 'head');
      const cAmount = col('amount', 'taxable', 'bill');
      const cGst = col('gst');
      const cPayee = col('payee', 'type', 'status');
      if (cDate < 0 || cParty < 0 || cAmount < 0) {
        setFileError('The sheet needs columns for date, party and amount. Add a header row, then try again.');
        return;
      }
      const rows: BulkRow[] = [];
      const problems: string[] = [];
      body.forEach((cells, index) => {
        const rowNo = index + 2;
        const date = asIso(cells[cDate]);
        const natureKey = natureFromText(String(cells[cNature] ?? ''));
        const amount = parseAmount(cells[cAmount]);
        if (!date) { problems.push(`Row ${rowNo} has no date. Fix it in your file or delete the row.`); return; }
        if (!natureKey) { problems.push(`Row ${rowNo} has a nature this calculator does not know (${String(cells[cNature] ?? '')}).`); return; }
        if (!Number.isFinite(amount)) { problems.push(`Row ${rowNo} has no amount.`); return; }
        rows.push({
          row: rowNo,
          date,
          party: String(cells[cParty] ?? '').trim(),
          pan: cPan >= 0 ? String(cells[cPan] ?? '').trim() : '',
          nature: natureKey,
          amount,
          gst: cGst >= 0 ? parseAmount(cells[cGst]) || 0 : 0,
          payee: cPayee >= 0 ? payeeOf(String(cells[cPayee] ?? '')) : 'other',
        });
      });
      setBulk(rows);
      setBulkErrors(problems);
      setTab('bulk');
    } catch {
      setFileError('That file could not be read. Use the sample sheet, or an Excel or CSV file with a header row.');
    }
  }

  async function pdfWorking() {
    const { buildLetterPdf } = await import('../_kit/lib/pdf');
    const bytes = await buildLetterPdf({
      title: 'TDS working',
      subtitle: 'A helper, not legal or tax advice. Please verify the notes marked on this page.',
      footerBrand: brand,
      paragraphs: [result.why, result.gstNote || '', ...result.verifyNotes].filter(Boolean),
      tables: [{
        headers: ['Item', 'Amount'],
        rows: [
          ['Section', result.sectionText],
          ['Base', inr(result.base)],
          ['Rate', `${(result.rate * 100).toFixed(2)}%`],
          ['TDS', inr(result.tds)],
          ['Net payable', inr(result.net)],
          ['Deposit due', result.dueDate || '–'],
          ['Interest, calendar months', inr(result.depositInterest.calendar)],
          ['Interest, 30-day periods (comparison)', inr(result.depositInterest.thirty)],
        ],
      }],
    });
    downloadBytes('tds-working.pdf', bytes, 'application/pdf');
    gaEvent('file_downloaded', { tool: 'tds-calculator' });
  }

  function chartExcel() {
    const bytes = buildXlsx([{
      name: 'TDS rates',
      rows: [
        ['Payment', 'Old section', 'New serial', 'Code, individual/HUF', 'Code, others', 'Rate individual/HUF', 'Rate others', 'Threshold', 'Checked'],
        ...TDS_RULES.map((rule) => [rule.label, rule.oldSection, rule.newSerial, rule.codeIndividual, rule.codeOther, rule.rateIndividual, rule.rateOther, rule.threshold, rule.checked]),
      ],
    }]);
    downloadBytes('tds-rate-chart.xlsx', bytes, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    gaEvent('file_downloaded', { tool: 'tds-calculator' });
  }

  function bulkExcel() {
    if (!bulkRun) return;
    const bytes = buildXlsx([
      { name: 'Bills', rows: [['Date', 'Party', 'PAN', 'Nature', 'Amount', 'TDS', 'Section', 'Why'], ...bulkRun.lines.map((line) => [line.date, line.party, line.pan, line.nature, line.amount, line.result.tds, line.result.sectionText, line.result.why])] },
      { name: 'Parties', rows: [['Party', 'PAN', 'Bills', 'TDS'], ...bulkRun.parties.map((line) => [line.party, line.pan, line.bills, line.tds])] },
      { name: 'Challans', rows: [['Month', 'Code', 'Section', 'TDS', 'Due'], ...bulkRun.challans.map((line) => [line.month, line.code, line.section, line.tds, line.due])] },
      { name: 'Exceptions', rows: [['Row', 'Party', 'Note'], ...bulkRun.missed.map((line) => [line.row, line.party, line.why]), ...bulkRun.errors.map((line) => [line.row, '', line.message])] },
    ]);
    downloadBytes('tds-bulk.xlsx', bytes, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    gaEvent('file_downloaded', { tool: 'tds-calculator' });
  }

  const prompts = [
    { title: 'Explain the deduction to the vendor', body: `Explain to my vendor in simple words why I deducted ${inr(result.tds)} TDS from their bill of ${inr(parseAmount(bill) || 0)} under section ${result.sectionText}, and when they will see it in Form 26AS / AIS.` },
    { title: 'Ask a CA to check the working', body: `Check my TDS working for mistakes and say what a CA should confirm: ${result.why} Base ${inr(result.base)}, rate ${(result.rate * 100).toFixed(2)}%, TDS ${inr(result.tds)}, due ${result.dueDate || 'not set'}.` },
    { title: 'Ask for a PAN', body: `Write an email asking vendor ${party || '[VENDOR]'} for their PAN, explaining that without it we must deduct at a higher rate.` },
    { title: 'Month checklist', body: `Make a one-page TDS checklist for my accountant for the month of this bill: deductions, challan payment due on ${result.dueDate ? formatLong(result.dueDate) : 'the 7th'}, and the quarterly statement.` },
    { title: 'Missed TDS from the summary', body: `From this party-wise summary, list vendors where we may have missed TDS and the interest we may owe: ${bulkRun ? bulkRun.parties.map((line) => `${line.party} ${inr(line.tds)}`).join('; ') : result.why}` },
    { title: 'Old section to new section', body: 'Explain the change from section 194C to section 393(1) of the Income-tax Act 2025 to my team in 5 bullet points.' },
    { title: 'Certificate covering note', body: `Draft a note to the vendor attaching the TDS certificate (Form 131) for quarter ${result.quarterLabel || '[Q]'}.` },
  ];

  return (
    <div className="ba">
      <p className="ba-privacy">{PRIVACY}</p>
      <ToolByline />
      <div className="ba-actions">
        <button type="button" className="ba-sample" onClick={loadSample}>Load a sample bill</button>
        <button type="button" className="ba-ghost" onClick={loadBulkSample}>Load a sample vendor sheet</button>
        <button type="button" className="ba-ghost" onClick={() => { setBill(''); setPaidSoFar('0'); setGst(''); setParty(''); }}>Clear saved details</button>
      </div>
      <div className="ba-actions" role="tablist">
        <button type="button" className="ba-chip" aria-pressed={tab === 'one'} onClick={() => setTab('one')}>One payment</button>
        <button type="button" className="ba-chip" aria-pressed={tab === 'chart'} onClick={() => setTab('chart')}>Rate chart</button>
        <button type="button" className="ba-chip" aria-pressed={tab === 'bulk'} onClick={() => setTab('bulk')}>Bulk sheet</button>
      </div>

      {tab === 'one' && (
        <section className="ba-card">
          <h2>The payment</h2>
          <div className="ba-grid cols-2">
            <label>What are you paying for?
              <select value={nature} onChange={(event) => setNature(event.target.value as NatureKey)}>
                {TDS_RULES.map((rule) => <option key={rule.key} value={rule.key}>{rule.label}</option>)}
              </select>
            </label>
            <label>Payee
              <select value={payee} onChange={(event) => setPayee(event.target.value as Payee)}>
                <option value="individual_huf">Individual or HUF</option>
                <option value="other">Company, firm or other</option>
              </select>
            </label>
            <label>Vendor name<input value={party} onChange={(event) => setParty(event.target.value)} /></label>
            <label>PAN<input value={panText} onChange={(event) => { setPanText(event.target.value.toUpperCase()); setPanYes(true); }} placeholder="AAAAA9999A" /></label>
            <label className="ba-check"><input type="checkbox" checked={panYes} onChange={(event) => setPanYes(event.target.checked)} /> PAN is available</label>
            <label>This bill, before GST (₹)<input inputMode="decimal" value={bill} onChange={(event) => setBill(event.target.value)} /></label>
            <label>GST shown separately (₹)<input inputMode="decimal" value={gst} onChange={(event) => setGst(event.target.value)} /></label>
            <label>Already paid to this payee this year (₹)<input inputMode="decimal" value={paidSoFar} onChange={(event) => setPaidSoFar(event.target.value)} /></label>
            <label>Lower-certificate rate (%)<input inputMode="decimal" value={lower} onChange={(event) => setLower(event.target.value)} placeholder="Leave blank if none" /></label>
            <label>Date credited or paid<input type="date" value={credit} onChange={(event) => setCredit(event.target.value)} /></label>
            <label>Date deducted<input type="date" value={deducted} onChange={(event) => setDeducted(event.target.value)} /></label>
            <label>Date deposited<input type="date" value={deposited} onChange={(event) => setDeposited(event.target.value)} /></label>
          </div>
          <label className="ba-check"><input type="checkbox" checked={excludeGst} onChange={(event) => setExcludeGst(event.target.checked)} /> Deduct on the amount excluding GST</label>
          <p className="ba-warn">Please verify: excluding GST follows a 1961 Act circular. Carry-over to the Income-tax Act 2025 is not confirmed on this page.</p>
          <label className="ba-check"><input type="checkbox" checked={specified} onChange={(event) => setSpecified(event.target.checked)} /> Payer is a specified person (turnover test: above ₹1 crore business or ₹50 lakh profession)</label>
          {nature === 'goods' && <label className="ba-check"><input type="checkbox" checked={buyer} onChange={(event) => setBuyer(event.target.checked)} /> Buyer’s turnover last year was above ₹10 crore</label>}
          {panText && panYes && pan.status !== 'valid' && <p className="ba-warn" role="status">{pan.message}</p>}
        </section>
      )}

      {tab === 'one' && (
        <section className="ba-card" aria-live="polite">
          <p className="ba-kicker">{result.deduct ? 'Deduct' : 'No deduction on this bill'}</p>
          <p className="ba-hero">{inr(result.tds)}</p>
          <p>{result.why}{result.earlierNote ? ` This figure ${result.earlierNote}.` : ''}</p>
          <div className="ba-scroll">
            <table>
              <tbody>
                <tr><th>Section</th><td>{result.sectionText || '—'}</td></tr>
                <tr><th>Payment code</th><td>{result.code || '—'}</td></tr>
                <tr><th>Base</th><td className="ba-num">{inr(result.base)}</td></tr>
                <tr><th>Rate</th><td className="ba-num">{result.deduct ? `${(result.rate * 100).toFixed(2)}%` : '—'}</td></tr>
                <tr><th>Net payable to the vendor</th><td className="ba-num">{inr(result.net)}</td></tr>
                <tr><th>Deposit due</th><td>{result.dueDate ? formatLong(result.dueDate) : 'Enter the deduction date'}</td></tr>
                <tr><th>Statement</th><td>{result.statementForm}{result.statementDue ? `, due ${formatLong(result.statementDue)}` : ''}{result.quarterLabel ? ` · ${result.quarterLabel}` : ''}</td></tr>
                <tr><th>Certificate</th><td>{result.certificateForm}{result.certificateDue ? `, by ${formatLong(result.certificateDue)}` : ''}</td></tr>
              </tbody>
            </table>
          </div>
          {result.gstNote && <p className="ba-warn">{result.gstNote}</p>}
          {result.verifyNotes.map((note) => <p key={note} className="ba-warn">{note}</p>)}
          <h3>Interest if you are late</h3>
          <p className="ba-note">“Month or part of a month” can be counted in two ways. This page leads with calendar months (each month touched counts). The 30-day count is the comparison. Which count the department’s system uses is not confirmed here. Please verify.</p>
          <div className="ba-actions">
            <button type="button" className="ba-chip" aria-pressed={method === 'calendar'} onClick={() => setMethod('calendar')}>Calendar months</button>
            <button type="button" className="ba-chip" aria-pressed={method === 'thirty'} onClick={() => setMethod('thirty')}>30-day periods</button>
          </div>
          <p>Late deposit interest on this method: <strong>{inr(headline)}</strong>. Comparison: {inr(other)}.</p>
          <p className="ba-hint">
            Calendar months {result.depositInterest.monthsCalendar}, 30-day periods {result.depositInterest.monthsThirty}.
            {result.depositInterest.late ? '' : ' Deposit is on or before the due date, so deposit interest is nil.'}
          </p>
          {result.deductionInterest.late && <p>Late deduction interest: {inr(method === 'calendar' ? result.deductionInterest.calendar : result.deductionInterest.thirty)} ({result.deductionInterest.monthsCalendar} calendar months, {result.deductionInterest.monthsThirty} thirty-day periods).</p>}
          <div className="ba-grid cols-2">
            <label>Statement due<input type="date" value={statementDue} onChange={(event) => setStatementDue(event.target.value)} /></label>
            <label>Statement filed<input type="date" value={statementFiled} onChange={(event) => setStatementFiled(event.target.value)} /></label>
          </div>
          {fee && <p>Late statement fee: {fee.days} days × ₹200 = {inr(fee.raw)}, capped at the TDS, so {inr(fee.fee)}.</p>}
          <p className="ba-note">This is a helper, not legal or tax advice. Government deductors are out of scope.</p>
          <div className="ba-actions">
            <button type="button" className="ba-btn" onClick={() => { void pdfWorking(); }}>Download the working (PDF)</button>
            <button type="button" className="ba-ghost" onClick={() => window.print()}>Print</button>
          </div>
          <label className="ba-check"><input type="checkbox" checked={brand} onChange={(event) => setBrand(event.target.checked)} /> Add a “Made with Bizgenix AI” footer on the PDF</label>
          <ResultEnquiry line="Want TDS worked out from your books every month, with challans and returns tracked?" prefill="I used the TDS calculator. We pay about __ vendors a month and want help with: " />
        </section>
      )}

      {tab === 'chart' && (
        <section className="ba-card">
          <h2>Rate chart, FY 2026-27</h2>
          <label>Search<input value={chartQ} onChange={(event) => setChartQ(event.target.value)} placeholder="194C, rent, 393" /></label>
          <div className="ba-scroll">
            <table>
              <thead><tr><th>Payment</th><th>Old</th><th>New</th><th>Code</th><th>Rate</th><th>Threshold</th></tr></thead>
              <tbody>
                {chart.map((rule) => (
                  <tr key={rule.key}>
                    <td>{rule.label}<br /><span className="ba-hint">{rule.notes}</span></td>
                    <td>{rule.oldSection}</td>
                    <td>{rule.newSerial}</td>
                    <td>{rule.codeIndividual === rule.codeOther ? rule.codeIndividual : `${rule.codeIndividual} / ${rule.codeOther}`}</td>
                    <td>{rule.rateIndividual === rule.rateOther ? `${rule.rateIndividual * 100}%` : `${rule.rateIndividual * 100}% / ${rule.rateOther * 100}%`}</td>
                    <td>{rule.threshold ? inr(rule.threshold) : 'None'}{rule.thresholdKind === 'goods_excess' ? ' excess' : ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button type="button" className="ba-btn" onClick={chartExcel}>Download the chart (Excel)</button>
        </section>
      )}

      {tab === 'bulk' && (
        <section className="ba-card">
          <h2>Vendor sheet</h2>
          <p className="ba-note">Columns: date, party, PAN, nature, amount, GST amount, payee type. The file is read in this tab.</p>
          <input type="file" accept=".csv,.xlsx,text/csv" aria-label="Vendor payment sheet" onChange={(event) => { const file = event.target.files?.[0]; if (file) void onFile(file); }} />
          {fileError && <p className="ba-warn" role="alert">{fileError}</p>}
          {bulkErrors.map((line) => <p key={line} className="ba-warn" role="alert">{line}</p>)}
          {bulkRun && (
            <>
              <p className="ba-hero">{inr(bulkRun.lines.reduce((sum, line) => sum + line.result.tds, 0))}</p>
              <p>TDS across {bulkRun.lines.length} bills. Missing or invalid PANs use the higher rate.</p>
              <div className="ba-scroll">
                <table>
                  <thead><tr><th>Month</th><th>Code</th><th>TDS</th><th>Deposit due</th></tr></thead>
                  <tbody>{bulkRun.challans.map((line) => <tr key={`${line.month}${line.code}${line.nature}`}><td>{line.month}</td><td>{line.code}</td><td className="ba-num">{inr(line.tds)}</td><td>{formatLong(line.due)}</td></tr>)}</tbody>
                </table>
              </div>
              <button type="button" className="ba-btn" onClick={bulkExcel}>Download Excel</button>
              <button type="button" className="ba-ghost" onClick={() => downloadText('tds-sample.csv', 'date,party,PAN,nature,amount,gst,payee\n' + sampleBulkRows().map((row) => [row.date, row.party, row.pan, row.nature, row.amount, row.gst, row.payee].join(',')).join('\n'), 'text/csv')}>Download a sample sheet</button>
              <ResultEnquiry line="Want TDS worked out from your books every month, with challans and returns tracked?" prefill="I used the TDS calculator. We pay about __ vendors a month and want help with: " />
            </>
          )}
        </section>
      )}

      <PromptPack prompts={prompts} names={[party]} />
      <RulesChecked checked={CHECKED} sources={[
        { label: 'Income-tax department, TDS from 1 April 2026', href: 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/tds-compliance' },
        { label: 'Higher rate where PAN is missing, section 397', href: 'https://www.incometaxindia.gov.in/documents/d/guest/faqs-on-higher-rate-of-tds-under-section-397' },
        { label: 'Interest on late deduction and late deposit', href: 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/tax-payments-faq' },
      ]} />
    </div>
  );
}
