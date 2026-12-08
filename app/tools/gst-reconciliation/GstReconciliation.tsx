'use client';
// The GST reconciliation tool: GSTR-2B (portal Excel or JSON) against your purchase register (Tally export, Excel or CSV).
// Runs only in this browser tab. Files are read with FileReader and saved only on the visitor's device; nothing is uploaded.
import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Papa from 'papaparse';
import { SampleNote, Stat } from '@/app/tools/_kit/components/ToolShell';
import { downloadBlob, type Table } from '@/app/tools/_kit/lib/csv';
import { fileToCsvText } from '@/app/tools/_kit/lib/readfile';
import { fmtDate } from '@/app/tools/_kit/lib/format';
import { reconcile } from '@/app/tools/_kit/lib/gstreco/match';
import { docsFrom2bJson, docsFrom2bSheets, type Read2bResult } from '@/app/tools/_kit/lib/gstreco/read2b';
import { BOOKS_FIELDS, EMPTY_MAP, csvToTable, docsFromBooks, guessBooksMap, type BooksMap } from '@/app/tools/_kit/lib/gstreco/readBooks';
import { buildReport } from '@/app/tools/_kit/lib/gstreco/report';
import { SAMPLE_2B_JSON, SAMPLE_BOOKS_CSV } from '@/app/tools/_kit/lib/gstreco/sample';
import { periodYm } from '@/app/tools/_kit/lib/gstreco/normalise';
import { CATEGORIES, DEFAULT_OPTIONS, totalTax, type Category, type Doc, type ResultRow } from '@/app/tools/_kit/lib/gstreco/types';

