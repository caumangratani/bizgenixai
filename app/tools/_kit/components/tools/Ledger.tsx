'use client';
import { useMemo, useState } from 'react';
import { FileDrop } from '../FileDrop';
import { PromptBlock } from '../PromptBlock';
import { SampleNote, Stat } from '../ToolShell';
import { usePrefs } from '../Prefs';
import { parseCsvText, guessColumn, toCsv, downloadText, type Table } from '@/app/tools/_kit/lib/csv';
import { parseAmount, parseDate, daysBetween, addDays, today, isoDate, fmtDate, money, moneyShort, pct, type CurrencyCode } from '@/app/tools/_kit/lib/format';
import { sampleReceivablesCsv } from '@/app/tools/_kit/lib/samples';

type Bill = { party: string; invoice: string; date: Date | null; due: Date; amount: number; phone: string; daysLate: number };
const BUCKETS = ['Not due', '1–30', '31–60', '61–90', '90+'] as const;
const bucketOf = (d: number) => (d <= 0 ? 0 : d <= 30 ? 1 : d <= 60 ? 2 : d <= 90 ? 3 : 4);

const FIELDS = [
  { key: 'party', label: 'Party / customer', keys: ["party's name", 'party name', 'party', 'customer name', 'customer', 'client', 'debtor', 'ledger', 'name'], required: true },
  { key: 'invoice', label: 'Invoice / ref no.', keys: ['ref. no.', 'ref no', 'invoice no', 'invoice number', 'bill no', 'voucher no', 'invoice', 'bill', 'ref'], required: false },
  { key: 'date', label: 'Invoice date', keys: ['invoice date', 'bill date', 'voucher date', 'date'], required: false },
  { key: 'due', label: 'Due date', keys: ['due on', 'due date', 'due'], required: false },
  { key: 'amount', label: 'Pending amount', keys: ['pending amount', 'pending', 'outstanding', 'balance due', 'balance', 'amount due', 'amount'], required: true },
  { key: 'phone', label: 'Phone (optional)', keys: ['whatsapp', 'mobile', 'phone', 'contact'], required: false },
] as const;
type FieldKey = (typeof FIELDS)[number]['key'];

function useLedger() {
  const [table, setTable] = useState<Table | null>(null);
  const [isSample, setIsSample] = useState(false);
  const [map, setMap] = useState<Record<FieldKey, string>>({ party: '', invoice: '', date: '', due: '', amount: '', phone: '' });
  const [asOf, setAsOf] = useState(isoDate(today()));
  const [creditDays, setCreditDays] = useState(30);
  const [fileName, setFileName] = useState('');

  const load = (text: string, name: string, sample = false) => {
    const t = parseCsvText(text);
    setTable(t); setIsSample(sample); setFileName(name);
    const m = {} as Record<FieldKey, string>;
    for (const f of FIELDS) m[f.key] = guessColumn(t.headers, [...f.keys]);
    // don't let the same column fill two roles
    if (m.date && m.date === m.due) m.date = '';
    setMap(m);
  };

  const result = useMemo(() => {
    if (!table || !map.party || !map.amount) return null;
    const ref = parseDate(asOf) ?? today();
    const bills: Bill[] = [];
    let skipped = 0;
    for (const r of table.rows) {
      const party = (r[map.party] ?? '').trim();
      const amount = parseAmount(r[map.amount]);
      if (!party || !isFinite(amount) || amount === 0 || /^(total|grand total)/i.test(party)) { skipped++; continue; }
      const date = map.date ? parseDate(r[map.date]) : null;
      let due = map.due ? parseDate(r[map.due]) : null;
      if (!due && date) due = addDays(date, creditDays);
      if (!due) { skipped++; continue; }
      bills.push({ party, invoice: map.invoice ? (r[map.invoice] ?? '').trim() : '', date, due, amount, phone: map.phone ? (r[map.phone] ?? '').trim() : '', daysLate: daysBetween(due, ref) });
    }
    return { bills, skipped, ref };
  }, [table, map, asOf, creditDays]);

  const ui = (
    <div className="space-y-4">
      <FileDrop onText={(t, n) => load(t, n, n.startsWith('sample-'))} onSample={() => load(sampleReceivablesCsv(), 'sample-receivables.csv', true)} />
      {table && (
        <div className="card">
          <p className="text-sm">
            <span className="font-semibold">{fileName}</span> · {table.rows.length} rows read. Check the matched columns:
          </p>
          {isSample && <SampleNote />}
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {FIELDS.map((f) => (
              <label key={f.key} className="block">
                <span className="label">{f.label}{f.required && ' *'}</span>
                <select className="input" value={map[f.key]} onChange={(e) => setMap({ ...map, [f.key]: e.target.value })}>
                  <option value="">(none)</option>
                  {table.headers.map((h) => <option key={h} value={h}>{h}</option>)}
                </select>
              </label>
            ))}
            <label className="block">
              <span className="label">Count days up to</span>
              <input type="date" className="input" value={asOf} onChange={(e) => setAsOf(e.target.value)} />
            </label>
            {!map.due && (
              <label className="block">
                <span className="label">Credit days (no due-date column)</span>
                <input type="number" min={0} className="input" value={creditDays} onChange={(e) => setCreditDays(+e.target.value || 0)} />
              </label>
            )}
          </div>
          {(!map.party || !map.amount) && <p className="mt-2 text-sm text-[#A8461F]">Pick the party and pending-amount columns to continue.</p>}
          {result && result.skipped > 0 && <p className="hint mt-2">{result.skipped} rows skipped (blank, total lines, or no date we could read).</p>}
        </div>
      )}
    </div>
  );
  return { ui, result, isSample };
}

