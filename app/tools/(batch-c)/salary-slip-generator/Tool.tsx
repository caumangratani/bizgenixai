'use client';

import { useEffect, useMemo, useState } from 'react';
import { gaEvent } from '../../../Analytics';
import { BatchFrame, StickyBar } from '../../_kit/components/BatchFrame';
import { PromptPack } from '../../_kit/components/PromptPack';
import { ResultEnquiry } from '../../_kit/components/ResultEnquiry';
import { RulesChecked } from '../../_kit/components/RulesChecked';
import { PRIVACY } from '../../_kit/components/ToolByline';
import { downloadBytes } from '../../_kit/lib/download';
import { parseAmount } from '../../_kit/lib/format';
import type { PdfSpec } from '../../_kit/lib/pdf';
import { computeSlip, payslipFileName, suggestCtc, summarise, type Gender, type PayComponent, type PayInput, type PfMode, type Slip } from '../../_kit/lib/payroll/calc';
import { PAYROLL_SOURCES, PT_STATES, RULES_CHECKED, type PtState } from '../../_kit/lib/payroll/rules';
import { SAMPLE_TEAM, type SampleEmployee } from '../../_kit/lib/payroll/sample';

const STORE = 'bgx-salary-slip-employer';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function inr(n: number) {
  const sign = n < 0 ? '-' : '';
  return `${sign}₹${Math.abs(n).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
}
function num(value: string) {
  const parsed = parseAmount(value);
  return Number.isFinite(parsed) ? parsed : 0;
}
function parts(basic: number, da: number, hra: number, conveyance: number, special: number, other: number, overtime: number, bonus: number): PayComponent[] {
  return [
    { name: 'Basic', amount: basic, kind: 'wage', prorate: true },
    { name: 'DA', amount: da, kind: 'wage', prorate: true },
    { name: 'HRA', amount: hra, kind: 'excluded', prorate: true },
    { name: 'Conveyance', amount: conveyance, kind: 'excluded', prorate: true },
    { name: 'Special allowance', amount: special, kind: 'excluded', prorate: true },
    { name: 'Other allowance', amount: other, kind: 'excluded', prorate: true },
    { name: 'Overtime', amount: overtime, kind: 'excluded', prorate: false },
    { name: 'Bonus', amount: bonus, kind: 'excluded', prorate: false },
  ];
}

type One = {
  employer: string; name: string; empId: string; role: string; state: PtState; gender: Gender;
  year: number; month: number; days: string; paid: string;
  basic: string; da: string; hra: string; conveyance: string; special: string; other: string; overtime: string; bonus: string;
  tds: string; otherDed: string; pfMode: PfMode; pf: boolean; eps: boolean; esic: boolean; disability: boolean;
  ptAmount: string; sample: boolean; metro: boolean; annual: string;
};

const blank: One = {
  employer: '', name: '', empId: '', role: '', state: 'GJ', gender: 'man', year: 2026, month: 11,
  days: '30', paid: '30', basic: '', da: '', hra: '', conveyance: '', special: '', other: '', overtime: '', bonus: '',
  tds: '', otherDed: '', pfMode: 'ceiling', pf: true, eps: true, esic: false, disability: false, ptAmount: '',
  sample: false, metro: false, annual: '',
};

function inputFor(form: One, components: PayComponent[]): PayInput {
  return {
    year: form.year, month: form.month, daysInMonth: num(form.days) || 30, daysPaid: num(form.paid) || 0,
    components, pfApplies: form.pf, pfMode: form.pfMode, epsMember: form.eps, esicApplies: form.esic,
    disability: form.disability, ptState: form.state, gender: form.gender, ptOverride: num(form.ptAmount),
    tds: num(form.tds), otherDeductions: num(form.otherDed),
  };
}

function specFor(form: One, slip: Slip, monthLabel: string): PdfSpec {
  return {
    title: form.employer || 'Payslip',
    subtitle: `Payslip for ${monthLabel}`,
    meta: [`Employee: ${form.name || '—'}`, `ID: ${form.empId || '—'}`, `Role: ${form.role || '—'}`, `Days paid: ${slip.daysPaid} of ${slip.daysInMonth}`],
    tables: [{
      title: 'Earnings and deductions',
      headers: ['Earnings', 'Amount', 'Deductions', 'Amount'],
      rows: [
        ['Gross', inr(slip.gross), 'Employee PF', inr(slip.eePf)],
        ['', '', 'Employee ESIC', inr(slip.eeEsic)],
        ['', '', 'Professional tax', inr(slip.pt)],
        ['', '', 'TDS', inr(slip.tds)],
        ['', '', 'Other', inr(slip.otherDeductions)],
        ['', '', 'Total deductions', inr(slip.totalDeductions)],
        ['Net pay', inr(slip.net), 'In words', slip.words],
      ],
    }],
    paragraphs: [`Employer PF ${inr(slip.erEpf)}, EPS ${inr(slip.eps)}, EDLI ${inr(slip.edli)}, admin ${inr(slip.admin)}, employer ESIC ${inr(slip.erEsic)}.`, 'This is a computer-generated payslip.'],
    footerNote: 'This is a computer-generated payslip.',
  };
}

export default function Tool() {
  const [mode, setMode] = useState<'one' | 'ctc' | 'bulk'>('one');
  const [form, setForm] = useState<One>(blank);
  const [busy, setBusy] = useState('');
  const set = (patch: Partial<One>) => setForm((current) => ({ ...current, ...patch, sample: patch.sample ?? false }));

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORE);
      if (saved) setForm((current) => ({ ...current, employer: saved }));
    } catch { /* private mode */ }
  }, []);
  useEffect(() => {
    try {
      if (form.employer) localStorage.setItem(STORE, form.employer);
    } catch { /* private mode */ }
  }, [form.employer]);

  const monthLabel = `${MONTHS[form.month - 1]} ${form.year}`;
  const split = useMemo(() => mode === 'ctc' && num(form.annual) > 0
    ? suggestCtc(num(form.annual), { metro: form.metro, year: form.year, month: form.month, ptState: form.state, gender: form.gender, epsMember: form.eps, disability: form.disability })
    : null, [mode, form.annual, form.metro, form.year, form.month, form.state, form.gender, form.eps, form.disability]);

  const slip = useMemo(() => {
    const components = split
      ? parts(split.basic, 0, split.hra, 0, split.special, 0, 0, 0)
      : parts(num(form.basic), num(form.da), num(form.hra), num(form.conveyance), num(form.special), num(form.other), num(form.overtime), num(form.bonus));
    const wage = components.filter((row) => row.kind === 'wage').reduce((sum, row) => sum + row.amount, 0);
    if (wage <= 0) return null;
    return computeSlip(inputFor(form, components));
  }, [form, split]);

  const prompts = slip && !slip.error ? [
    { title: 'Explain this payslip', body: `Explain this payslip to ${form.name || '[EMPLOYEE]'} in simple words, line by line: gross ${inr(slip.gross)}, PF ${inr(slip.eePf)}, ESIC ${inr(slip.eeEsic)}, professional tax ${inr(slip.pt)}, net ${inr(slip.net)} (${slip.words}) for ${monthLabel}.` },
    { title: 'What changed in take-home', body: `Explain why net pay is ${inr(slip.net)} on a gross of ${inr(slip.gross)} in ${form.state}. Say what to confirm with a CA. Do not invent tax slabs.` },
    { title: 'A salary structure for this CTC', body: `Suggest a salary structure for a CTC of ₹${form.annual || '[CTC]'} a year in ${form.state} that keeps basic at half of pay under the Labour Codes, and show the in-hand amount. Tell me what to confirm with a CA.` },
    { title: 'WhatsApp note to staff', body: `Write a short WhatsApp note to staff: payslips for ${monthLabel} are ready, salary will be credited on the pay date, and whom to ask.` },
    { title: 'The ₹25,000 PF ceiling', body: 'Explain to my team what changed when the EPF wage ceiling went from ₹15,000 to ₹25,000 on 17 September 2026, and how it changes take-home and the PF balance.' },
    { title: 'Payroll checklist', body: `Draft a payroll checklist for the 1st to the 15th: attendance cut-off, salary by the 7th, PF and ESIC by the 15th, professional tax in ${form.state}.` },
  ] : [];

  async function downloadOne() {
    if (!slip || slip.error) return;
    setBusy('Preparing the PDF…');
    const { buildLetterPdf } = await import('../../_kit/lib/pdf');
    const bytes = await buildLetterPdf(specFor(form, slip, monthLabel));
    downloadBytes(payslipFileName(form.empId || 'slip', form.name || 'employee', form.year, form.month), bytes, 'application/pdf');
    gaEvent('file_downloaded', { tool: 'salary-slip-generator' });
    setBusy('');
  }

  function loadSample() {
    setMode('one');
    setForm({
      ...blank, sample: true, employer: form.employer || 'Northwind Traders (sample)',
      name: 'Asha Patel', empId: 'E01', role: 'Accountant', basic: '20000', hra: '8000', special: '7000', state: 'GJ',
    });
    gaEvent('tool_used', { tool: 'salary-slip-generator' });
  }

  function clearSaved() {
    try { localStorage.removeItem(STORE); } catch { /* private mode */ }
    setForm(blank);
  }

  function employeeSlip(row: SampleEmployee): Slip {
    return computeSlip({
      year: form.year, month: form.month, daysInMonth: row.days, daysPaid: row.paid,
      components: parts(row.basic, 0, row.hra, row.conveyance, row.special, 0, 0, 0),
      pfApplies: true, pfMode: row.pfMode, epsMember: row.eps, esicApplies: row.esic, disability: false,
      ptState: row.state, gender: row.gender,
    });
  }

  async function downloadBulk(rows: SampleEmployee[]) {
    setBusy(`Preparing ${rows.length} payslips…`);
    const { buildLetterPdf } = await import('../../_kit/lib/pdf');
    const { zipStore, buildXlsx } = await import('../../_kit/lib/gstreco/xlsx');
    const slips = rows.map((row) => ({ row, slip: employeeSlip(row) }));
    const files = [];
    for (const item of slips) {
      const bytes = await buildLetterPdf(specFor({ ...form, name: item.row.name, empId: item.row.id, state: item.row.state, gender: item.row.gender }, item.slip, monthLabel));
      files.push({ name: payslipFileName(item.row.id, item.row.name, form.year, form.month), data: bytes });
    }
    downloadBytes(`payslips-${form.year}-${form.month}.zip`, zipStore(files), 'application/zip');
    const totals = summarise(slips.map((item) => item.slip));
    const sheet = buildXlsx([
      { name: 'Payroll', rows: [['ID', 'Name', 'State', 'Gross', 'PF', 'ESIC', 'PT', 'Net'], ...slips.map((item) => [item.row.id, item.row.name, item.row.state, item.slip.gross, item.slip.eePf, item.slip.eeEsic, item.slip.pt, item.slip.net]), ['', 'Total', '', totals.gross, totals.eePf, totals.eeEsic, totals.pt, totals.net]] },
      { name: 'PF summary', rows: [['ID', 'Name', 'EPF wages', 'EE share', 'EPS', 'ER EPF', 'EDLI', 'Admin'], ...slips.map((item) => [item.row.id, item.row.name, item.slip.pfBase, item.slip.eePf, item.slip.eps, item.slip.erEpf, item.slip.edli, item.slip.admin]), ['', 'Establishment admin minimum top-up', '', '', '', '', '', totals.adminTopUp]] },
      { name: 'ESIC summary', rows: [['ID', 'Name', 'Gross', 'Employee', 'Employer'], ...slips.filter((item) => item.row.esic).map((item) => [item.row.id, item.row.name, item.slip.gross, item.slip.eeEsic, item.slip.erEsic])] },
      { name: 'PT summary', rows: [['State', 'Name', 'Gross', 'PT'], ...slips.map((item) => [item.row.state, item.row.name, item.slip.gross, item.slip.pt])] },
      { name: 'Bank list', rows: [['Name', 'Amount'], ...slips.map((item) => [item.row.name, item.slip.net])] },
    ]);
    downloadBytes(`payroll-register-${form.year}-${form.month}.xlsx`, sheet, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    gaEvent('file_downloaded', { tool: 'salary-slip-generator' });
    setBusy('');
  }

  const manualPt = form.state === 'TN' || form.state === 'MP' || form.state === 'OTHER';

  return (
    <BatchFrame>
      <p className="ba-privacy">{PRIVACY}</p>
      <p className="ba-note">How a salary slip is laid out: <a href="/guides/salary-slip-format">salary slip format</a>. PF after the new ceiling: <a href="/guides/pf-calculation-after-25000-wage-ceiling">PF calculation</a>.</p>
      <div className="ba-actions">
        <button type="button" className="ba-ghost" onClick={loadSample}>Load a sample payslip</button>
        <button type="button" className="ba-ghost" onClick={clearSaved}>Clear saved details</button>
      </div>
      <div className="ba-actions" role="tablist" aria-label="Entry mode">
        <button type="button" className="ba-chip" aria-pressed={mode === 'one'} onClick={() => setMode('one')}>One employee</button>
        <button type="button" className="ba-chip" aria-pressed={mode === 'ctc'} onClick={() => setMode('ctc')}>CTC to in-hand</button>
        <button type="button" className="ba-chip" aria-pressed={mode === 'bulk'} onClick={() => setMode('bulk')}>Whole team</button>
      </div>

      {mode !== 'bulk' && (
        <div className="ba-split">
          <section className="ba-card">
            <h2>{mode === 'ctc' ? 'Annual CTC' : 'This month’s pay'}</h2>
            <div className="ba-grid cols-2">
              <label>Employer name<input value={form.employer} onChange={(event) => set({ employer: event.target.value })} /></label>
              <label>Employee name<input value={form.name} onChange={(event) => set({ name: event.target.value })} /></label>
              <label>Employee ID<input value={form.empId} onChange={(event) => set({ empId: event.target.value })} /></label>
              <label>State
                <select value={form.state} onChange={(event) => set({ state: event.target.value as PtState })}>
                  {PT_STATES.map((state) => <option key={state.id} value={state.id}>{state.label}</option>)}
                </select>
              </label>
              <label>Month
                <select value={form.month} onChange={(event) => set({ month: Number(event.target.value) })}>
                  {MONTHS.map((label, index) => <option key={label} value={index + 1}>{label}</option>)}
                </select>
              </label>
              <label>Year<input inputMode="numeric" value={form.year} onChange={(event) => set({ year: Number(event.target.value) || form.year })} /></label>
              {mode === 'ctc' ? (
                <label>Annual CTC (₹)<input inputMode="decimal" value={form.annual} onChange={(event) => set({ annual: event.target.value })} /></label>
              ) : (
                <label>Basic (₹)<input inputMode="decimal" value={form.basic} onChange={(event) => set({ basic: event.target.value })} /></label>
              )}
              <label>Gender
                <select value={form.gender} onChange={(event) => set({ gender: event.target.value as Gender })}>
                  <option value="man">Man</option>
                  <option value="woman">Woman</option>
                </select>
              </label>
              {mode === 'one' && <>
                <label>DA (₹)<input inputMode="decimal" value={form.da} onChange={(event) => set({ da: event.target.value })} /></label>
                <label>HRA (₹)<input inputMode="decimal" value={form.hra} onChange={(event) => set({ hra: event.target.value })} /></label>
                <label>Special allowance (₹)<input inputMode="decimal" value={form.special} onChange={(event) => set({ special: event.target.value })} /></label>
                <label>Conveyance (₹)<input inputMode="decimal" value={form.conveyance} onChange={(event) => set({ conveyance: event.target.value })} /></label>
                <label>Days in the month<input inputMode="numeric" value={form.days} onChange={(event) => set({ days: event.target.value })} /></label>
                <label>Days paid<input inputMode="numeric" value={form.paid} onChange={(event) => set({ paid: event.target.value })} /></label>
                <label>TDS (₹)<input inputMode="decimal" value={form.tds} onChange={(event) => set({ tds: event.target.value })} /></label>
                <label>Other deductions (₹)<input inputMode="decimal" value={form.otherDed} onChange={(event) => set({ otherDed: event.target.value })} /></label>
              </>}
              {manualPt && <label>Professional tax this month (₹)<input inputMode="decimal" value={form.ptAmount} onChange={(event) => set({ ptAmount: event.target.value })} /></label>}
            </div>
            <div className="ba-grid">
              <label className="ba-check"><input type="checkbox" checked={form.pf} onChange={(event) => set({ pf: event.target.checked })} /> PF applies</label>
              <label className="ba-check"><input type="checkbox" checked={form.eps} onChange={(event) => set({ eps: event.target.checked })} /> EPS member</label>
              <label className="ba-check"><input type="checkbox" checked={form.esic} onChange={(event) => set({ esic: event.target.checked })} /> Covered for ESIC this period</label>
              <label className="ba-check"><input type="checkbox" checked={form.metro} onChange={(event) => set({ metro: event.target.checked })} /> Metro HRA at 50% of basic</label>
              <label>PF base
                <select value={form.pfMode} onChange={(event) => set({ pfMode: event.target.value as PfMode })}>
                  <option value="ceiling">Up to the wage ceiling</option>
                  <option value="actual">On full wages, no ceiling</option>
                </select>
              </label>
            </div>
            <p className="ba-hint">Special allowance and other allowance are treated as excluded for the 50% wage test, which is a choice, not a confirmed reading of the Code. HRA, conveyance, overtime and bonus are excluded. Overtime and bonus are not prorated.</p>
          </section>
          <Result slip={slip} splitNote={split?.note} monthLabel={monthLabel} sample={form.sample} busy={busy} onPdf={downloadOne} />
        </div>
      )}

      {mode === 'bulk' && (
        <section className="ba-card">
          <h2>Every payslip from one list</h2>
          <p>Twelve made-up employees, across Gujarat, Maharashtra, Karnataka and West Bengal. Two are marked for ESIC, one is not in EPS, one has leave without pay, and one is a woman in Maharashtra under ₹25,000.</p>
          <div className="ba-actions">
            <button type="button" className="ba-btn" onClick={() => { void downloadBulk(SAMPLE_TEAM); }}>Make all 12 payslips</button>
          </div>
          <p className="ba-hint">{busy}</p>
          <div className="ba-scroll">
            <table>
              <thead><tr><th>ID</th><th>Name</th><th>State</th><th className="ba-num">Basic</th><th>Notes</th></tr></thead>
              <tbody>
                {SAMPLE_TEAM.map((row) => <tr key={row.id}><td>{row.id}</td><td>{row.name}</td><td>{row.state}</td><td className="ba-num">{inr(row.basic)}</td><td>{!row.eps ? 'No EPS' : row.esic ? 'ESIC' : row.paid < row.days ? 'Leave without pay' : ''}</td></tr>)}
              </tbody>
            </table>
          </div>
          <ResultEnquiry line="Run payroll every month without the Excel: attendance to payslips to PF, ESIC and PT." prefill={`I used the salary slip generator for ${SAMPLE_TEAM.length} employees. I want help with: `} />
        </section>
      )}

      {mode !== 'bulk' && slip && !slip.error && <PromptPack prompts={prompts} names={[form.name, form.employer]} />}
      {mode !== 'bulk' && slip && !slip.error && (
        <ResultEnquiry line="Want payslips, PF, ESIC and professional tax done from attendance each month?" prefill="I used the salary slip generator for 1 employee. I want help with: " />
      )}
      <RulesChecked checked={RULES_CHECKED} sources={PAYROLL_SOURCES} />
      <p className="ba-note">EPFO’s contribution-rate PDF returned 403 during this build, and the ESIC contribution page did not load. The 12%, 0.5% and 0.5% rates, and the ESIC 0.75% and 3.25% rates, are cited from those pages as checked on 8 December 2026. The next-rupee ESIC rounding was not on the page we could open. September 2026 uses ₹25,000 for the whole month. Tamil Nadu and Madhya Pradesh ask you to type the professional tax, because Tamil Nadu is half-yearly and the Madhya Pradesh slab was not verified.</p>
    </BatchFrame>
  );
}

function Result({ slip, splitNote, monthLabel, sample, busy, onPdf }: { slip: Slip | null; splitNote?: string; monthLabel: string; sample: boolean; busy: string; onPdf: () => void }) {
  if (!slip) {
    return <section className="ba-card ba-result"><h2>Payslip</h2><p>Enter basic or DA. The payslip, PF, ESIC and professional tax appear here.</p></section>;
  }
  if (slip.error) {
    return <section className="ba-card ba-result" role="alert"><h2>Payslip</h2><p className="ba-warn">{slip.error}</p></section>;
  }
  return (
    <section className="ba-card ba-result">
      <p className="ba-kicker">{monthLabel}{sample ? ' · sample' : ''}</p>
      <h2>Net pay</h2>
      <p className="ba-hero">{inr(slip.net)}</p>
      <p>{slip.words}</p>
      {sample && <p className="ba-note">Showing sample data. These names and numbers are made up.</p>}
      {splitNote && <p className="ba-note">{splitNote}</p>}
      <p className="ba-note">This is a helper, not legal, tax or payroll advice. Check the figures before you pay or file.</p>
      {slip.warnings.map((warning) => <p key={warning} className="ba-warn">{warning}</p>)}
      <div className="ba-scroll">
        <table>
          <tbody>
            <tr><th>Gross</th><td className="ba-num">{inr(slip.gross)}</td></tr>
            <tr><th>Employee PF</th><td className="ba-num">{inr(slip.eePf)}</td></tr>
            <tr><th>Employee ESIC</th><td className="ba-num">{inr(slip.eeEsic)}</td></tr>
            <tr><th>Professional tax</th><td className="ba-num">{inr(slip.pt)}</td></tr>
            <tr><th>Employer PF + EPS</th><td className="ba-num">{inr(slip.erEpf + slip.eps)}</td></tr>
            <tr><th>EDLI and admin</th><td className="ba-num">{inr(slip.edli + slip.admin)}</td></tr>
            <tr><th>Employer cost</th><td className="ba-num">{inr(slip.employerCost)}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="ba-hint">PF ceiling this month ₹{slip.ceiling.toLocaleString('en-IN')}. Wages for PF ₹{slip.pfWage.toLocaleString('en-IN')}{slip.addBack ? `, including ₹${slip.addBack.toLocaleString('en-IN')} added back` : ''}.</p>
      <div className="ba-actions">
        <button type="button" className="ba-btn" onClick={onPdf}>Download payslip PDF</button>
      </div>
      {busy && <p className="ba-hint">{busy}</p>}
      <StickyBar label="Net pay" value={inr(slip.net)}>
        <button type="button" className="ba-btn" onClick={onPdf}>PDF</button>
      </StickyBar>
    </section>
  );
}
