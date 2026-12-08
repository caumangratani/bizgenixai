// Cleaning rules for matching GSTR-2B rows to purchase-register rows.

export const normGstin = (s: unknown) => String(s ?? '').toUpperCase().replace(/[^0-9A-Z]/g, '');

/** Strict key: upper case, letters and digits only, leading zeros at the start dropped. "inv/0105" gives "INV0105"; "00105" gives "105". */
export function invKey(s: unknown): string {
  return String(s ?? '').toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/^0+(?=[0-9A-Z])/, '');
}

const FY = /(?:FY)?(?:20)?(\d{2})\s*[-/]\s*(?:20)?(\d{2})(?![0-9])/g;

/**
 * Loose key: the invoice "core". Drops financial-year tokens (24-25, 2024-25, 2024-2025, FY24-25),
 * prefixes such as INV, BILL or TI, separators and leading zeros. "INV/24-25/00105" and "105" both give "105".
 * Used only after the strict key fails, and only when a single candidate is left.
 */
export function invLoose(s: unknown): string {
  const raw = String(s ?? '').toUpperCase();
  const u = raw.replace(FY, (m, a: string, b: string) => (Number(b) === (Number(a) + 1) % 100 ? ' ' : m));
  // If the whole number looked like a year pair ("12-13"), keep the original digits.
  const digits = u.match(/\d+/g) ?? raw.match(/\d+/g);
  if (!digits) return raw.replace(/[^A-Z]/g, '');
  return digits.map((d) => d.replace(/^0+(?=\d)/, '')).join('-');
}

/** Month of a date as yyyy-mm. */
export const ym = (d: Date | null) => (d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}` : '');

const MON: Record<string, string> = { JAN: '01', FEB: '02', MAR: '03', APR: '04', MAY: '05', JUN: '06', JUL: '07', AUG: '08', SEP: '09', OCT: '10', NOV: '11', DEC: '12' };
/** Read a GSTR-1/IFF period as the portal writes it ("Oct'26", "Oct-2026", "102026", "2026-10") into yyyy-mm. */
export function periodYm(p: unknown): string {
  const s = String(p ?? '').trim().toUpperCase();
  if (!s) return '';
  let m = s.match(/^([A-Z]{3})[A-Z]*[\s'’`\-/]*(\d{2,4})$/);
  if (m && MON[m[1]]) return `${m[2].length === 2 ? '20' + m[2] : m[2]}-${MON[m[1]]}`;
  m = s.match(/^(\d{2})(\d{4})$/);
  if (m) return `${m[2]}-${m[1]}`;
  m = s.match(/^(\d{4})-(\d{2})$/);
  if (m) return s;
  return '';
}

export const round2 = (n: number) => Math.round(n * 100) / 100;

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** "2026-09" -> "Sep 2026". */
export const monthLabel = (v: string) => { const m = v.match(/^(\d{4})-(\d{2})$/); return m ? `${MONTH_NAMES[+m[2] - 1]} ${m[1]}` : v; };

/** The GSTR-2B JSON gives a one-letter reason when ITC is not available; the Excel gives the sentence. */
export function reasonText(r: string): string {
  const s = r.trim().toUpperCase();
  if (s === 'P') return 'place of supply is in the supplier\'s state but you are registered in another state';
  if (s === 'C') return 'reported after the section 16(4) time limit';
  return r;
}
