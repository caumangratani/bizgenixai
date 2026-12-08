'use client';

import { useMemo, useState } from 'react';
import { BatchFrame, StickyBar } from '../../_kit/components/BatchFrame';
import { PromptPack } from '../../_kit/components/PromptPack';
import { ResultEnquiry } from '../../_kit/components/ResultEnquiry';
import { RulesChecked } from '../../_kit/components/RulesChecked';
import { PRIVACY } from '../../_kit/components/ToolByline';
import { parseAmount } from '../../_kit/lib/format';
import { CBIC_NOTIFICATIONS, GST_LATE_CHECKED, GST_LATE_SOURCES, lateFeeResult, type ReturnKind } from '../../_kit/lib/gstlate/calc';

function inr(n: number) {
  return `₹${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function Tool() {
  const [kind, setKind] = useState<ReturnKind>('GSTR-3B');
  const [due, setDue] = useState('2026-12-20');
  const [paid, setPaid] = useState('2026-12-30');
  const [cash, setCash] = useState('50000');
  const result = useMemo(() => lateFeeResult({ due, paid, cashTax: Math.max(0, parseAmount(cash) || 0) }), [due, paid, cash]);
  const datesOk = /^\d{4}-\d{2}-\d{2}$/.test(due) && /^\d{4}-\d{2}-\d{2}$/.test(paid);

  return (
    <BatchFrame>
      <p className="ba-privacy">{PRIVACY}</p>
      <p className="ba-note">Due dates sit in the <a href="/guides/gst-return-due-dates">GST return due dates guide</a>. How the fee and interest are charged: <a href="/guides/gst-late-fee-and-interest-explained">late fee and interest explained</a>.</p>
      <div className="ba-split">
        <section className="ba-card">
          <h2>The return and the delay</h2>
          <div className="ba-actions" role="group" aria-label="Return">
            <button type="button" className="ba-chip" aria-pressed={kind === 'GSTR-3B'} onClick={() => setKind('GSTR-3B')}>GSTR-3B</button>
            <button type="button" className="ba-chip" aria-pressed={kind === 'GSTR-1'} onClick={() => setKind('GSTR-1')}>GSTR-1</button>
          </div>
          <div className="ba-grid cols-2">
            <label>Due date<input type="date" value={due} onChange={(event) => setDue(event.target.value)} /></label>
            <label>Date you filed or will file<input type="date" value={paid} onChange={(event) => setPaid(event.target.value)} /></label>
            <label>Tax paid from the cash ledger (₹)<input inputMode="decimal" value={cash} onChange={(event) => setCash(event.target.value)} /></label>
          </div>
          <p className="ba-hint">Interest uses only the cash-ledger portion, which is the proviso to section 50(1) for a late return filed before proceedings. GSTR-1 has no tax payment; leave the cash tax at zero unless you are working a GSTR-3B.</p>
        </section>
        <section className="ba-card ba-result">
          <p className="ba-kicker">{kind} · Central tax</p>
          <h2>Late fee under section 47</h2>
          {!datesOk ? <p className="ba-warn" role="alert">Enter both dates.</p> : <>
            <p className="ba-hero">{inr(result.cgstLateFee)}</p>
            <p>{result.days} day{result.days === 1 ? '' : 's'} late.{result.capApplied ? ' The ₹5,000 maximum in section 47 is reached.' : ''}</p>
            <p>Interest at the 18% ceiling in section 50(1): <strong>{inr(result.interest)}</strong> on {inr(result.cashTax)} paid in cash.</p>
            <p className="ba-note">This is a helper, not a notice reply. The portal figure can differ once a waiver notification applies.</p>
            {result.notes.map((note) => note.startsWith('Lower caps') ? (
              <p key={note} className="ba-warn">Lower caps apply to nil returns and smaller taxpayers; check the latest <a href={CBIC_NOTIFICATIONS}>CBIC notification</a>.</p>
            ) : <p key={note} className="ba-warn">{note}</p>)}
            <StickyBar label="CGST late fee" value={inr(result.cgstLateFee)} />
          </>}
        </section>
      </div>
      {datesOk && <PromptPack prompts={[
        { title: 'Explain it to the client', body: `Explain to a client, in plain words: ${kind} was filed ${result.days} days after ${due}. Central late fee under section 47, before any waiver, is ${inr(result.cgstLateFee)}. Interest at the 18% ceiling on cash tax of ${inr(result.cashTax)} is ${inr(result.interest)}. Say what they must confirm on the GST portal. Do not invent a waiver.` },
        { title: 'Notice-reply checklist', body: `Make a checklist before replying to a GST notice about a late ${kind}: days late, cash tax, ITC used, whether proceedings under section 73 or 74 have started, and which notification (if any) waives part of the late fee.` },
        { title: 'What this calculator leaves out', body: 'Explain why a late-fee calculator that only uses section 47 can be higher than the figure on the GST portal. Mention nil returns and turnover caps without stating a cap you have not read in a notification.' },
        { title: 'DRC-03 note', body: `Draft a short note the client can keep with the working papers: return ${kind}, due ${due}, filed ${paid}, section 47 late fee ${inr(result.cgstLateFee)}, section 50 interest ${inr(result.interest)}. Mark every figure as “check on the portal”.` },
        { title: 'Staff instruction', body: 'Write a five-line instruction for the accounts team: file GSTR-1 and GSTR-3B by the due date, pay tax from the cash ledger on time, and do not rely on a waiver until the notification is opened.' },
      ]} />}
      {datesOk && <ResultEnquiry line="Want late fees, interest and due dates watched from your books?" prefill={`I used the GST late fee calculator for ${kind}. I want help with: `} />}
      <RulesChecked checked={GST_LATE_CHECKED} sources={GST_LATE_SOURCES} />
    </BatchFrame>
  );
}
