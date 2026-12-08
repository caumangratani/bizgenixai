// Calendar dates as YYYY-MM-DD, weekday from UTC so a device timezone cannot shift the day.
// Tests compare these with `new Date(Date.UTC(y, m - 1, d)).getUTCDay()`.

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;

export function isoParts(iso: string): { y: number; m: number; d: number } {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) throw new Error(`Bad date: ${iso}`);
  return { y: +match[1], m: +match[2], d: +match[3] };
}

export function iso(y: number, m: number, d: number): string {
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    throw new Error(`Bad date: ${y}-${m}-${d}`);
  }
  const p = (n: number) => String(n).padStart(2, '0');
  return `${y}-${p(m)}-${p(d)}`;
}

export function weekdayIndex(isoDate: string): number {
  const { y, m, d } = isoParts(isoDate);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function weekdayName(isoDate: string): string {
  return WEEKDAYS[weekdayIndex(isoDate)];
}

export function addIsoDays(isoDate: string, days: number): string {
  const { y, m, d } = isoParts(isoDate);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

export function daysBetweenIso(start: string, end: string): number {
  const a = isoParts(start);
  const b = isoParts(end);
  const ms = Date.UTC(b.y, b.m - 1, b.d) - Date.UTC(a.y, a.m - 1, a.d);
  return Math.round(ms / 86400000);
}

/** Day `day` in the month after (y, m). m is 1–12. */
export function nextMonthOn(y: number, m: number, day: number): string {
  let ny = y;
  let nm = m + 1;
  if (nm > 12) { nm = 1; ny += 1; }
  return iso(ny, nm, day);
}

export function monthEnd(y: number, m: number): string {
  const dt = new Date(Date.UTC(y, m, 0));
  return dt.toISOString().slice(0, 10);
}

const MONTHS = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function monthName(m: number): string {
  return MONTHS[m] || '';
}

export function formatLong(isoDate: string): string {
  const { y, m, d } = isoParts(isoDate);
  return `${d} ${monthName(m)} ${y}`;
}

/** Inclusive calendar-month count from start month through end month. */
export function calendarMonthsInclusive(start: string, end: string): number {
  if (end < start) return 0;
  const a = isoParts(start);
  const b = isoParts(end);
  return (b.y - a.y) * 12 + (b.m - a.m) + 1;
}

/**
 * "Month or part of a month" counted as 30-day periods.
 * 10 Jun → 9 Jul is 29 days, one period. A same-day span is one part-month.
 */
export function thirtyDayMonths(start: string, end: string): number {
  const days = daysBetweenIso(start, end);
  if (days < 0) return 0;
  if (days === 0) return 1;
  return Math.ceil(days / 30);
}
