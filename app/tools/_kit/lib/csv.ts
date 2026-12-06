import Papa from 'papaparse';

export type Table = { headers: string[]; rows: Record<string, string>[] };

export function parseCsvText(text: string): Table {
  const res = Papa.parse<Record<string, string>>(text.trim(), { header: true, skipEmptyLines: 'greedy', transformHeader: (h) => h.trim() });
  const headers = (res.meta.fields ?? []).filter((h) => h !== '');
  return { headers, rows: res.data };
}

export function readFileText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result ?? ''));
    r.onerror = () => reject(r.error);
    r.readAsText(file);
  });
}

/** Pick the header that best matches any of the keywords (exact first, then contains). */
export function guessColumn(headers: string[], keys: string[]): string {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  for (const k of keys) { const h = headers.find((x) => norm(x) === norm(k)); if (h) return h; }
  for (const k of keys) { const h = headers.find((x) => norm(x).includes(norm(k))); if (h) return h; }
  return '';
}

export function toCsv(rows: (string | number)[][]): string {
  return Papa.unparse(rows);
}

export function downloadText(name: string, text: string, type = 'text/csv') {
  const blob = new Blob([text], { type: `${type};charset=utf-8` });
  downloadBlob(name, blob);
}
export function downloadBlob(name: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
