'use client';
import { useState } from 'react';
import { PromptBlock } from '../PromptBlock';
import { SampleNote, Stat } from '../ToolShell';
import { usePrefs } from '../Prefs';
import { NumField, n, GST_RATES, GST_NOTE } from '../Fields';
import { money, moneyShort, pct, parseDate, daysBetween, today, isoDate, addDays, fmtDate } from '@/app/tools/_kit/lib/format';

function SampleBtn({ onClick }: { onClick: () => void }) {
  return <div className="mb-3"><button className="btn-sample" onClick={onClick} data-testid="load-sample">Load sample data</button></div>;
}

// ---------- Late payment interest ----------
export function LateInterest() {
  const { currency: c } = usePrefs();
  const [amt, setAmt] = useState(''); const [due, setDue] = useState(''); const [rate, setRate] = useState('18');
  const [upto, setUpto] = useState(isoDate(today())); const [sample, setSample] = useState(false);
  const days = Math.max(0, daysBetween(parseDate(due) ?? today(), parseDate(upto) ?? today()));
  const interest = n(amt) * (n(rate) / 100) * (days / 365);
  const ok = n(amt) > 0 && !!due;
  const notice = `As per our terms, interest at ${rate}% per year applies on overdue amounts. Invoice amount ${money(n(amt), c)} was due on ${fmtDate(parseDate(due))}; as of ${fmtDate(parseDate(upto))} it is ${days} days overdue, and interest of ${money(interest, c, 2)} has accrued. We would be glad to waive this if the invoice is cleared by [date].`;
  return (
    <div>
      <SampleBtn onClick={() => { setAmt('250000'); setDue(isoDate(addDays(today(), -75))); setRate('18'); setUpto(isoDate(today())); setSample(true); }} />
      {sample && <SampleNote />}
      <div className="card mt-2 grid gap-3 sm:grid-cols-2">
        <NumField label={`Overdue amount (${c})`} value={amt} onChange={(v) => { setAmt(v); setSample(false); }} />
        <NumField label="Interest rate per year" value={rate} onChange={setRate} suffix="%" hint="Use the rate in your agreed terms." />
        <label className="block"><span className="label">Due date</span><input type="date" className="input" value={due} onChange={(e) => setDue(e.target.value)} /></label>
        <label className="block"><span className="label">Count up to</span><input type="date" className="input" value={upto} onChange={(e) => setUpto(e.target.value)} /></label>
      </div>
      {ok && (
        <div className="mt-4 space-y-3" data-testid="result">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Stat label="Days late" value={String(days)} />
            <Stat label="Interest" value={money(interest, c, 2)} tone="warn" />
            <Stat label="Total due" value={money(n(amt) + interest, c, 2)} />
          </div>
          <p className="card text-sm">{notice}</p>
          <p className="hint">Simple interest, actual days / 365. Charge interest only if your terms allow it.</p>
        </div>
      )}
      <PromptBlock prompt={`I run a business. A customer is ${days || '[n]'} days late on ${ok ? money(n(amt), c) : '[amount]'}. My terms allow ${rate}% interest a year, which comes to ${ok ? money(interest, c, 2) : '[interest]'}.
Here is my draft notice:
"""
${notice}
"""
Rewrite it so it is firm but keeps the relationship. Then tell me: should I actually charge this interest, or use it as leverage for a quick payment? Give the trade-offs in 3 bullets. I will decide and send it myself.`} />
    </div>
  );
}

