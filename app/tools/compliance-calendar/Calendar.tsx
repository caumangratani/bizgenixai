'use client';

import { useEffect, useMemo, useState } from 'react';
import { gaEvent } from '../../Analytics';
import { PromptPack } from '../_kit/components/PromptPack';
import { ResultEnquiry } from '../_kit/components/ResultEnquiry';
import { RulesChecked } from '../_kit/components/RulesChecked';
import { PRIVACY, ToolByline } from '../_kit/components/ToolByline';
import { buildCalendar, maharashtraNote, nextDays, thisWeekSummary } from '../_kit/lib/calendar/engine';
import { occurrencesToIcs, occurrencesWorkbook } from '../_kit/lib/calendar/exportCalendar';
import { CALENDAR_NOTICES } from '../_kit/lib/calendar/overrides';
import { RULES } from '../_kit/lib/calendar/rules';
import { profile as makeProfile, sampleCompany } from '../_kit/lib/calendar/sample';
import type { CalendarProfile, Law, Occurrence } from '../_kit/lib/calendar/types';
import { CHECKED } from '../_kit/lib/calendar/types';
import { downloadBytes, downloadText } from '../_kit/lib/download';
import { formatLong } from '../_kit/lib/isoDate';
import { browserJsonStore } from '../_kit/lib/store';

const LAWS: Array<Law | 'All'> = ['All', 'GST', 'Income tax', 'TDS', 'PF', 'ESIC', 'PT', 'Labour'];
const STATES = ['Gujarat', 'Maharashtra', 'Karnataka', 'Goa', 'Kerala', 'Tamil Nadu', 'Telangana', 'Andhra Pradesh', 'Madhya Pradesh', 'Chhattisgarh', 'Uttar Pradesh', 'Rajasthan', 'Delhi', 'West Bengal', 'Punjab', 'Haryana', 'Bihar', 'Odisha', 'Assam', 'Jharkhand', 'Puducherry', 'Dadra and Nagar Haveli and Daman and Diu', 'Andaman and Nicobar Islands', 'Lakshadweep'];

