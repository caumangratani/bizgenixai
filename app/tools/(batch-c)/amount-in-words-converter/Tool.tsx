'use client';

import { useMemo, useState } from 'react';
import { gaEvent } from '../../../Analytics';
import { BatchFrame, StickyBar } from '../../_kit/components/BatchFrame';
import { copyText } from '../../_kit/components/CopyButton';
import { PromptPack } from '../../_kit/components/PromptPack';
import { ResultEnquiry } from '../../_kit/components/ResultEnquiry';
import { RulesChecked } from '../../_kit/components/RulesChecked';
import { PRIVACY } from '../../_kit/components/ToolByline';
import { amountInWords, parseAmount } from '../../_kit/lib/format';

export default function Tool() {
  const [raw, setRaw] = useState('32400');
  const [system, setSystem] = useState<'indian' | 'international'>('indian');
  const [cheque, setCheque] = useState(true);
  const [copied, setCopied] = useState('');
  const amount = parseAmount(raw);
  const ready = Number.isFinite(amount);
  const words = useMemo(() => ready ? amountInWords(amount, 'INR', { system, cheque }) : '', [amount, system, cheque, ready]);
  const other = useMemo(() => ready ? amountInWords(amount, 'INR', { system: system === 'indian' ? 'international' : 'indian', cheque }) : '', [amount, system, cheque, ready]);

  async function copy(label: string, text: string) {
    await copyText(text);
    setCopied(label);
    gaEvent('tool_used', { tool: 'amount-in-words-converter' });
    window.setTimeout(() => setCopied(''), 1600);
  }

  return (
    <BatchFrame>
      <p className="ba-privacy">{PRIVACY}</p>
      <p className="ba-note">The lakh and crore rules, and an Excel approach: <a href="/guides/amount-in-words-in-excel-indian-rupees">amount in words in Excel</a>.</p>
      <div className="ba-split">
        <section className="ba-card">
          <h2>Amount in rupees</h2>
          <label>Amount, with paise if any<input inputMode="decimal" value={raw} onChange={(event) => setRaw(event.target.value)} /></label>
          <div className="ba-actions" role="group" aria-label="Number system">
            <button type="button" className="ba-chip" aria-pressed={system === 'indian'} onClick={() => setSystem('indian')}>Indian (lakh, crore)</button>
            <button type="button" className="ba-chip" aria-pressed={system === 'international'} onClick={() => setSystem('international')}>International</button>
          </div>
          <label className="ba-check"><input type="checkbox" checked={cheque} onChange={(event) => setCheque(event.target.checked)} /> Cheque style (Thirty-Two, and the word Only)</label>
          <p className="ba-hint">Paise are the two digits after the decimal. 0.50 is fifty paise.</p>
        </section>
        <section className="ba-card ba-result">
          <p className="ba-kicker">{system === 'indian' ? 'Indian format' : 'International format'}</p>
          <h2>In words</h2>
          {ready ? <>
            <p className="ba-goldline" style={{ fontSize: '1.35rem', lineHeight: 1.4 }}>{words}</p>
            <div className="ba-actions">
              <button type="button" className="ba-btn" onClick={() => copy('main', words)}>{copied === 'main' ? 'Copied' : 'Copy words'}</button>
              <button type="button" className="ba-ghost" onClick={() => copy('other', other)}>{copied === 'other' ? 'Copied' : 'Copy the other format'}</button>
            </div>
            <p className="ba-note">Other format: {other}</p>
            <p className="ba-note">This is a helper for invoices and cheques. Read it once against the figure before you print.</p>
            <StickyBar label="Words" value={ready ? 'Ready' : '—'}>
              <button type="button" className="ba-btn" onClick={() => copy('main', words)}>{copied === 'main' ? 'Copied' : 'Copy'}</button>
            </StickyBar>
          </> : <p className="ba-warn" role="alert">Enter a number, for example 32400 or 32400.50.</p>}
        </section>
      </div>
      {ready && <PromptPack prompts={[
        { title: 'Excel formula for this wording', body: `Write an Excel formula for Indian rupees in words, using lakh and crore, for the number in cell A1. The result should read like: ${words}. Explain where it breaks above 99 crore.` },
        { title: 'Check a cheque', body: `Check this cheque line against the figure ₹${raw}: "${words}". Say if the paise, the word Only, and the lakh or crore grouping are consistent. Do not invent a different amount.` },
        { title: 'Invoice sentence', body: `Write one sentence for the bottom of a tax invoice: amount chargeable in words, using this exact line: ${words}.` },
        { title: 'Both formats', body: `Show the same amount in Indian words and in international words. Indian: ${words}. International: ${other}. Say which one a cheque in India should use.` },
        { title: 'Staff note', body: 'Write a three-line note for accounts staff: when to use lakh and crore, how to write paise, and why the words must be checked against the figure.' },
      ]} />}
      {ready && <ResultEnquiry line="Need the words on a GST invoice, with your logo and a UPI QR?" prefill="I used the amount in words converter. I want help with: " />}
      <RulesChecked checked="2026-12-08" sources={[{ label: 'How this page spells lakh, crore and paise', href: '/guides/amount-in-words-in-excel-indian-rupees' }]} />
    </BatchFrame>
  );
}