// ---------- GST calculator ----------
export function GstCalc() {
  const { currency: c } = usePrefs();
  const [amt, setAmt] = useState(''); const [rate, setRate] = useState('18'); const [incl, setIncl] = useState(false); const [inter, setInter] = useState(false);
  const [sample, setSample] = useState(false);
  const a = n(amt), r = n(rate) / 100;
  const base = incl ? a / (1 + r) : a; const tax = base * r; const total = base + tax;
  return (
    <div>
      <SampleBtn onClick={() => { setAmt('11800'); setRate('18'); setIncl(true); setInter(false); setSample(true); }} />
      {sample && <SampleNote />}
      <div className="card mt-2 grid gap-3 sm:grid-cols-2">
        <NumField label={`Amount (${c})`} value={amt} onChange={(v) => { setAmt(v); setSample(false); }} testId="gst-amount" />
        <label className="block"><span className="label">GST rate</span>
          <div className="flex flex-wrap gap-2">
            {GST_RATES.map((g) => <button key={g} className={n(rate) === g ? 'btn-primary' : 'btn-ghost'} onClick={() => setRate(String(g))}>{g}%</button>)}
            <input className="input w-24" type="number" value={rate} onChange={(e) => setRate(e.target.value)} aria-label="Custom rate" />
          </div>
        </label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="h-4 w-4 accent-[#3A8A62]" checked={incl} onChange={(e) => setIncl(e.target.checked)} /> Amount already includes GST (remove it)</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="h-4 w-4 accent-[#3A8A62]" checked={inter} onChange={(e) => setInter(e.target.checked)} /> Sale to another state (IGST)</label>
      </div>
      <p className="hint mt-2">{GST_NOTE}</p>
      {a > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4" data-testid="result">
          <Stat label="Price before GST" value={money(base, c, 2)} />
          {inter ? <Stat label={`IGST ${rate}%`} value={money(tax, c, 2)} /> : <><Stat label={`CGST ${n(rate) / 2}%`} value={money(tax / 2, c, 2)} /><Stat label={`SGST ${n(rate) / 2}%`} value={money(tax / 2, c, 2)} /></>}
          <Stat label="Total with GST" value={money(total, c, 2)} tone="good" gold />
        </div>
      )}
      <PromptBlock prompt={`I sell [describe your product or service] in India. Which GST rate and HSN/SAC code most likely apply, and what conditions (for example input tax credit) could change it? List the official notification I should check. My working figures: price before GST ${money(base, c, 2)}, GST ${rate}%, total ${money(total, c, 2)}. I will confirm the final rate with my accountant.`} />
    </div>
  );
}

// ---------- Speed to lead ----------
export function SpeedToLead() {
  const { currency: c } = usePrefs();
  const [leads, setLeads] = useState(''); const [cold, setCold] = useState(''); const [close, setClose] = useState(''); const [value, setValue] = useState(''); const [target, setTarget] = useState('');
  const [reply, setReply] = useState(''); const [sample, setSample] = useState(false);
  const lost = n(leads) * (n(cold) / 100) * (n(close) / 100) * n(value);
  const lostT = n(leads) * (n(target) / 100) * (n(close) / 100) * n(value);
  const win = lost - lostT;
  const ok = n(leads) > 0 && n(value) > 0;
  return (
    <div>
      <SampleBtn onClick={() => { setLeads('120'); setReply('4'); setCold('30'); setClose('20'); setValue('45000'); setTarget('10'); setSample(true); }} />
      {sample && <SampleNote />}
      <div className="card mt-2 grid gap-3 sm:grid-cols-2">
        <NumField label="Enquiries per month" value={leads} onChange={(v) => { setLeads(v); setSample(false); }} />
        <NumField label="Your usual first-reply time" value={reply} onChange={setReply} suffix="hours" hint="For your own record; the maths uses the estimates below." />
        <NumField label="Share of enquiries that go cold before you reply" value={cold} onChange={setCold} suffix="%" hint="Your honest estimate." />
        <NumField label="Close rate on enquiries you do reach" value={close} onChange={setClose} suffix="%" />
        <NumField label={`Average sale value (${c})`} value={value} onChange={setValue} />
        <NumField label="Share that would go cold if you replied within 5 minutes" value={target} onChange={setTarget} suffix="%" hint="Your estimate. We add no outside statistics." />
      </div>
      {ok && (
        <div className="mt-4 space-y-3" data-testid="result">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Sales lost per month" value={(n(leads) * (n(cold) / 100) * (n(close) / 100)).toFixed(1)} />
            <Stat label="Revenue leak per month" value={moneyShort(lost, c)} tone="warn" />
            <Stat label="Revenue leak per year" value={moneyShort(lost * 12, c)} tone="warn" />
            <Stat label="Faster replies could win back / yr" value={moneyShort(win * 12, c)} tone="good" />
          </div>
          <p className="hint">Based only on your own numbers above.</p>
        </div>
      )}
      <PromptBlock prompt={`I run a business. We get about ${leads || '[n]'} enquiries a month and usually reply in about ${reply || '[n]'} hours. I estimate ${cold || '[x]'}% go cold before we reply; we close ${close || '[y]'}% of the rest at about ${value ? money(n(value), c) : '[value]'} each. That is roughly ${ok ? moneyShort(lost, c) : '[amount]'} a month leaking.

Design a simple way to reply to every new enquiry within 5 minutes, using WhatsApp and the tools a small team already has. Include: an instant first-reply message, which questions to ask, when a person takes over, and how to track it. Keep it cheap and realistic. A person approves the replies before they go live.`} />
    </div>
  );
}

