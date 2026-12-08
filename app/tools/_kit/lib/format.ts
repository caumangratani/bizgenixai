export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP' | 'AED' | 'SGD' | 'AUD';
export const CURRENCIES: { code: CurrencyCode; label: string; symbol: string; locale: string }[] = [
  { code: 'INR', label: '₹ INR', symbol: '₹', locale: 'en-IN' },
  { code: 'USD', label: '$ USD', symbol: '$', locale: 'en-US' },
  { code: 'EUR', label: '€ EUR', symbol: '€', locale: 'en-IE' },
  { code: 'GBP', label: '£ GBP', symbol: '£', locale: 'en-GB' },
  { code: 'AED', label: 'AED', symbol: 'AED ', locale: 'en-AE' },
  { code: 'SGD', label: 'S$ SGD', symbol: 'S$', locale: 'en-SG' },
  { code: 'AUD', label: 'A$ AUD', symbol: 'A$', locale: 'en-AU' },
];
export const currencyInfo = (c: CurrencyCode) => CURRENCIES.find((x) => x.code === c) ?? CURRENCIES[0];

/** Full money string, e.g. ₹12,34,567 (INR uses lakh grouping). */
export function money(n: number, c: CurrencyCode, decimals = 0): string {
  if (!isFinite(n)) return '–';
  const info = currencyInfo(c);
  const neg = n < 0;
  const s = Math.abs(n).toLocaleString(info.locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (neg ? '-' : '') + info.symbol + s;
}

/** Short money: ₹12.3 L / ₹1.2 Cr for INR, $1.2M / $45K otherwise. */
export function moneyShort(n: number, c: CurrencyCode): string {
  if (!isFinite(n)) return '–';
  const info = currencyInfo(c);
  const a = Math.abs(n);
  const sign = n < 0 ? '-' : '';
  const f = (v: number) => (v >= 100 ? v.toFixed(0) : v.toFixed(1).replace(/\.0$/, ''));
  if (c === 'INR') {
    if (a >= 1e7) return `${sign}${info.symbol}${f(a / 1e7)} Cr`;
    if (a >= 1e5) return `${sign}${info.symbol}${f(a / 1e5)} L`;
    return money(n, c);
  }
  if (a >= 1e9) return `${sign}${info.symbol}${f(a / 1e9)}B`;
  if (a >= 1e6) return `${sign}${info.symbol}${f(a / 1e6)}M`;
  if (a >= 1e4) return `${sign}${info.symbol}${f(a / 1e3)}K`;
  return money(n, c);
}

export const pct = (n: number, d = 0) => (isFinite(n) ? `${n.toFixed(d)}%` : '–');

/** Parse Indian/intl number strings: "1,23,456.50", "₹ 5,000 Dr", "(1,200)", "1200 Cr". */
export function parseAmount(v: unknown): number {
  if (typeof v === 'number') return v;
  if (v == null) return NaN;
  let s = String(v).trim();
  if (!s) return NaN;
  let sign = 1;
  if (/\bcr\.?$/i.test(s)) { sign = -1; s = s.replace(/\bcr\.?$/i, ''); }
  s = s.replace(/\bdr\.?$/i, '');
  if (/^\(.*\)$/.test(s)) { sign = -sign; s = s.slice(1, -1); }
  s = s.replace(/[₹$€£,\s]|rs\.?|inr|aed|usd/gi, '');
  if (s.startsWith('-')) { sign = -sign; s = s.slice(1); }
  const n = parseFloat(s);
  return isNaN(n) ? NaN : n * sign;
}

const MONTHS: Record<string, number> = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11 };

