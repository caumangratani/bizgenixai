'use client';
import { useState } from 'react';
import styles from './score.module.css';

// The five leaks and the 0/1/2 scale are from Dr. CA Umang Ratani's newsletter "The 4 PM AI Owner", edition 1 (29 Nov 2026).
// Runs in the browser. Nothing is stored or sent.
const LEAKS: { key: string; name: string; looks: string; test: string; fix: string; links: { label: string; href: string }[] }[] = [
  { key: 'after', name: 'The after-hours leak', looks: 'An enquiry comes in at 8:45 pm. Your team has gone home. By 11 the next morning the customer has spoken to two competitors.', test: 'Count last month’s enquiries that came in after 7 pm. Then count how many of those turned into orders.', fix: 'Decide what a good first reply looks like: price range, catalogue, the next step, and when a person will call. Then let an AI assistant on WhatsApp or the phone give that reply within minutes and log the lead for the morning.', links: [{ label: 'AI Voice Agent', href: '/products/voice-ai' }, { label: 'BizChat on WhatsApp', href: '/products/bizchat' }] },
  { key: 'follow', name: 'The follow-up leak', looks: 'A quotation goes out. Nobody follows up. Three weeks later someone says, “Sir, that party went elsewhere.”', test: 'Pick 20 quotations from last quarter. How many got a second follow-up? How many got a third?', fix: 'Every lead and every quotation gets an owner, a next date and a status in one place. AI drafts the follow-up and flags any quote that has gone quiet for 5 days. A person still approves anything that quotes a price.', links: [{ label: 'Bizgenix AI CRM', href: '/products/ai-crm' }] },
  { key: 'cash', name: 'The cash leak', looks: 'Sales are up, but there is never enough cash. Receivables keep growing, and you chase the biggest parties yourself.', test: 'What is your overdue receivable today? If you cannot answer in 30 seconds without calling anyone, this leak is open.', fix: 'A daily list of who is overdue, by how much and for how long, with polite reminders going out on WhatsApp and email. The hard calls go to a person. Before anyone gives more credit, the system shows how late that customer already is.', links: [{ label: 'Free tool: where is my money stuck?', href: '/tools/where-is-my-money-stuck' }, { label: 'Recover pending payments from dealers', href: '/guides/recover-pending-payments-from-dealers' }] },
  { key: 'see', name: 'The visibility leak', looks: 'The monthly MIS is rebuilt in Excel by hand. It arrives on the 12th. By then the month it describes is history.', test: 'Can you see cash, receivables, payables, stock and margin every Monday without asking anyone to prepare a sheet?', fix: 'One place where the five numbers that matter show up every Monday, with the next action for each. And the ability to ask, “Which customers bought less this quarter?” and get an answer.', links: [{ label: 'Growth Intelligence for Tally', href: '/products/growth-intelligence' }, { label: 'MIS report in Tally', href: '/guides/mis-report-in-tally' }] },
  { key: 'approve', name: 'The approval leak', looks: 'Every bill, every discount, every exception waits for you. You become the bottleneck in your own company.', test: 'Count the approvals that reached you last week. How many followed a rule you could have written down?', fix: 'Write down the rules you apply in your head. Let AI check every case against those rules. Only the true exceptions come to you, with the reason already written.', links: [{ label: 'Custom AI solutions', href: '/custom-solutions' }, { label: 'AI agent development', href: '/ai-agent-development' }] },
];
const SCALE = [
  { v: 0, label: '0', text: 'It leaks badly. I do not even measure it.' },
  { v: 1, label: '1', text: 'We manage it, but it depends on me or one person.' },
  { v: 2, label: '2', text: 'It runs on a system, even when I am not there.' },
];
const NEWSLETTER = 'https://www.linkedin.com/newsletters/the-4-pm-ai-owner-7532683253367894016/';

export default function Scorecard() {
  const [s, setS] = useState<Record<string, number | undefined>>({});
  const done = LEAKS.every(l => s[l.key] !== undefined);
  const total = LEAKS.reduce((n, l) => n + (s[l.key] ?? 0), 0);
  const lowest = done ? [...LEAKS].sort((a, b) => (s[a.key]! - s[b.key]!))[0] : null;
  const first = done ? (total <= 4 ? LEAKS[2] : lowest!) : null;
  const band = total <= 4 ? 'You are the operating system. Start with the cash leak. It pays for everything else.'
    : total <= 7 ? 'The basics exist. Fix the leak with the lowest score first.'
    : 'You are ahead of most businesses. Now use AI to grow, not just to plug holes.';
  return (
    <div className={styles.tool}>
      <div className={styles.leaks}>
        {LEAKS.map((l, i) => (
          <fieldset key={l.key} className={styles.leak}>
            <legend><span>Leak {i + 1}</span>{l.name}</legend>
            <p>{l.looks}</p>
            <p className={styles.test}><strong>The test:</strong> {l.test}</p>
            <div className={styles.options} role="radiogroup" aria-label={`Score for ${l.name}`}>
              {SCALE.map(o => (
                <label key={o.v} className={s[l.key] === o.v ? styles.on : undefined}>
                  <input type="radio" name={l.key} value={o.v} checked={s[l.key] === o.v} onChange={() => setS(p => ({ ...p, [l.key]: o.v }))} />
                  <b>{o.label}</b><span>{o.text}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className={styles.results} aria-live="polite">
        <h2>Your score</h2>
        {!done ? <p className={styles.empty}>Score all five leaks to see your total out of 10 and the one to fix first. Nothing you choose is stored or sent.</p> : (
          <>
            <div className={styles.big}><span>Total</span><strong data-gold="">{total} / 10</strong><small>{band}</small></div>
            <div className={styles.first}>
              <span>Fix this one first</span>
              <strong>{first!.name}</strong>
              <p>{first!.fix}</p>
              <ul>{first!.links.map(k => <li key={k.href}><a href={k.href}>{k.label}</a></li>)}</ul>
            </div>
            <div className={styles.cta}>
              <p>One problem and one fix like this goes out every week in The 4 PM AI Owner, Umang’s newsletter for Indian business owners.</p>
              <a className={styles.button} href={NEWSLETTER} target="_blank" rel="noopener noreferrer">Read the newsletter on LinkedIn</a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