// ---------- Manual hours ----------
type Task = { name: string; hours: string; people: string };
export function ManualHours() {
  const { currency: c } = usePrefs();
  const [rate, setRate] = useState(''); const [sample, setSample] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([{ name: '', hours: '', people: '1' }]);
  const upd = (i: number, k: keyof Task, v: string) => { setTasks(tasks.map((t, j) => (j === i ? { ...t, [k]: v } : t))); setSample(false); };
  const rows = tasks.map((t) => ({ ...t, monthly: n(t.hours) * n(t.people) * 4.33 * n(rate) }));
  const totalHrs = tasks.reduce((s, t) => s + n(t.hours) * n(t.people) * 4.33, 0);
  const total = rows.reduce((s, r) => s + r.monthly, 0);
  return (
    <div>
      <SampleBtn onClick={() => { setRate('250'); setTasks([
        { name: 'Typing payment reminders', hours: '4', people: '1' }, { name: 'Replying to the same enquiry questions', hours: '6', people: '2' },
        { name: 'Making quotations', hours: '5', people: '1' }, { name: 'Weekly sales report in Excel', hours: '3', people: '1' }, { name: 'Data entry from bills', hours: '8', people: '1' },
      ]); setSample(true); }} />
      {sample && <SampleNote />}
      <div className="card mt-2">
        <NumField label={`Hourly cost of staff (${c})`} value={rate} onChange={setRate} hint="Monthly salary ÷ about 200 working hours is a fair start. Add a bit for PF, rent and tools if you like." />
        <div className="mt-4 space-y-3">
          {tasks.map((t, i) => (
            <div key={i} className="grid grid-cols-[1fr_5rem_4.5rem_auto] items-end gap-2">
              <label className="block"><span className="label">Task</span><input className="input" value={t.name} onChange={(e) => upd(i, 'name', e.target.value)} placeholder="e.g. typing invoices" /></label>
              <label className="block"><span className="label">Hrs/wk</span><input className="input" type="number" inputMode="decimal" value={t.hours} onChange={(e) => upd(i, 'hours', e.target.value)} /></label>
              <label className="block"><span className="label">People</span><input className="input" type="number" inputMode="numeric" value={t.people} onChange={(e) => upd(i, 'people', e.target.value)} /></label>
              <button className="btn-ghost px-3" aria-label="Remove task" onClick={() => setTasks(tasks.filter((_, j) => j !== i))}>✕</button>
            </div>
          ))}
          <button className="btn-ghost" onClick={() => setTasks([...tasks, { name: '', hours: '', people: '1' }])}>+ Add task</button>
        </div>
      </div>
      {total > 0 && (
        <div className="mt-4 space-y-3" data-testid="result">
          <div className="grid grid-cols-3 gap-3">
            <Stat label="Hours per month" value={totalHrs.toFixed(0)} />
            <Stat label="Cost per month" value={moneyShort(total, c)} tone="warn" />
            <Stat label="Cost per year" value={moneyShort(total * 12, c)} tone="warn" />
          </div>
          <div className="card overflow-x-auto">
            <table className="tbl"><thead><tr><th>Task</th><th className="num">Hours/month</th><th className="num">Cost/month</th></tr></thead>
              <tbody>{rows.filter((r) => r.monthly > 0).sort((a, b) => b.monthly - a.monthly).map((r, i) => (
                <tr key={i}><td>{r.name || `Task ${i + 1}`}</td><td className="num">{(n(r.hours) * n(r.people) * 4.33).toFixed(0)}</td><td className="num">{money(r.monthly, c)}</td></tr>
              ))}</tbody></table>
          </div>
          <p className="hint">4.33 weeks per month. This is what the time costs, not a promise of savings.</p>
        </div>
      )}
      <PromptBlock prompt={`I run a business. My team spends this much time on repeat work each week:
${tasks.filter((t) => t.name).map((t) => `- ${t.name}: ${t.hours || 0} hrs/week × ${t.people || 1} people`).join('\n') || '- [task]: [hours] hrs/week × [people]'}
Staff cost is about ${rate ? money(n(rate), c) : '[rate]'} per hour, roughly ${total ? moneyShort(total, c) : '[amount]'} a month in total.

For each task, tell me: can AI or simple automation take it over (fully, partly, or not yet)? Which tool would you use? Where must a person still approve? Rank them by money saved per hour of setup. Be honest about what will not work.`} />
    </div>
  );
}

