'use client';

import { useState } from 'react';
import { gaEvent } from '../../Analytics';
import { downloadBytes } from '../_kit/lib/download';
import { money, parseAmount } from '../_kit/lib/format';
import { buildXlsx } from '../_kit/lib/gstreco/xlsx';
import { buildMis, type Comment, type Kpi, type MisInput } from './mis';

const FIELDS: { key: keyof Omit<MisInput, 'month'>; label: string; required?: boolean }[] = [
  { key: 'sales', label: 'Sales', required: true },
  { key: 'salesTarget', label: 'Sales target' },
  { key: 'salesLastMonth', label: 'Sales last month' },
  { key: 'salesLastYear', label: 'Sales same month last year' },
  { key: 'cogs', label: 'Cost of goods sold', required: true },
  { key: 'expenses', label: 'Operating expenses', required: true },
  { key: 'expenseBudget', label: 'Expense budget' },
  { key: 'interest', label: 'Interest' },
  { key: 'cashBank', label: 'Cash and bank', required: true },
  { key: 'receivables', label: 'Receivables', required: true },
  { key: 'overdue60', label: 'Of which overdue 60+ days' },
  { key: 'payables', label: 'Payables', required: true },
  { key: 'payablesDue15', label: 'Of which due in next 15 days' },
  { key: 'stock', label: 'Closing stock', required: true },
  { key: 'top5Sales', label: 'Sales to top 5 customers' },
];

type AmountKey = typeof FIELDS[number]['key'];

/** Same figures as scripts/monthly-mis-check.ts, so the sample and the check agree. */
const SAMPLE: Partial<Record<AmountKey, number>> = {
  sales: 3000000,
  salesTarget: 3500000,
  salesLastMonth: 2800000,
  cogs: 2100000,
  expenses: 650000,
  expenseBudget: 600000,
  cashBank: 900000,
  receivables: 4500000,
  overdue60: 1200000,
  payables: 1400000,
  payablesDue15: 1000000,
  stock: 2800000,
  top5Sales: 1700000,
};

const NEED: Record<string, string> = {
  sales: 'sales',
  vsTarget: 'sales target',
  vsLast: 'sales last month',
  vsLy: 'sales same month last year',
  gm: 'sales',
  exp: 'expense budget',
  op: 'sales, cost of goods sold and operating expenses',
  npm: 'sales',
  cash: 'cash and bank',
  cashDays: 'cost of goods sold and operating expenses',
  debtorDays: 'sales',
  overdue: 'receivables overdue 60+ days',
  stockDays: 'cost of goods sold',
  creditorDays: 'cost of goods sold',
  cycle: 'sales, cost of goods sold, receivables, stock and payables',
  top5: 'sales to the top 5 customers',
};

const FLAG_WORD = { good: 'Good', watch: 'Watch', act: 'Act' } as const;