/** Parse dd-mm-yyyy, dd/mm/yy, yyyy-mm-dd, 1-Apr-2026, 01-Apr-26. Day-first for ambiguous dates. */
export function parseDate(v: unknown): Date | null {
  if (v instanceof Date) return isNaN(v.getTime()) ? null : v;
  if (v == null) return null;
  const s = String(v).trim();
  if (!s) return null;
  let m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
  if (m) return mk(+m[1], +m[2] - 1, +m[3]);
  m = s.match(/^(\d{1,2})[-/. ](\d{1,2})[-/. ](\d{2,4})$/);
  if (m) return mk(yr(+m[3]), +m[2] - 1, +m[1]);
  m = s.match(/^(\d{1,2})[-/. ]([A-Za-z]{3,4})[A-Za-z]*[-/., ]+(\d{2,4})$/);
  if (m && MONTHS[m[2].toLowerCase()] !== undefined) return mk(yr(+m[3]), MONTHS[m[2].toLowerCase()], +m[1]);
  return null;
}
const yr = (y: number) => (y < 100 ? 2000 + y : y);
function mk(y: number, mo: number, d: number): Date | null {
  const dt = new Date(y, mo, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== mo || dt.getDate() !== d) return null;
  return dt;
}
export const fmtDate = (d: Date | null) =>
  d ? d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '–';
export const isoDate = (d: Date) => {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};
export const daysBetween = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / 86400000);
export const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
export const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };

// ---- Amount in words ----
const ONES = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
function below100(n: number, cheque = false) {
  if (n < 20) return ONES[n];
  const ten = TENS[Math.floor(n / 10)];
  const one = n % 10 ? ONES[n % 10] : '';
  if (!one) return ten;
  return cheque ? `${ten}-${one}` : `${ten} ${one}`;
}
function below1000(n: number, cheque = false) {
  const h = Math.floor(n / 100), r = n % 100;
  return [h ? ONES[h] + ' Hundred' : '', r ? below100(r, cheque) : ''].filter(Boolean).join(' ');
}
function indianWords(n: number, cheque = false): string {
  if (n === 0) return 'Zero';
  const parts: string[] = [];
  const crore = Math.floor(n / 1e7); n %= 1e7;
  const lakh = Math.floor(n / 1e5); n %= 1e5;
  const th = Math.floor(n / 1000); n %= 1000;
  if (crore) parts.push(indianWords(crore, cheque) + ' Crore');
  if (lakh) parts.push(below100(lakh, cheque) + ' Lakh');
  if (th) parts.push(below100(th, cheque) + ' Thousand');
  if (n) parts.push(below1000(n, cheque));
  return parts.join(' ');
}
function intlWords(n: number, cheque = false): string {
  if (n === 0) return 'Zero';
  const units = ['', ' Thousand', ' Million', ' Billion'];
  const parts: string[] = [];
  let i = 0;
  while (n > 0 && i < units.length) {
    const chunk = n % 1000;
    if (chunk) parts.unshift(below1000(chunk, cheque) + units[i]);
    n = Math.floor(n / 1000); i++;
  }
  return parts.join(' ');
}
const CUR_WORDS: Record<CurrencyCode, [string, string]> = {
  INR: ['Rupees', 'Paise'], USD: ['US Dollars', 'Cents'], EUR: ['Euros', 'Cents'], GBP: ['Pounds', 'Pence'],
  AED: ['Dirhams', 'Fils'], SGD: ['Singapore Dollars', 'Cents'], AUD: ['Australian Dollars', 'Cents'],
};
export type AmountWordsOptions = {
  /** Indian lakh/crore, or thousand/million. Defaults to Indian for INR. */
  system?: 'indian' | 'international';
  /** Hyphenate compound numbers, the cheque style: Thirty-Two. */
  cheque?: boolean;
};

export function amountInWords(amount: number, c: CurrencyCode, options?: AmountWordsOptions): string {
  const cheque = options?.cheque ?? false;
  const system = options?.system ?? (c === 'INR' ? 'indian' : 'international');
  const abs = Math.abs(amount);
  let whole = Math.floor(abs + 1e-9);
  let frac = Math.round((abs - whole) * 100);
  if (frac === 100) { whole += 1; frac = 0; }
  const w = system === 'indian' ? indianWords(whole, cheque) : intlWords(whole, cheque);
  const [main, sub] = CUR_WORDS[c];
  const sign = amount < 0 ? 'Minus ' : '';
  return `${sign}${main} ${w}${frac ? ` and ${below100(frac, cheque)} ${sub}` : ''} Only`;
}