// ---------- Margin & markup ----------
export function MarginMarkup() {
  const { currency: c } = usePrefs();
  const [cost, setCost] = useState(''); const [mode, setMode] = useState<'price' | 'margin' | 'markup'>('price'); const [val, setVal] = useState(''); const [gst, setGst] = useState('0');
  const [sample, setSample] = useState(false);
  const C = n(cost), v = n(val);
  const price = mode === 'price' ? v : mode === 'margin' ? (v < 100 ? C / (1 - v / 100) : NaN) : C * (1 + v / 100);
  const profit = price - C;
  const margin = (profit / price) * 100, markup = (profit / C) * 100;
  const ok = C > 0 && v > 0 && isFinite(price);
  return (
    <div>
      <SampleBtn onClick={() => { setCost('800'); setMode('markup'); setVal('25'); setGst('18'); setSample(true); }} />
      {sample && <SampleNote />}
      <div className="card mt-2 grid gap-3 sm:grid-cols-2">
        <NumField label={`Cost per unit (${c}, before GST)`} value={cost} onChange={(x) => { setCost(x); setSample(false); }} />
        <label className="block"><span className="label">I know the…</span>
          <select className="input" value={mode} onChange={(e) => setMode(e.target.value as typeof mode)}>
            <option value="price">Selling price</option><option value="margin">Target margin %</option><option value="markup">Target markup %</option>
          </select></label>
        <NumField label={mode === 'price' ? `Selling price (${c}, before GST)` : mode === 'margin' ? 'Target margin' : 'Target markup'} value={val} onChange={setVal} suffix={mode === 'price' ? undefined : '%'} />
        <label className="block"><span className="label">GST on the sale</span>
          <select className="input" value={gst} onChange={(e) => setGst(e.target.value)}>{GST_RATES.map((g) => <option key={g} value={g}>{g}%</option>)}</select></label>
      </div>
      {ok && (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5" data-testid="result">
          <Stat label="Selling price" value={money(price, c, 2)} />
          <Stat label="Profit per unit" value={money(profit, c, 2)} tone={profit >= 0 ? 'good' : 'warn'} />
          <Stat label="Margin" value={pct(margin, 1)} />
          <Stat label="Markup" value={pct(markup, 1)} />
          <Stat label="Customer pays (with GST)" value={money(price * (1 + n(gst) / 100), c, 2)} />
        </div>
      )}
      <PromptBlock prompt={`I sell [product] at ${ok ? money(price, c, 2) : '[price]'} before GST. It costs me ${C ? money(C, c, 2) : '[cost]'}, so my margin is ${ok ? pct(margin, 1) : '[x%]'} and markup ${ok ? pct(markup, 1) : '[y%]'}.
Act as a pricing adviser for a growing business. 1) Is this margin healthy for my type of business? 2) Give me three ways to lift margin without losing customers (bundles, minimum order, payment terms, etc.). 3) Draft a short, honest message to tell regular customers about a small price increase. I will decide what to use.`} />
    </div>
  );
}

// ---------- Break-even ----------
export function BreakEven() {
  const { currency: c } = usePrefs();
  const [fixed, setFixed] = useState(''); const [price, setPrice] = useState(''); const [vc, setVc] = useState(''); const [sample, setSample] = useState(false);
  const contrib = n(price) - n(vc);
  const units = contrib > 0 ? n(fixed) / contrib : NaN;
  const ok = n(fixed) > 0 && n(price) > 0;
  return (
    <div>
      <SampleBtn onClick={() => { setFixed('350000'); setPrice('1200'); setVc('780'); setSample(true); }} />
      {sample && <SampleNote />}
      <div className="card mt-2 grid gap-3 sm:grid-cols-3">
        <NumField label={`Fixed costs per month (${c})`} value={fixed} onChange={(x) => { setFixed(x); setSample(false); }} hint="Rent, salaries, EMIs, software." />
        <NumField label={`Price per unit (${c})`} value={price} onChange={setPrice} />
        <NumField label={`Variable cost per unit (${c})`} value={vc} onChange={setVc} hint="Material, packing, delivery, commission." />
      </div>
      {ok && (
        <div className="mt-4 space-y-3" data-testid="result">
          {contrib <= 0 ? <p className="card text-[#A8461F]">Each sale loses money: the price is not above the variable cost.</p> : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Stat label="Earned per unit after variable cost" value={money(contrib, c, 2)} />
              <Stat label="Units to break even / month" value={Math.ceil(units).toLocaleString('en-IN')} tone="warn" />
              <Stat label="Sales to break even / month" value={moneyShort(units * n(price), c)} />
              <Stat label="Units per working day (26)" value={(units / 26).toFixed(1)} />
            </div>
          )}
        </div>
      )}
      <PromptBlock prompt={`My business has fixed costs of ${n(fixed) ? money(n(fixed), c) : '[fixed]'} a month. I sell at ${n(price) ? money(n(price), c) : '[price]'} per unit with a variable cost of ${n(vc) ? money(n(vc), c) : '[variable]'}, so I need about ${ok && contrib > 0 ? Math.ceil(units).toLocaleString('en-IN') : '[n]'} units a month to break even.
Help me lower that number. Give me 5 specific ideas across price, variable cost and fixed cost, with the new break-even for each, and which one you would try first. I will check the numbers myself.`} />
    </div>
  );
}