function deviceToday(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

const profilesStore = () => browserJsonStore<CalendarProfile[]>('bgx-compliance-calendar-', 1);
const doneStore = () => browserJsonStore<Record<string, boolean>>('bgx-compliance-calendar-done-', 1);

export default function Calendar() {
  const today = useMemo(() => deviceToday(), []);
  const [profiles, setProfiles] = useState<CalendarProfile[]>([sampleCompany()]);
  const [active, setActive] = useState(0);
  const [view, setView] = useState<'next' | 'month' | 'year'>('next');
  const [month, setMonth] = useState(today.slice(0, 7));
  const [law, setLaw] = useState<Law | 'All'>('All');
  const [q, setQ] = useState('');
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [ready, setReady] = useState(false);
  const [brand, setBrand] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancel = false;
    (async () => {
      const saved = await profilesStore().load();
      const ticks = await doneStore().load();
      if (cancel) return;
      if (saved?.length) { setProfiles(saved); setActive(0); }
      if (ticks) setDone(ticks);
      setReady(true);
    })();
    return () => { cancel = true; };
  }, []);

  useEffect(() => {
    if (!ready) return;
    void profilesStore().save(profiles);
  }, [profiles, ready]);

  useEffect(() => {
    if (!ready) return;
    void doneStore().save(done);
  }, [done, ready]);

  const current = profiles[active] ?? profiles[0];
  const items = useMemo(() => buildCalendar(current), [current]);
  const filtered = items.filter((item) => {
    if (law !== 'All' && item.law !== law) return false;
    if (!q.trim()) return true;
    const hay = `${item.plain} ${item.title} ${item.periodLabel} ${item.law}`.toLowerCase();
    return hay.includes(q.trim().toLowerCase());
  });
  const shown = view === 'next'
    ? nextDays(filtered, today, 30)
    : view === 'month'
      ? filtered.filter((item) => item.date.startsWith(month))
      : filtered;
  const weekLine = thisWeekSummary(filtered, today);
  const mh = maharashtraNote(current);

  function patch(partial: Partial<CalendarProfile>) {
    setProfiles((list) => list.map((item, index) => index === active ? { ...item, ...partial } : item));
  }

  function loadSample() {
    const sample = sampleCompany();
    const nextIndex = profiles.filter((item) => item.id !== sample.id).length;
    setProfiles((list) => [...list.filter((item) => item.id !== sample.id), sample]);
    setActive(nextIndex);
    setView('next');
    gaEvent('tool_used', { tool: 'compliance-calendar' });
  }

  async function clearSaved() {
    await profilesStore().clear();
    await doneStore().clear();
    setProfiles([makeProfile({ id: 'new', name: 'My business' })]);
    setActive(0);
    setDone({});
  }

  async function downloadIcs(rows: Occurrence[]) {
    downloadText('compliance-dates.ics', occurrencesToIcs(rows, current.name), 'text/calendar');
    gaEvent('file_downloaded', { tool: 'compliance-calendar' });
  }

  async function downloadExcel(rows: Occurrence[]) {
    downloadBytes('compliance-dates.xlsx', occurrencesWorkbook(rows, current.name), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    gaEvent('file_downloaded', { tool: 'compliance-calendar' });
  }

  async function downloadPdf(rows: Occurrence[]) {
    setError('');
    try {
      const { buildLetterPdf } = await import('../_kit/lib/pdf');
      const bytes = await buildLetterPdf({
        title: `Compliance dates · ${current.name}`,
        subtitle: 'A helper, not legal or tax advice. Dates are not moved when they fall on a Sunday.',
        footerBrand: brand,
        tables: [{
          title: 'Due dates',
          headers: ['Date', 'Item', 'What', 'Note'],
          rows: rows.slice(0, 80).map((item) => [item.date, item.title, item.plain, [item.flagText, item.extendedNote, item.verifyNote].filter(Boolean).join(' ')]),
        }],
      });
      downloadBytes('compliance-dates.pdf', bytes, 'application/pdf');
      gaEvent('file_downloaded', { tool: 'compliance-calendar' });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'The PDF could not be built. Use Print instead.');
    }
  }

  const listText = shown.slice(0, 12).map((item) => `${formatLong(item.date)}: ${item.plain}`).join('\n');
  const prompts = [
    { title: 'One-page plan for this month', body: `Make a one-page compliance plan for ${month} for my ${current.entity} in ${current.gstState} from these dates, with who does what and the documents needed:\n${listText}` },
    { title: 'WhatsApp to my accountant', body: `Write a WhatsApp reminder to my accountant for ${shown[0]?.plain || 'the next due date'} due on ${shown[0] ? formatLong(shown[0].date) : 'the due date'}, listing what to keep ready.` },
    { title: 'What if I miss it by 10 days', body: `Explain the penalty or interest if I miss ${shown[0]?.title || 'this item'} by 10 days, in simple words, and tell me what to confirm with a CA.` },
    { title: 'Client email for the month', body: `Draft a monthly client email listing their due dates for ${month} and the data I need from them:\n${listText}` },
    { title: 'Biggest money risk', body: `From this list, which three items carry the biggest money risk if missed, and why:\n${listText}` },
    { title: 'Checklist for Docs or Notion', body: `Turn this list into a checklist with checkboxes I can paste into Google Docs or Notion:\n${listText}` },
  ];

  const [my, mm] = month.split('-').map(Number);
  const firstWeekday = new Date(Date.UTC(my, mm - 1, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(my, mm, 0)).getUTCDate();

  return (
    <div className="ba" data-clarity-mask="true">
      <p className="ba-privacy">{PRIVACY}</p>
      <ToolByline />
      <div className="ba-actions">
        <button type="button" className="ba-sample" onClick={loadSample}>Load a sample company</button>
        <button type="button" className="ba-ghost" onClick={() => { void clearSaved(); }}>Clear saved details</button>
      </div>
      <p className="ba-note">Dates are based on your device date ({formatLong(today)}). A Sunday or a national holiday is flagged. The date is not moved.</p>

      <section className="ba-card" aria-label="Your profile">
        <h2>Which dates apply to you</h2>
        <div className="ba-actions">
          <label>Profile
            <select value={active} onChange={(event) => setActive(Number(event.target.value))}>
              {profiles.map((item, index) => <option key={item.id} value={index}>{item.name || `Profile ${index + 1}`}</option>)}
            </select>
          </label>
          <button type="button" className="ba-ghost" onClick={() => {
            const next = makeProfile({ id: `p-${Date.now()}`, name: `Client ${profiles.length + 1}` });
            setProfiles((list) => [...list, next]);
            setActive(profiles.length);
          }}>Add a client profile</button>
        </div>
        <div className="ba-grid cols-2">
          <label>Name<input value={current.name} onChange={(event) => patch({ name: event.target.value })} /></label>
          <label>Entity
            <select value={current.entity} onChange={(event) => patch({ entity: event.target.value as CalendarProfile['entity'] })}>
              <option value="proprietor">Proprietor</option>
              <option value="partnership">Partnership or LLP</option>
              <option value="company">Company</option>
            </select>
          </label>
          <label>GST
            <select value={current.gst} onChange={(event) => patch({ gst: event.target.value as CalendarProfile['gst'] })}>
              <option value="monthly">Monthly</option>
              <option value="qrmp">QRMP (quarterly)</option>
              <option value="composition">Composition</option>
              <option value="none">Not registered</option>
            </select>
          </label>
          <label>GST state
            <select value={current.gstState} onChange={(event) => patch({ gstState: event.target.value })}>
              {STATES.map((state) => <option key={state}>{state}</option>)}
            </select>
          </label>
          <label>Turnover
            <select value={current.turnover} onChange={(event) => patch({ turnover: event.target.value as CalendarProfile['turnover'] })}>
              <option value="upto2cr">Up to ₹2 crore</option>
              <option value="2to5cr">₹2 crore to ₹5 crore</option>
              <option value="above5cr">Above ₹5 crore</option>
            </select>
          </label>
          <label>Professional tax
            <select value={current.ptState} onChange={(event) => patch({ ptState: event.target.value as CalendarProfile['ptState'] })}>
              <option value="none">Not registered</option>
              <option value="gujarat">Gujarat</option>
              <option value="karnataka">Karnataka</option>
              <option value="maharashtra">Maharashtra (please verify dates)</option>
            </select>
          </label>
          <label>Employees for PT
            <select value={current.ptEmployees} onChange={(event) => patch({ ptEmployees: event.target.value as CalendarProfile['ptEmployees'] })}>
              <option value="over20">More than 20</option>
              <option value="upto20">20 or fewer</option>
            </select>
          </label>
          <label>Income-tax audit
            <select value={current.audit} onChange={(event) => patch({ audit: event.target.value as CalendarProfile['audit'] })}>
              <option value="no">No</option>
              <option value="yes">Yes</option>
              <option value="unsure">Not sure</option>
            </select>
          </label>
        </div>
        <div className="ba-grid cols-2">
          <label className="ba-check"><input type="checkbox" checked={current.deductsTds} onChange={(event) => patch({ deductsTds: event.target.checked })} /> Deducts TDS</label>
          <label className="ba-check"><input type="checkbox" checked={current.hasSalary} onChange={(event) => patch({ hasSalary: event.target.checked })} /> Has salaried staff (Form 130)</label>
          <label className="ba-check"><input type="checkbox" checked={current.pf} onChange={(event) => patch({ pf: event.target.checked })} /> PF registered</label>
          <label className="ba-check"><input type="checkbox" checked={current.esic} onChange={(event) => patch({ esic: event.target.checked })} /> ESIC registered</label>
          <label className="ba-check"><input type="checkbox" checked={current.hasStaff} onChange={(event) => patch({ hasStaff: event.target.checked })} /> Has employees (wages before the 7th)</label>
          <label className="ba-check"><input type="checkbox" checked={current.presumptive} onChange={(event) => patch({ presumptive: event.target.checked })} /> Presumptive scheme (one advance-tax instalment)</label>
        </div>
        {mh && <p className="ba-warn">{mh}</p>}
      </section>

      <section className="ba-card" aria-label="Extensions">
        <h2>Latest date notes</h2>
        <ul>{CALENDAR_NOTICES.map((note) => <li key={note.text}>{note.text}</li>)}</ul>
      </section>

      <section className="ba-card" aria-live="polite">
        <p className="ba-kicker">Next up</p>
        <p className="ba-hero">{shown.filter((item) => item.date >= today && !item.optional).length}</p>
        <p className="ba-note">due dates in this view, not counting optional ones. {weekLine}</p>
        <div className="ba-actions" role="tablist" aria-label="View">
          {(['next', 'month', 'year'] as const).map((key) => (
            <button key={key} type="button" className="ba-chip" aria-pressed={view === key} onClick={() => setView(key)}>
              {key === 'next' ? 'Next 30 days' : key === 'month' ? 'Month' : 'Full year'}
            </button>
          ))}
        </div>
        <div className="ba-actions">
          {LAWS.map((item) => <button key={item} type="button" className="ba-chip" aria-pressed={law === item} onClick={() => setLaw(item)}>{item}</button>)}
        </div>
        <label>Search<input value={q} onChange={(event) => setQ(event.target.value)} placeholder="GSTR-3B, advance tax, PF" /></label>
        {view === 'month' && (
          <>
            <label>Month<input type="month" value={month} min="2026-04" max="2027-12" onChange={(event) => setMonth(event.target.value || month)} /></label>
            <div className="ba-month" aria-hidden="true">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <div key={`${d}${i}`} className="ba-day"><strong>{d}</strong></div>)}
              {Array.from({ length: firstWeekday }, (_, i) => <div key={`e${i}`} />)}
              {Array.from({ length: daysInMonth }, (_, i) => {
                const date = `${month}-${String(i + 1).padStart(2, '0')}`;
                const count = filtered.filter((item) => item.date === date).length;
                return <div key={date} className={count ? 'ba-day has' : 'ba-day'}><strong>{i + 1}</strong>{count ? `${count}` : ''}</div>;
              })}
            </div>
          </>
        )}
        {shown.length === 0 ? <p className="ba-note">Nothing in this view for the profile you have set. Change a filter, or load the sample company.</p> : (
          <div>
            {shown.map((item) => (
              <article key={item.id} className={item.date < today ? 'ba-rowitem is-past' : 'ba-rowitem'}>
                <label className="ba-check">
                  <input type="checkbox" checked={!!done[`${current.id}:${item.id}`]} onChange={(event) => setDone((map) => ({ ...map, [`${current.id}:${item.id}`]: event.target.checked }))} aria-label={`Done: ${item.plain}`} />
                </label>
                <div>
                  <p className="ba-date">{item.weekday} {formatLong(item.date)}{item.originalDate ? <s> {formatLong(item.originalDate)}</s> : null}</p>
                  <h3>{item.plain}</h3>
                  <p className="ba-note">{item.periodLabel} · {item.law}{item.optional ? ' · Optional' : ''}{item.expected ? ' · Expected, please verify' : ''}</p>
                  {item.flagText && <p className="ba-flag">{item.flagText}</p>}
                  {item.extendedNote && <p className="ba-warn">{item.extendedNote}</p>}
                  {item.verifyNote && <p className="ba-warn">{item.verifyNote}</p>}
                  <p>{item.penalty}</p>
                  <p className="ba-hint"><a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">{item.sourceLabel}</a></p>
                </div>
              </article>
            ))}
          </div>
        )}
        <p className="ba-note">This is a helper, not legal or tax advice. Confirm each date before you file or pay.</p>
        <div className="ba-actions">
          <button type="button" className="ba-btn" onClick={() => { void downloadIcs(shown); }}>Download .ics</button>
          <button type="button" className="ba-ghost" onClick={() => { void downloadIcs(items); }}>Whole year .ics</button>
          <button type="button" className="ba-ghost" onClick={() => { void downloadExcel(shown); }}>Excel</button>
          <button type="button" className="ba-ghost" onClick={() => { void downloadPdf(shown); }}>PDF</button>
          <button type="button" className="ba-ghost" onClick={() => window.print()}>Print</button>
        </div>
        <label className="ba-check"><input type="checkbox" checked={brand} onChange={(event) => setBrand(event.target.checked)} /> Add a “Made with Bizgenix AI” footer on the PDF</label>
        {error && <p className="ba-warn" role="alert">{error}</p>}
        <ResultEnquiry
          line="Want these dates tracked and the filings prepared for you every month?"
          prefill={`I used the compliance calendar for a ${current.entity} in ${current.gstState}. I want help with: `}
        />
      </section>

      <PromptPack prompts={prompts} names={[current.name]} />
      <RulesChecked checked={CHECKED} sources={RULES.map((rule) => ({ label: `${rule.title} (${rule.status})`, href: rule.sourceUrl }))} />
    </div>
  );
}