function byParty(bills: Bill[]) {
  const m = new Map<string, { party: string; total: number; b: number[]; bills: Bill[]; phone: string }>();
  for (const x of bills) {
    const e = m.get(x.party) ?? { party: x.party, total: 0, b: [0, 0, 0, 0, 0], bills: [], phone: '' };
    e.total += x.amount; e.b[bucketOf(x.daysLate)] += x.amount; e.bills.push(x); if (x.phone) e.phone = x.phone;
    m.set(x.party, e);
  }
  return [...m.values()].sort((a, b) => b.total - a.total);
}

function MaskToggle({ mask, setMask }: { mask: boolean; setMask: (v: boolean) => void }) {
  return (
    <label className="mt-6 flex items-center gap-2 text-sm">
      <input type="checkbox" checked={mask} onChange={(e) => setMask(e.target.checked)} className="h-4 w-4 accent-[#3A8A62]" />
      Hide customer names in the AI prompt (shows Party 1, Party 2…)
    </label>
  );
}

// ---------------- Receivables aging ----------------
export function ReceivablesAging() {
  const { ui, result } = useLedger();
  const { currency: c } = usePrefs();
  const [mask, setMask] = useState(true);
  const parties = useMemo(() => (result ? byParty(result.bills) : []), [result]);
  const totals = useMemo(() => {
    const b = [0, 0, 0, 0, 0];
    for (const p of parties) p.b.forEach((v, i) => (b[i] += v));
    return { b, all: b.reduce((s, v) => s + v, 0) };
  }, [parties]);
  const overdue = totals.all - totals.b[0];
  const max = Math.max(...totals.b, 1);

  const prompt = result ? agingPrompt(parties, totals, c, mask) : '';
  const csv = () => downloadText('receivables-aging.csv', toCsv([['Party', ...BUCKETS, 'Total'], ...parties.map((p) => [p.party, ...p.b.map((v) => v.toFixed(2)), p.total.toFixed(2)]), ['Total', ...totals.b.map((v) => v.toFixed(2)), totals.all.toFixed(2)]]));

  return (
    <div>
      {ui}
      {result && parties.length > 0 && (
        <div className="mt-6 space-y-4" data-testid="result">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Total receivable" value={moneyShort(totals.all, c)} />
            <Stat label="Overdue" value={moneyShort(overdue, c)} tone="warn" />
            <Stat label="Over 90 days" value={moneyShort(totals.b[4], c)} tone="warn" />
            <Stat label="Overdue share" value={pct((overdue / totals.all) * 100)} />
          </div>
          <div className="card">
            <h3 className="font-semibold">Where your money is stuck (days past due)</h3>
            <div className="mt-3 space-y-2">
              {BUCKETS.map((b, i) => (
                <div key={b} className="flex items-center gap-2 text-sm">
                  <span className="w-16 shrink-0 text-muted">{b}</span>
                  <div className="h-5 flex-1 rounded bg-sangam-50">
                    <div className={`h-5 rounded ${i === 0 ? 'bg-sangam-100' : i >= 3 ? 'bg-[#C77B4A]' : 'bg-sangam'}`} style={{ width: `${(totals.b[i] / max) * 100}%` }} />
                  </div>
                  <span className="w-24 shrink-0 text-right tabular-nums">{moneyShort(totals.b[i], c)}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card overflow-x-auto">
            <div className="mb-2 flex items-center justify-between gap-2">
              <h3 className="font-semibold">Aging by party</h3>
              <button className="btn-ghost" onClick={csv}>Download CSV</button>
            </div>
            <table className="tbl min-w-[640px]">
              <thead><tr><th>Party</th>{BUCKETS.map((b) => <th key={b} className="num">{b}</th>)}<th className="num">Total</th></tr></thead>
              <tbody>
                {parties.map((p) => (
                  <tr key={p.party}><td>{p.party}</td>{p.b.map((v, i) => <td key={i} className={`num ${i >= 3 && v > 0 ? 'font-semibold text-[#A8461F]' : ''}`}>{v ? money(v, c) : '–'}</td>)}<td className="num font-semibold">{money(p.total, c)}</td></tr>
                ))}
                <tr className="font-bold"><td>Total</td>{totals.b.map((v, i) => <td key={i} className="num">{money(v, c)}</td>)}<td className="num">{money(totals.all, c)}</td></tr>
              </tbody>
            </table>
          </div>
          <MaskToggle mask={mask} setMask={setMask} />
          <PromptBlock prompt={prompt} />
        </div>
      )}
      {!result && <PromptBlock prompt={GENERIC_AGING_PROMPT} note="Load your file (or the sample) and this prompt fills in with your summary." />}
    </div>
  );
}

const GENERIC_AGING_PROMPT = `You are my credit controller. I run a business and these customers owe me money.
[Paste your aging summary: party, amount, days overdue]

1. Rank who to chase first this week and why.
2. For the top 5, write a short, polite WhatsApp message each, with the amount and a request for a payment date.
3. Tell me which accounts look risky enough to pause new credit.
Keep it practical. I will check every message before it is sent.`;

function agingPrompt(parties: ReturnType<typeof byParty>, totals: { b: number[]; all: number }, c: CurrencyCode, mask: boolean) {
  const name = (i: number, p: string) => (mask ? `Party ${i + 1}` : p);
  const lines = parties.slice(0, 15).map((p, i) => `- ${name(i, p.party)}: total ${money(p.total, c)}; ${BUCKETS.map((b, j) => (p.b[j] ? `${b}: ${money(p.b[j], c)}` : '')).filter(Boolean).join(', ')}`);
  return `You are my credit controller. I run a business. Here is my receivables aging (days past due date), in ${c}:
Total receivable: ${money(totals.all, c)}. Overdue: ${money(totals.all - totals.b[0], c)}. Over 90 days: ${money(totals.b[4], c)}.
${lines.join('\n')}${parties.length > 15 ? `\n(+${parties.length - 15} smaller parties)` : ''}

1. Rank who I should chase first this week, and why (amount × days late).
2. For the top 5, write one short, polite WhatsApp message each that states the amount and asks for a payment date.
3. Point out any account where I should pause new credit, and say what would change your mind.
4. Suggest one change to my credit terms or follow-up process to stop this building up again.
Keep it practical and plain. I will check every message before it is sent.`;
}

// ---------------- Chase list ----------------
function waLink(phone: string, text: string, c: CurrencyCode) {
  let d = phone.replace(/\D/g, '');
  if (d.length === 10 && c === 'INR') d = '91' + d;
  return `https://wa.me/${d}?text=${encodeURIComponent(text)}`;
}
export function ChaseList() {
  const { ui, result } = useLedger();
  const { currency: c } = usePrefs();
  const [mask, setMask] = useState(true);
  const list = useMemo(() => {
    if (!result) return [];
    return byParty(result.bills.filter((b) => b.daysLate > 0))
      .map((p) => {
        const oldest = Math.max(...p.bills.map((b) => b.daysLate));
        const score = p.bills.reduce((s, b) => s + b.amount * b.daysLate, 0);
        const invs = p.bills.map((b) => b.invoice).filter(Boolean);
        const msg = `Hello ${p.party.replace(/\s*\(sample\)/, '')} team, this is a gentle reminder that ${p.bills.length > 1 ? `${p.bills.length} invoices` : 'invoice'}${invs.length ? ` ${invs.join(', ')}` : ''} for ${money(p.total, c)} ${p.bills.length > 1 ? 'are' : 'is'} now overdue, the oldest by ${oldest} days. Could you please share the date we can expect payment? Thank you.`;
        return { ...p, oldest, score, msg };
      })
      .sort((a, b) => b.score - a.score);
  }, [result, c]);
  const totalOver = list.reduce((s, p) => s + p.total, 0);
  const csv = () => downloadText('overdue-chase-list.csv', toCsv([['Rank', 'Party', 'Overdue amount', 'Oldest days late', 'Invoices', 'Message'], ...list.map((p, i) => [i + 1, p.party, p.total.toFixed(2), p.oldest, p.bills.length, p.msg])]));
  const prompt = list.length
    ? `I run a business. These customers are overdue (amounts in ${c}), ranked by amount × days late:
${list.slice(0, 12).map((p, i) => `${i + 1}. ${mask ? `Party ${i + 1}` : p.party}: ${money(p.total, c)} overdue, oldest ${p.oldest} days, ${p.bills.length} invoice(s)`).join('\n')}

Plan my collections week. For each of the top 5: call or message first, what to say in two lines, and what to do if they do not reply in 3 days. Then write one firm-but-polite final reminder I can reuse. I will approve every message before it goes out.`
    : GENERIC_AGING_PROMPT;
  return (
    <div>
      {ui}
      {result && (
        <div className="mt-6 space-y-4" data-testid="result">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Stat label="Parties overdue" value={String(list.length)} tone="warn" />
            <Stat label="Overdue total" value={moneyShort(totalOver, c)} tone="warn" />
            <Stat label="Call first" value={list[0] ? (mask ? 'Party 1' : list[0].party).slice(0, 22) : '–'} />
          </div>
          <div className="flex justify-end"><button className="btn-ghost" onClick={csv}>Download CSV</button></div>
          <ol className="space-y-3">
            {list.map((p, i) => (
              <li key={p.party} className="card" data-testid="chase-item">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-semibold"><span className="mr-2 text-sangam">#{i + 1}</span>{p.party}</p>
                  <p className="tabular-nums font-bold text-[#A8461F]">{money(p.total, c)}</p>
                </div>
                <p className="hint">Oldest {p.oldest} days late · {p.bills.length} invoice(s) · {i < 3 ? 'Call today' : 'Message this week'}</p>
                <p className="mt-2 rounded-lg bg-sangam-50 p-2 text-sm">{p.msg}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <a className="btn-primary" href={p.phone ? waLink(p.phone, p.msg, c) : `https://wa.me/?text=${encodeURIComponent(p.msg)}`} target="_blank" rel="noopener" data-testid="wa-link">
                    {p.phone ? 'Open in WhatsApp' : 'Open in WhatsApp (pick contact)'}
                  </a>
                </div>
              </li>
            ))}
          </ol>
          {list.length === 0 && <p className="card">Nothing is overdue as of {fmtDate(result.ref)}. Good.</p>}
          <MaskToggle mask={mask} setMask={setMask} />
        </div>
      )}
      <PromptBlock prompt={prompt} />
    </div>
  );
}

// ---------------- Top debtors ----------------
export function TopDebtors() {
  const { ui, result } = useLedger();
  const { currency: c } = usePrefs();
  const [mask, setMask] = useState(true);
  const parties = useMemo(() => (result ? byParty(result.bills) : []), [result]);
  const total = parties.reduce((s, p) => s + p.total, 0);
  const top3 = parties.slice(0, 3).reduce((s, p) => s + p.total, 0);
  const prompt = parties.length
    ? `I run a business. Here is who owes me money (in ${c}), largest first:
${parties.slice(0, 10).map((p, i) => `${i + 1}. ${mask ? `Party ${i + 1}` : p.party}: ${money(p.total, c)} (${pct((p.total / total) * 100, 1)} of total)`).join('\n')}
Top 3 together: ${pct((top3 / total) * 100, 1)} of what I am owed.

1. Is this concentration risky for a business like mine? Explain simply.
2. Suggest credit limits or terms for the top 3 that would not upset the relationship.
3. Draft a short note to my sales team on how to talk about payment terms with big customers.
I will review before acting.`
    : GENERIC_AGING_PROMPT;
  return (
    <div>
      {ui}
      {result && parties.length > 0 && (
        <div className="mt-6 space-y-4" data-testid="result">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Stat label="Total owed to you" value={moneyShort(total, c)} />
            <Stat label="Top 3 share" value={pct((top3 / total) * 100)} tone={top3 / total > 0.5 ? 'warn' : undefined} />
            <Stat label="Parties" value={String(parties.length)} />
          </div>
          <p className="card text-sm">
            If your top 3 customers pay 30 days late, <strong>{moneyShort(top3, c)}</strong> of cash arrives a month later than planned.
            {top3 / total > 0.5 && ' More than half your receivables sit with three customers.'}
          </p>
          <div className="card overflow-x-auto">
            <table className="tbl min-w-[520px]">
              <thead><tr><th>#</th><th>Party</th><th className="num">Owed</th><th className="num">Share</th><th className="num">Cumulative</th><th>Share bar</th></tr></thead>
              <tbody>
                {parties.map((p, i) => {
                  const cum = parties.slice(0, i + 1).reduce((sum, x) => sum + x.total, 0);
                  return (
                    <tr key={p.party}>
                      <td>{i + 1}</td><td>{p.party}</td><td className="num">{money(p.total, c)}</td>
                      <td className="num">{pct((p.total / total) * 100, 1)}</td><td className="num">{pct((cum / total) * 100, 0)}</td>
                      <td className="w-32"><div className="h-3 rounded bg-sangam-50"><div className="h-3 rounded bg-sangam" style={{ width: `${(p.total / parties[0].total) * 100}%` }} /></div></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <MaskToggle mask={mask} setMask={setMask} />
        </div>
      )}
      <PromptBlock prompt={prompt} />
    </div>
  );
}
