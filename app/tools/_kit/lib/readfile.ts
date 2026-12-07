// Read a CSV or Excel file inside the browser and return CSV text whose first row is the header.
// Tally and other exports often put a company name and a period above the real header; we skip those lines.
import Papa from 'papaparse';
import { readFileText } from './csv';

export const DROP_KEY = 'tk.drop.v1';
export type Kind = 'receivables' | 'sales' | 'unknown';

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const cell = (v: unknown): string => (v == null ? '' : v instanceof Date ? iso(v) : String(v).trim());

/** Keep from the header row down. The header is the first of the top 20 rows with the most filled text cells. */
export function trimToHeader(rows: string[][]): string[][] {
  let best = 0, bestScore = -1;
  rows.slice(0, 20).forEach((r, i) => {
    const filled = r.filter((c) => c !== '' && !/^[-+]?[\d,.\s]+$/.test(c)).length;
    if (filled > bestScore) { bestScore = filled; best = i; }
  });
  return rows.slice(best).filter((r) => r.some((c) => c !== ''));
}

export async function fileToCsvText(f: File): Promise<string> {
  let rows: string[][];
  if (/\.xlsx$/i.test(f.name)) {
    const mod = await import('read-excel-file/browser');
    const read = (mod as unknown as { readSheet: (file: File) => Promise<unknown[][]> }).readSheet;
    rows = (await read(f)).map((r) => r.map(cell));
  } else if (/\.xls$/i.test(f.name)) {
    throw new Error('This is an old Excel file (.xls). Open it and use "Save as" .xlsx or CSV, then drop that.');
  } else {
    const res = Papa.parse<string[]>((await readFileText(f)).trim(), { skipEmptyLines: 'greedy' });
    rows = res.data.map((r) => r.map(cell));
  }
  const body = trimToHeader(rows);
  if (body.length < 2) throw new Error('That file has no rows we can read. It needs a header row and at least one line.');
  return Papa.unparse(body);
}

const has = (headers: string[], words: string[]) => headers.some((h) => words.some((w) => h.includes(w)));
/** Work out what a file is from its header names. */
export function detectKind(csvText: string): Kind {
  const first = Papa.parse<string[]>(csvText, { preview: 1 }).data[0] ?? [];
  const h = first.map((x) => String(x).toLowerCase());
  if (has(h, ['taxable', 'gst rate', 'tax rate', 'place of supply', 'gstin', 'igst', 'cgst'])) return 'sales';
  if (has(h, ['pending', 'outstanding', 'balance', 'due', 'overdue']) && has(h, ['party', 'customer', 'client', 'debtor', 'name', 'ledger'])) return 'receivables';
  return 'unknown';
}
export const KIND_TOOL: Record<Exclude<Kind, 'unknown'>, { slug: string; label: string }> = {
  receivables: { slug: 'overdue-chase-list', label: 'a list of who owes you money' },
  sales: { slug: 'sales-register-gst-summary', label: 'a sales register' },
};
export function stashDrop(text: string, name: string): boolean {
  try { sessionStorage.setItem(DROP_KEY, JSON.stringify({ text, name })); return true; } catch { return false; }
}
export function takeDrop(): { text: string; name: string } | null {
  try {
    const s = sessionStorage.getItem(DROP_KEY); if (!s) return null;
    sessionStorage.removeItem(DROP_KEY); return JSON.parse(s);
  } catch { return null; }
}