const inr = (n: number) => `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
const inr2 = (n: number) => n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const MAX = 20 * 1024 * 1024;
const SHOW = 200;

type Loaded2b = { name: string; result: Read2bResult; table?: Table };

async function read2bFile(f: File): Promise<Loaded2b> {
  if (f.size > MAX) throw new Error('That file is over 20 MB. Download one month at a time.');
  if (/\.json$/i.test(f.name)) {
    let obj: unknown;
    try { obj = JSON.parse(await f.text()); } catch { throw new Error('That JSON file could not be read. Download it again from the GST portal.'); }
    return { name: f.name, result: docsFrom2bJson(obj) };
  }
  if (/\.xlsx$/i.test(f.name)) {
    const mod = await import('read-excel-file/browser');
    const readAll = (mod as unknown as { default: (file: File) => Promise<{ sheet: string; data: unknown[][] }[]> }).default;
    const sheets = await readAll(f);
    const result = docsFrom2bSheets(sheets.map((s) => ({ name: s.sheet, rows: s.data })));
    // Not the portal layout: offer column mapping on the first sheet.
    const table = result.docs.length ? undefined : csvToTable(Papa.unparse(sheets[0]?.data.map((r) => r.map((c) => (c == null ? '' : c instanceof Date ? c.toISOString().slice(0, 10) : String(c)))) ?? []));
    return { name: f.name, result, table };
  }
  if (/\.xls$/i.test(f.name)) throw new Error('This is an old Excel file (.xls). Save it as .xlsx or CSV, then try again.');
  const table = csvToTable(await f.text());
  const rows = [table.headers, ...table.rows.map((r) => table.headers.map((h) => r[h]))];
  const result = docsFrom2bSheets([{ name: f.name, rows }]);
  return { name: f.name, result, table: result.docs.length ? undefined : table };
}

function DropBox({ title, hint, accept, onFile, fileName, testId }: { title: string; hint: string; accept: string; onFile: (f: File) => void; fileName?: string; testId: string }) {
  const ref = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); const f = e.dataTransfer.files?.[0]; if (f) onFile(f); }}
      className={`rounded-2xl border-2 border-dashed p-4 text-center ${over ? 'border-sangam bg-sangam-50' : 'border-line bg-white'}`}
    >
      <p className="font-semibold">{title}</p>
      <p className="hint mt-1">{hint}</p>
      {fileName && <p className="mt-2 text-sm font-semibold text-sangam" data-testid={`${testId}-name`}>{fileName}</p>}
      <button type="button" className="btn-ghost mt-3" onClick={() => ref.current?.click()}>{fileName ? 'Choose another file' : 'Choose file'}</button>
      <input ref={ref} type="file" accept={accept} className="hidden" data-testid={testId} onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); e.target.value = ''; }} />
    </div>
  );
}

function MapFields({ table, map, setMap, title }: { table: Table; map: BooksMap; setMap: (m: BooksMap) => void; title: string }) {
  return (
    <div className="card">
      <p className="text-sm font-semibold">{title}</p>
      <p className="hint mt-1">We guessed the columns from their names. Fix any that are wrong. Tax and taxable value can add up several columns (hold Ctrl or ⌘ to pick more than one), as Tally puts each tax ledger in its own column.</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {BOOKS_FIELDS.map((f) => (
          <label key={f.key} className="block">
            <span className="label">{f.label}{f.required && ' *'}</span>
            {f.multi ? (
              <select multiple size={3} className="input" value={map[f.key] as string[]}
                onChange={(e) => setMap({ ...map, [f.key]: Array.from(e.target.selectedOptions).map((o) => o.value) })}>
                {table.headers.map((h) => <option key={h} value={h}>{h}</option>)}
              </select>
            ) : (
              <select className="input" value={map[f.key] as string} onChange={(e) => setMap({ ...map, [f.key]: e.target.value })}>
                <option value="">(none)</option>
                {table.headers.map((h) => <option key={h} value={h}>{h}</option>)}
              </select>
            )}
          </label>
        ))}
      </div>
      {(!map.gstin || !map.invNo) && <p className="mt-2 text-sm text-[#A8461F]">Pick the supplier GSTIN and supplier invoice number columns to continue.</p>}
    </div>
  );
}

function DocCell({ d }: { d?: Doc }) {
  if (!d) return <span className="text-muted">–</span>;
  return <span>{d.invNo}<br /><span className="hint">{fmtDate(d.invDate)}{d.docType !== 'INV' ? ` · ${d.docType === 'CN' ? 'credit note' : 'debit note'}` : ''}</span></span>;
}

export default function GstReconciliation() {
  const [g2b, setG2b] = useState<Loaded2b | null>(null);
  const [map2b, setMap2b] = useState<BooksMap>(EMPTY_MAP);
  const [books, setBooks] = useState<{ name: string; table: Table } | null>(null);
  const [mapB, setMapB] = useState<BooksMap>(EMPTY_MAP);
  const [isSample, setIsSample] = useState(false);
  const [err, setErr] = useState('');
  const [tolerance, setTolerance] = useState(DEFAULT_OPTIONS.tolerance);
  const [tolerancePct, setTolerancePct] = useState(DEFAULT_OPTIONS.tolerancePct);
  const [dateDays, setDateDays] = useState(DEFAULT_OPTIONS.dateDays);
  const [tab, setTab] = useState<Category | 'attention'>('attention');

  const on2b = async (f: File) => {
    setErr(''); setIsSample(false);
    try { const l = await read2bFile(f); setG2b(l); if (l.table) setMap2b(guessBooksMap(l.table.headers)); } catch (e) { setErr(e instanceof Error ? e.message : 'That file could not be read.'); }
  };
  const onBooks = async (f: File) => {
    setErr(''); setIsSample(false);
    if (f.size > MAX) { setErr('That file is over 20 MB. Export one month at a time.'); return; }
    try { const t = csvToTable(await fileToCsvText(f)); setBooks({ name: f.name, table: t }); setMapB(guessBooksMap(t.headers)); } catch (e) { setErr(e instanceof Error ? e.message : 'That file could not be read.'); }
  };
  const loadSample = () => {
    setErr('');
    setG2b({ name: 'sample-gstr-2b-oct-2026.json', result: docsFrom2bJson(SAMPLE_2B_JSON) });
    const t = csvToTable(SAMPLE_BOOKS_CSV);
    setBooks({ name: 'sample-purchase-register-oct-2026.csv', table: t });
    setMapB(guessBooksMap(t.headers));
    setIsSample(true); setTab('attention');
  };

  const docs2b = useMemo<Doc[]>(() => {
    if (!g2b) return [];
    if (g2b.result.docs.length) return g2b.result.docs;
    if (g2b.table && map2b.gstin && map2b.invNo) return docsFromBooks(g2b.table, map2b).docs.map((d) => ({ ...d, src: '2b' as const, sheet: g2b.name }));
    return [];
  }, [g2b, map2b]);
  const booksRead = useMemo(() => (books && mapB.gstin && mapB.invNo ? docsFromBooks(books.table, mapB) : null), [books, mapB]);
  const returnPeriod = g2b?.result.period ? periodYm(g2b.result.period) : undefined;
  const result = useMemo(() => (docs2b.length && booksRead?.docs.length ? reconcile(docs2b, booksRead.docs, { tolerance, tolerancePct, dateDays, returnPeriod }) : null), [docs2b, booksRead, tolerance, tolerancePct, dateDays, returnPeriod]);

  const shown: ResultRow[] = useMemo(() => {
    if (!result) return [];
    if (tab === 'attention') return result.rows.filter((r) => r.cat !== 'matched');
    return result.rows.filter((r) => r.cat === tab);
  }, [result, tab]);

  const download = () => {
    if (!result || !g2b || !books) return;
    const bytes = buildReport(result.rows, result.summary, { file2b: g2b.name, fileBooks: books.name, tolerance, dateDays });
    downloadBlob(`gst-reconciliation-${returnPeriod || 'report'}.xlsx`, new Blob([bytes as BlobPart], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <DropBox testId="file-2b" title="1. Your GSTR-2B" hint="Excel or JSON from the GST portal: Returns > GSTR-2B > Download." accept=".xlsx,.json,.csv" onFile={on2b} fileName={g2b?.name} />
        <DropBox testId="file-books" title="2. Your purchase register" hint="Excel or CSV. From TallyPrime: Purchase Register, export with Alt+E." accept=".xlsx,.csv,text/csv" onFile={onBooks} fileName={books?.name} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="btn-sample" onClick={loadSample} data-testid="load-sample">Load sample data</button>
        <p className="hint">Your files are read in this browser tab and saved only on your device. Nothing is uploaded.</p>
      </div>
      {isSample && <SampleNote />}
      {err && <p className="text-sm text-[#A8461F]" data-testid="error">{err}</p>}

      {g2b && (
        <div className="card text-sm" data-testid="info-2b">
          <p><span className="font-semibold">{g2b.name}</span>{g2b.result.gstin ? ` · GSTIN ${g2b.result.gstin}` : ''}{returnPeriod ? ` · period ${returnPeriod}` : ''} · {docs2b.length} documents read.</p>
          {g2b.result.info.length > 0 && (
            <p className="hint mt-1">Sheets: {g2b.result.info.map((i) => `${i.sheet} ${i.rows}${i.used ? '' : ' (not matched)'}`).join(' · ')}</p>
          )}
          {g2b.result.warnings.map((w) => <p key={w} className="mt-1 text-[#A8461F]">{w}</p>)}
        </div>
      )}
      {g2b?.table && <MapFields table={g2b.table} map={map2b} setMap={setMap2b} title="Match the columns of your GSTR-2B file" />}
      {books && <MapFields table={books.table} map={mapB} setMap={setMapB} title={`Match the columns of ${books.name} (${books.table.rows.length} rows)`} />}
      {booksRead && booksRead.skipped > 0 && <p className="hint">{booksRead.skipped} rows skipped in your books (blank, total lines, or no invoice number).</p>}

      {(g2b || books) && (
        <div className="card">
          <p className="text-sm font-semibold">Tolerance</p>
          <div className="mt-2 grid gap-3 sm:grid-cols-3">
            <label className="block"><span className="label">Rupee difference allowed per head</span>
              <input className="input" type="number" min={0} step="0.5" value={tolerance} onChange={(e) => setTolerance(Math.max(0, +e.target.value || 0))} data-testid="tol" /></label>
            <label className="block"><span className="label">Plus a percentage of the value</span>
              <input className="input" type="number" min={0} step="0.1" value={tolerancePct} onChange={(e) => setTolerancePct(Math.max(0, +e.target.value || 0))} /></label>
            <label className="block"><span className="label">Days the invoice dates may differ</span>
              <input className="input" type="number" min={0} value={dateDays} onChange={(e) => setDateDays(Math.max(0, Math.round(+e.target.value || 0)))} /></label>
          </div>
        </div>
      )}

      {result && (
        <div className="space-y-4" data-testid="results">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Stat label="ITC in your GSTR-2B" value={inr(result.summary.itcIn2bAvailable)} />
            <Stat label="ITC in your books" value={inr(result.summary.itcInBooks)} />
            <Stat label="ITC at risk" value={inr(result.summary.itcAtRisk)} tone={result.summary.itcAtRisk > 0 ? 'warn' : 'good'} />
            <Stat label="In 2B, not booked yet" value={inr(result.summary.itcNotBooked)} />
          </div>
          <p className="hint">ITC at risk is tax in your books that this GSTR-2B does not support: bills the supplier has not reported, lower values in the 2B, wrong GSTINs, duplicates, ITC marked not available, and credit notes you have not booked. Figures net off credit notes.</p>

          <div className="flex flex-wrap gap-2" role="tablist">
            <button type="button" role="tab" aria-selected={tab === 'attention'} className={tab === 'attention' ? 'btn-primary' : 'btn-ghost'} onClick={() => setTab('attention')}>
              Needs attention ({result.rows.filter((r) => r.cat !== 'matched').length})
            </button>
            {CATEGORIES.map((c) => (
              <button key={c.id} type="button" role="tab" aria-selected={tab === c.id} className={tab === c.id ? 'btn-primary' : 'btn-ghost'} onClick={() => setTab(c.id)} data-testid={`tab-${c.id}`}>
                {c.label} ({result.summary.counts[c.id]})
              </button>
            ))}
          </div>
          {tab !== 'attention' && <p className="hint">{CATEGORIES.find((c) => c.id === tab)?.help}</p>}

          <div className="overflow-x-auto rounded-xl border border-line bg-white">
            <table className="tbl">
              <thead><tr><th>Status</th><th>Supplier</th><th>Invoice in 2B</th><th>Invoice in books</th><th className="num">Tax in 2B</th><th className="num">Tax in books</th><th className="num">ITC at risk</th><th>What to check</th></tr></thead>
              <tbody>
                {shown.slice(0, SHOW).map((r, i) => {
                  const d = r.b2b ?? r.books!;
                  return (
                    <tr key={i}>
                      <td className="whitespace-nowrap">{CATEGORIES.find((c) => c.id === r.cat)?.label}</td>
                      <td>{d.name || '–'}<br /><span className="hint">{r.b2b?.gstin ?? r.books?.gstin}</span></td>
                      <td><DocCell d={r.b2b} /></td>
                      <td><DocCell d={r.books} /></td>
                      <td className="num">{r.b2b ? inr2(totalTax(r.b2b)) : '–'}</td>
                      <td className="num">{r.books ? inr2(totalTax(r.books)) : '–'}</td>
                      <td className="num">{r.itcAtRisk ? inr2(r.itcAtRisk) : '–'}</td>
                      <td className="min-w-[18rem]">{r.reasons.join(' ') || 'No difference.'}</td>
                    </tr>
                  );
                })}
                {!shown.length && <tr><td colSpan={8} className="text-muted">Nothing in this tab.</td></tr>}
              </tbody>
            </table>
          </div>
          {shown.length > SHOW && <p className="hint">Showing the first {SHOW} of {shown.length} rows. The Excel report has all of them.</p>}

          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-primary" onClick={download} data-testid="download">Download the Excel report</button>
          </div>

          <div className="card">
            <p className="kicker">Next step</p>
            <p className="mt-1 font-semibold">Want this checked every month without the downloads?</p>
            <p className="mt-1 text-sm">Bizgenix AI can build a custom AI workflow for a finance team that works in Tally, such as a monthly GST reconciliation that drafts supplier follow-ups for a person to approve.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link className="btn-primary" href="/contact?intent=custom#contact-form">Talk to Bizgenix AI</Link>
              <Link className="btn-ghost" href="/guides/gstr-2b-vs-purchase-register-reconciliation">Read the step-by-step guide</Link>
            </div>
          </div>
        </div>
      )}

      <p className="hint">This tool is a helper for checking your records. The returns filed on the GST portal and the law are the authority: confirm every difference with the invoice, your supplier and your tax adviser before you change a return.</p>
    </div>
  );
}
