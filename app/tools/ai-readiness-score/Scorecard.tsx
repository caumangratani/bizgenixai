'use client';
import { useState } from 'react';
import styles from './score.module.css';

// AI readiness score (Claude, release 11, 6 Dec 2026). Eight checks, 0/1/2 each, total out of 16.
// The checks are the same ones we apply before scoping a project. Runs in the browser. We do not store or send the answers; the container is masked from Clarity (data-clarity-mask).
const CHECKS: { key: string; name: string; looks: string; fix: string; links: { label: string; href: string }[] }[] = [
  { key: 'problem', name: 'A clear problem', looks: 'Can you name one task where time, cash or customers are being lost, and roughly how much?', fix: 'Pick one workflow and put a number on it: hours a week, rupees overdue or enquiries missed. AI projects that start from “we should use AI” rarely finish.', links: [{ label: 'The 5-leak score', href: '/tools/five-leak-score' }, { label: 'AI consulting', href: '/ai-consulting' }] },
  { key: 'process', name: 'A written process', looks: 'Is the way this task is done written down, or does it live in one person’s head?', fix: 'Write the steps and the rules for the task on one page. AI makes a clear process faster. It does not repair an unclear one.', links: [{ label: 'AI automation', href: '/ai-automation' }] },
  { key: 'data', name: 'Data in one place', looks: 'Is the data for this task in Tally, a CRM or one clean sheet, or scattered across WhatsApp chats and personal files?', fix: 'Bring the records into one place first: Tally for accounts and stock, one CRM or sheet for leads. That alone often fixes half the problem.', links: [{ label: 'Growth Intelligence for Tally', href: '/products/growth-intelligence' }, { label: 'Bizgenix AI CRM', href: '/products/ai-crm' }] },
  { key: 'owner', name: 'An owner for the project', looks: 'Is there one person, other than you, who will own this and has time each week for it?', fix: 'Name one person and give them two hours a week. Without an owner, even a good system stops being used after a month.', links: [{ label: 'Corporate AI training', href: '/corporate-ai-training' }] },
  { key: 'team', name: 'A team that uses AI', looks: 'Does your team already use AI tools for daily work such as drafting, summarising or checking?', fix: 'Start with a hands-on session on the team’s own work. People adopt a new system faster once they have used AI themselves.', links: [{ label: 'Corporate AI training', href: '/corporate-ai-training' }, { label: 'Free AI playbooks', href: '/playbooks' }] },
  { key: 'rules', name: 'Rules for data and approvals', looks: 'Have you decided what data may go into AI tools, and which outputs need a person’s approval?', fix: 'Write a one-page AI policy: what may be shared with which tool, and what needs sign-off. Anything that quotes a price or reaches a customer, a bank or your accounts should have an approver.', links: [{ label: 'Corporate AI training', href: '/corporate-ai-training' }] },
  { key: 'measure', name: 'A way to measure', looks: 'Do you know today’s number for this task, so you can tell in a month whether it improved?', fix: 'Record the starting number before you change anything: response time, overdue amount or hours spent. Then check it again after 30 days.', links: [{ label: 'Free tool: where is my money stuck?', href: '/tools/where-is-my-money-stuck' }] },
  { key: 'budget', name: 'Time and budget set aside', looks: 'Have you set aside a budget and a start date, or is this still “sometime this year”?', fix: 'Set a small budget and a date for one pilot. A ready product is the cheapest way to start if your need is a common one.', links: [{ label: 'Pricing', href: '/pricing' }, { label: 'AI products', href: '/products' }] },
];
const SCALE = [
  { v: 0, label: '0', text: 'No, not yet.' },
  { v: 1, label: '1', text: 'Partly, or it depends on one person.' },
  { v: 2, label: '2', text: 'Yes, clearly.' },
];

export default function Scorecard() {
  const [s, setS] = useState<Record<string, number | undefined>>({});
  const done = CHECKS.every(c => s[c.key] !== undefined);
  const total = CHECKS.reduce((n, c) => n + (s[c.key] ?? 0), 0);
  const first = done ? [...CHECKS].sort((a, b) => (s[a.key]! - s[b.key]!))[0] : null;
  const band = total <= 6 ? 'Not ready for a build yet. Fix the basics first: one clear problem, a written process and data in one place.'
    : total <= 11 ? 'Ready for a pilot. Start with one workflow or a ready product, and close your weakest gap alongside it.'
    : 'Ready to build. You have the problem, the data and the people. Scope the first project.';
  return (
    <div className={styles.tool} data-clarity-mask="True">
      <div className={styles.leaks}>
        {CHECKS.map((c, i) => (
          <fieldset key={c.key} className={styles.leak}>
            <legend><span>Check {i + 1}</span>{c.name}</legend>
            <p>{c.looks}</p>
            <div className={styles.options} role="radiogroup" aria-label={`Score for ${c.name}`}>
              {SCALE.map(o => (
                <label key={o.v} className={s[c.key] === o.v ? styles.on : undefined}>
                  <input type="radio" name={c.key} value={o.v} checked={s[c.key] === o.v} onChange={() => setS(p => ({ ...p, [c.key]: o.v }))} />
                  <b>{o.label}</b><span>{o.text}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className={styles.results} aria-live="polite">
        <h2>Your AI readiness score</h2>
        {!done ? <p className={styles.empty}>Answer all eight checks to see your total out of 16 and the gap to close first. We do not store or send your answers.</p> : (
          <>
            <div className={styles.big}><span>Total</span><strong data-gold="">{total} / 16</strong><small>{band}</small></div>
            <div className={styles.first}>
              <span>Close this gap first</span>
              <strong>{first!.name}</strong>
              <p>{first!.fix}</p>
              <ul>{first!.links.map(k => <li key={k.href}><a href={k.href}>{k.label}</a></li>)}</ul>
            </div>
            <div className={styles.cta}>
              <p>Want a second opinion on your score? Bring it to a first conversation with the Bizgenix AI team.</p>
              <a className={styles.button} href="/contact?intent=custom#contact-form">Talk to us about your score</a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
