'use client';

import { useMemo, useState } from 'react';
import { BatchFrame, StickyBar } from '../../_kit/components/BatchFrame';
import { PromptPack } from '../../_kit/components/PromptPack';
import { ResultEnquiry } from '../../_kit/components/ResultEnquiry';
import { RulesChecked } from '../../_kit/components/RulesChecked';
import { PRIVACY } from '../../_kit/components/ToolByline';
import { parseAmount } from '../../_kit/lib/format';
import { computeSlip, summarise, type PfMode } from '../../_kit/lib/payroll/calc';
import { PAYROLL_SOURCES, RULES_CHECKED, pfCeiling } from '../../_kit/lib/payroll/rules';

function inr(n: number) {
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}
const n = (value: string) => { const parsed = parseAmount(value); return Number.isFinite(parsed) ? parsed : 0; };

export default function Tool() {
  const [basic, setBasic] = useState('20000');
  const [da, setDa] = useState('0');
  const [excluded, setExcluded] = useState('8000');
  const [month, setMonth] = useState(11);
  const [year, setYear] = useState(2026);
  const [mode, setMode] = useState<PfMode>('ceiling');
  const [eps, setEps] = useState(true);
  const [esic, setEsic] = useState(false);
  const [disability, setDisability] = useState(false);
  const [days, setDays] = useState('30');
  const [paid, setPaid] = useState('30');

  const slip = useMemo(() => computeSlip({
    year, month, daysInMonth: n(days) || 30, daysPaid: n(paid) || 30,
    components: [
      { name: 'Basic', amount: n(basic), kind: 'wage', prorate: true },
      { name: 'DA', amount: n(da), kind: 'wage', prorate: true },
      { name: 'Allowances excluded from wages', amount: n(excluded), kind: 'excluded', prorate: true },
    ],
    pfApplies: true, pfMode: mode, epsMember: eps, esicApplies: esic, disability,
    ptState: 'NONE', gender: 'man',
  }), [basic, da, excluded, month, year, mode, eps, esic, disability, days, paid]);

  const ready = !slip.error && (n(basic) > 0 || n(da) > 0);
  const totals = ready ? summarise([slip]) : null;
  const ceiling = pfCeiling(year, month);

  return (
    <BatchFrame>
      <p className="ba-privacy">{PRIVACY}</p>
      <p className="ba-note">The wage ceiling and a worked example: <a href="/guides/pf-calculation-after-25000-wage-ceiling">PF calculation after ₹25,000</a>. ESIC rates and the 15th: <a href="/guides/esi-contribution-rates-and-due-dates">ESI contribution</a>.</p>
      <div className="ba-split">
        <section className="ba-card">
          <h2>Wages this month</h2>
          <div className="ba-grid cols-2">
            <label>Basic (₹)<input inputMode="decimal" value={basic} onChange={(event) => setBasic(event.target.value)} /></label>
            <label>DA (₹)<input inputMode="decimal" value={da} onChange={(event) => setDa(event.target.value)} /></label>
            <label>HRA and other excluded pay (₹)<input inputMode="decimal" value={excluded} onChange={(event) => setExcluded(event.target.value)} /></label>
            <label>Month<input inputMode="numeric" value={month} onChange={(event) => setMonth(Number(event.target.value) || 1)} /></label>
            <label>Year<input inputMode="numeric" value={year} onChange={(event) => setYear(Number(event.target.value) || year)} /></label>
            <label>Days in the month<input inputMode="numeric" value={days} onChange={(event) => setDays(event.target.value)} /></label>
            <label>Days paid<input inputMode="numeric" value={paid} onChange={(event) => setPaid(event.target.value)} /></label>
            <label>PF base
              <select value={mode} onChange={(event) => setMode(event.target.value as PfMode)}>
                <option value="ceiling">Up to the ceiling (₹{ceiling.ceiling.toLocaleString('en-IN')})</option>
                <option value="actual">On full wages</option>
              </select>
            </label>
          </div>
          <label className="ba-check"><input type="checkbox" checked={eps} onChange={(event) => setEps(event.target.checked)} /> EPS member</label>
          <label className="ba-check"><input type="checkbox" checked={esic} onChange={(event) => setEsic(event.target.checked)} /> Covered for ESIC</label>
          <label className="ba-check"><input type="checkbox" checked={disability} onChange={(event) => setDisability(event.target.checked)} /> Disability (ESIC wage ceiling ₹25,000)</label>
          <p className="ba-hint">Professional tax is not in this calculator. The <a href="/tools/salary-slip-generator">salary slip generator</a> adds it.</p>
        </section>
        <section className="ba-card ba-result">
          <p className="ba-kicker">Employer cost on top of gross</p>
          <h2>Employer PF, EPS, EDLI, admin and ESIC</h2>
          {slip.error || !ready ? <p>Enter basic or DA.</p> : <>
            <p className="ba-hero">{inr(slip.erEpf + slip.eps + slip.edli + slip.admin + slip.erEsic + (totals?.adminTopUp || 0))}</p>
            <p className="ba-note">This is a helper, not a PF or ESIC filing. Match it to the challan.</p>
            {slip.warnings.map((warning) => <p key={warning} className="ba-warn">{warning}</p>)}
            {ceiling.septemberNote && <p className="ba-warn">September 2026 is worked at ₹25,000 for the whole month. The split around 17 September is not confirmed.</p>}
            <div className="ba-scroll"><table><tbody>
              <tr><th>Gross</th><td className="ba-num">{inr(slip.gross)}</td></tr>
              <tr><th>PF wage after the 50% test</th><td className="ba-num">{inr(slip.pfWage)}</td></tr>
              <tr><th>Employee PF 12%</th><td className="ba-num">{inr(slip.eePf)}</td></tr>
              <tr><th>EPS 8.33%</th><td className="ba-num">{inr(slip.eps)}</td></tr>
              <tr><th>Employer EPF</th><td className="ba-num">{inr(slip.erEpf)}</td></tr>
              <tr><th>EDLI 0.5%</th><td className="ba-num">{inr(slip.edli)}</td></tr>
              <tr><th>Admin 0.5%</th><td className="ba-num">{inr(slip.admin)}</td></tr>
              <tr><th>Employee ESIC</th><td className="ba-num">{inr(slip.eeEsic)}</td></tr>
              <tr><th>Employer ESIC</th><td className="ba-num">{inr(slip.erEsic)}</td></tr>
              {totals && totals.adminTopUp > 0 && <tr><th>Admin top-up to ₹500</th><td className="ba-num">{inr(totals.adminTopUp)}</td></tr>}
            </tbody></table></div>
            <StickyBar label="Employer statutory" value={inr(slip.erEpf + slip.eps + slip.edli + slip.admin + slip.erEsic + (totals?.adminTopUp || 0))} />
          </>}
        </section>
      </div>
      {ready && <PromptPack prompts={[
        { title: 'Explain the challan to a new HR hire', body: `Explain this PF and ESI working in plain words: gross ${inr(slip.gross)}, employee PF ${inr(slip.eePf)}, EPS ${inr(slip.eps)}, employer EPF ${inr(slip.erEpf)}, EDLI ${inr(slip.edli)}, admin ${inr(slip.admin)}, employee ESIC ${inr(slip.eeEsic)}, employer ESIC ${inr(slip.erEsic)}. Say what to confirm on the EPFO and ESIC portals.` },
        { title: 'Monthly checklist', body: 'Write a monthly PF and ESI checklist: wages cut-off, ECR, payment by the 15th, ESIC by the 15th, and what to do if someone joins or leaves mid-month.' },
        { title: 'Why take-home changed', body: `An employee asks why PF is ${inr(slip.eePf)} this month. Explain the ceiling of ₹${ceiling.ceiling.toLocaleString('en-IN')} and the 12% share, without promising a balance on the passbook.` },
        { title: 'What the employer pays', body: `Turn these employer shares into a one-paragraph note for the owner: EPF ${inr(slip.erEpf)}, EPS ${inr(slip.eps)}, EDLI ${inr(slip.edli)}, admin ${inr(slip.admin)}, ESIC ${inr(slip.erEsic)}.` },
        { title: 'New joiner questions', body: 'List the five questions to ask a new joiner before the first payroll: UAN, EPS membership, ESIC IP number, date of joining, and whether PF is on the ceiling or on full wages.' },
      ]} />}
      {ready && <ResultEnquiry line="Want PF, ESIC and payslips prepared from the attendance sheet each month?" prefill="I used the PF and ESI calculator. I want help with: " />}
      <RulesChecked checked={RULES_CHECKED} sources={PAYROLL_SOURCES} />
    </BatchFrame>
  );
}