function lastMonthName(now = new Date()): string {
  const d = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${months[d.getMonth()]} ${d.getFullYear()}`;
}

function emptyAmounts(): Record<AmountKey, string> {
  return Object.fromEntries(FIELDS.map(field => [field.key, ''])) as Record<AmountKey, string>;
}

function formatTyping(raw: string): string {
  const cleaned = raw.replace(/₹/g, '').replace(/,/g, '').trim();
  if (!cleaned || cleaned === '-') return cleaned;
  const neg = cleaned.startsWith('-');
  const body = neg ? cleaned.slice(1) : cleaned;
  if (!/^\d*\.?\d*$/.test(body)) return raw;
  const [intPart, frac] = body.split('.');
  const grouped = intPart ? Number(intPart).toLocaleString('en-IN') : '';
  const tail = body.includes('.') ? `.${frac ?? ''}` : '';
  return `${neg ? '-' : ''}${grouped}${tail}`;
}

function readAmount(raw: string): number | undefined {
  if (!raw.trim()) return undefined;
  const n = parseAmount(raw);
  return Number.isFinite(n) ? n : undefined;
}

function showKpi(kpi: Kpi): string {
  if (kpi.value == null) return '–';
  if (kpi.unit === '₹') return money(kpi.value, 'INR');
  if (kpi.unit === '%') return `${kpi.value.toFixed(1)}%`;
  return `${Math.round(kpi.value)} days`;
}

function fileSlug(month: string): string {
  const slug = month.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return slug || 'month';
}

/** Helvetica has no rupee sign. Keep the PDF in characters it can draw. */
function pdfSafe(value: string): string {
  return value.replaceAll('₹', 'Rs ').replaceAll('\u2212', '-');
}

export default function MisBuilder() {
  const [month, setMonth] = useState(lastMonthName);
  const [amounts, setAmounts] = useState<Record<AmountKey, string>>(emptyAmounts);
  const [owners, setOwners] = useState<Record<string, string>>({});
  const [dates, setDates] = useState<Record<string, string>>({});

  function setAmount(key: AmountKey, raw: string) {
    setAmounts(current => ({ ...current, [key]: formatTyping(raw) }));
  }

  function fillSample() {
    const next = emptyAmounts();
    for (const field of FIELDS) {
      const value = SAMPLE[field.key];
      if (value == null) continue;
      next[field.key] = formatTyping(String(value));
    }
    setMonth('November 2026');
    setAmounts(next);
    gaEvent('tool_used', { tool: 'monthly-mis-builder' });
  }

  const missing = FIELDS.filter(field => field.required && readAmount(amounts[field.key]) === undefined);
  const invalid = FIELDS.filter(field => amounts[field.key].trim() && readAmount(amounts[field.key]) === undefined);
  const input: MisInput | null = missing.length || invalid.length ? null : {
    month: month.trim() || lastMonthName(),
    sales: readAmount(amounts.sales) ?? 0,
    cogs: readAmount(amounts.cogs) ?? 0,
    expenses: readAmount(amounts.expenses) ?? 0,
    cashBank: readAmount(amounts.cashBank) ?? 0,
    receivables: readAmount(amounts.receivables) ?? 0,
    payables: readAmount(amounts.payables) ?? 0,
    stock: readAmount(amounts.stock) ?? 0,
    salesTarget: readAmount(amounts.salesTarget),
    salesLastMonth: readAmount(amounts.salesLastMonth),
    salesLastYear: readAmount(amounts.salesLastYear),
    expenseBudget: readAmount(amounts.expenseBudget),
    interest: readAmount(amounts.interest),
    overdue60: readAmount(amounts.overdue60),
    payablesDue15: readAmount(amounts.payablesDue15),
    top5Sales: readAmount(amounts.top5Sales),
  };
  const result = input ? buildMis(input) : null;
  const label = month.trim() || lastMonthName();

  function actionLine(comment: Comment): string {
    if (!comment.action) return '';
    const owner = owners[comment.rule]?.trim();
    const date = dates[comment.rule]?.trim();
    const extra = [owner ? `Owner: ${owner}` : '', date ? `Date: ${date}` : ''].filter(Boolean).join(', ');
    return extra ? `${comment.action} (${extra})` : comment.action;
  }

  function downloadExcel() {
    if (!result || !input) return;
    const bytes = buildXlsx([
      {
        name: 'MIS',
        widths: [42, 16, 10, 12, 48],
        rows: [
          ['Label', 'Value', 'Unit', 'Flag', 'Note'],
          ...result.kpis.map(kpi => [kpi.label, kpi.value, kpi.unit, kpi.flag ? FLAG_WORD[kpi.flag] : '', kpi.note ?? '']),
        ],
      },
      {
        name: 'Inputs',
        widths: [36, 20],
        rows: [
          ['Field', 'Value'],
          ['Month', input.month],
          ...FIELDS.map(field => [field.label, readAmount(amounts[field.key]) ?? '']),
        ],
      },
      {
        name: 'Comments',
        widths: [32, 72, 72],
        rows: [
          ['Rule', 'Comment', 'Action'],
          ...result.comments.map(comment => [comment.rule, comment.text, actionLine(comment)]),
        ],
      },
    ]);
    downloadBytes(`monthly-mis-${fileSlug(label)}.xlsx`, bytes, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    gaEvent('file_downloaded', { tool: 'monthly-mis-builder', format: 'xlsx' });
  }

  async function downloadPdf() {
    if (!result) return;
    const { buildLetterPdf } = await import('../_kit/lib/pdf');
    const bytes = await buildLetterPdf({
      title: pdfSafe(`Monthly MIS — ${label}`),
      subtitle: 'Figures typed into the free Monthly MIS builder. Nothing was uploaded.',
      tables: [
        {
          title: 'KPIs',
          headers: ['KPI', 'Value', 'Flag', 'Note'],
          rows: result.kpis.map(kpi => [pdfSafe(kpi.label), pdfSafe(showKpi(kpi)), kpi.flag ? FLAG_WORD[kpi.flag] : '', pdfSafe(kpi.note ?? '')]),
        },
        {
          title: 'Comments',
          headers: ['Rule', 'Comment'],
          rows: result.comments.map(comment => [pdfSafe(comment.rule), pdfSafe(comment.text)]),
        },
        {
          title: 'Actions',
          headers: ['Action', 'Owner', 'Date'],
          rows: result.actions.map(action => [pdfSafe(action.action ?? ''), pdfSafe(owners[action.rule] ?? ''), pdfSafe(dates[action.rule] ?? '')]),
        },
      ],
    });
    downloadBytes(`monthly-mis-${fileSlug(label)}.pdf`, bytes, 'application/pdf');
    gaEvent('file_downloaded', { tool: 'monthly-mis-builder', format: 'pdf' });
  }

  return (
    <div className="ba">
      <p className="ba-privacy">The calculation runs in this browser. Nothing you type is sent, unless you download the file yourself.</p>
      <div className="ba-grid cols-2">
        <form className="ba-card" aria-labelledby="mis-input-title" onSubmit={event => event.preventDefault()}>
          <h2 id="mis-input-title">Numbers from Tally</h2>
          <p className="ba-note">Amounts in ₹. Fields marked * are required. <button type="button" className="ba-textlink" onClick={fillSample}>Fill sample figures</button></p>
          <div className="ba-grid">
            <label>
              Month
              <input value={month} onChange={event => setMonth(event.target.value)} />
            </label>
            {FIELDS.map(field => {
              const bad = amounts[field.key].trim() && readAmount(amounts[field.key]) === undefined;
              return (
                <label key={field.key}>
                  {field.label}{field.required ? ' *' : ''}
                  <input
                    inputMode="decimal"
                    value={amounts[field.key]}
                    onChange={event => setAmount(field.key, event.target.value)}
                    aria-required={field.required || undefined}
                    aria-invalid={bad || undefined}
                  />
                  {bad && <span className="ba-error">Enter a number.</span>}
                </label>
              );
            })}
          </div>
        </form>

        <div>
          <section className="ba-card" aria-live="polite" aria-labelledby="mis-result-title">
            <h2 id="mis-result-title">This month’s MIS</h2>
            {!result && <p className="ba-note">{missing.length ? `Add ${missing.map(field => field.label.toLowerCase()).join(', ')} to see the MIS.` : 'Fix the numbers marked above to see the MIS.'}</p>}
            {result && (
              <>
                <div className="ba-kpis">
                  {result.kpis.map(kpi => (
                    <article className="ba-kpi" key={kpi.id}>
                      <p className="ba-kicker">{kpi.label}</p>
                      <b>{showKpi(kpi)}</b>
                      {kpi.value == null && <p className="ba-hint">add {NEED[kpi.id] ?? 'the missing figure'} to see this</p>}
                      {kpi.flag && <p className={`ba-flag ba-flag-${kpi.flag}`}>{FLAG_WORD[kpi.flag]}</p>}
                      {kpi.note && <p className="ba-hint">{kpi.note}</p>}
                    </article>
                  ))}
                </div>
                <h3>Comments</h3>
                {result.comments.length === 0 && <p className="ba-note">No rule fired for these numbers.</p>}
                <ul>
                  {result.comments.map(comment => (
                    <li key={comment.rule}><strong>{comment.rule}.</strong> {comment.text}</li>
                  ))}
                </ul>
                <h3>Three actions</h3>
                {result.actions.length === 0 && <p className="ba-note">No action from these rules.</p>}
                <ol>
                  {result.actions.map(action => (
                    <li key={action.rule}>
                      <p><strong>{action.rule}.</strong> {action.action}</p>
                      <div className="ba-grid">
                        <label>
                          Owner
                          <input value={owners[action.rule] ?? ''} onChange={event => setOwners(current => ({ ...current, [action.rule]: event.target.value }))} />
                        </label>
                        <label>
                          Date
                          <input type="date" value={dates[action.rule] ?? ''} onChange={event => setDates(current => ({ ...current, [action.rule]: event.target.value }))} />
                        </label>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="ba-actions">
                  <button type="button" className="ba-btn" onClick={downloadExcel}>Download Excel</button>
                  <button type="button" className="ba-ghost" onClick={() => void downloadPdf()}>Download PDF</button>
                </div>
              </>
            )}
          </section>
          <aside className="ba-enquiry">
            <p><a href="/products/growth-intelligence">Want this every Monday, straight from Tally? → Growth Intelligence (a Virtual CVO for Tally)</a></p>
          </aside>
        </div>
      </div>
    </div>
  );
}
