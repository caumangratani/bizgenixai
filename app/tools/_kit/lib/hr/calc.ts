import { amountInWords, parseDate } from '../format';

export function escapeText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function serviceSpan(dojIso: string, lwdIso: string): { years: number; months: number; text: string; error?: string } {
  const doj = parseDate(dojIso);
  const lwd = parseDate(lwdIso);
  if (!doj || !lwd) return { years: 0, months: 0, text: '', error: 'Enter the date of joining and the last working day.' };
  if (lwd < doj) return { years: 0, months: 0, text: '', error: 'Last working day is before the date of joining.' };
  const end = new Date(lwd.getFullYear(), lwd.getMonth(), lwd.getDate() + 1);
  let years = end.getFullYear() - doj.getFullYear();
  let months = end.getMonth() - doj.getMonth();
  const days = end.getDate() - doj.getDate();
  if (days < 0) months -= 1;
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  if (years < 0) years = 0;
  return { years, months, text: spanText(years, months) };
}

function spanText(years: number, months: number): string {
  const yearText = years === 1 ? '1 year' : `${years} years`;
  const monthText = months === 1 ? '1 month' : `${months} months`;
  if (years && months) return `${yearText} and ${monthText}`;
  if (years) return yearText;
  if (months) return monthText;
  return 'less than a month';
}

export function arrearsMonths(effectiveIso: string, issuedIso: string): number {
  const effective = parseDate(effectiveIso);
  const issued = parseDate(issuedIso);
  if (!effective || !issued) return 0;
  const months = (issued.getFullYear() - effective.getFullYear()) * 12 + (issued.getMonth() - effective.getMonth());
  return months > 0 ? months : 0;
}

export function incrementWork(oldCtc: number, percent: number, effectiveIso: string, issuedIso: string) {
  const newCtc = Math.round((oldCtc * (1 + percent / 100)) * 100) / 100;
  const monthly = Math.round((newCtc / 12) * 100) / 100;
  const diff = newCtc / 12 - oldCtc / 12;
  const months = arrearsMonths(effectiveIso, issuedIso);
  const arrears = Math.round(months * diff);
  return { newCtc, monthly, months, arrears, monthlyDiff: Math.round(diff) };
}

export type DayMethod = 'calendar' | '26' | '30';

export function salaryToLastDay(monthlyGross: number, lwdIso: string, method: DayMethod): number {
  const lwd = parseDate(lwdIso);
  if (!lwd) return 0;
  const daysWorked = lwd.getDate();
  const daysInMonth = new Date(lwd.getFullYear(), lwd.getMonth() + 1, 0).getDate();
  const divisor = method === 'calendar' ? daysInMonth : method === '26' ? 26 : 30;
  return Math.round((monthlyGross / divisor) * daysWorked * 100) / 100;
}

/** Leave encashment. The divisor is a company policy choice, not a statutory figure. Rounded to the nearest rupee. */
export function leaveEncashment(basicPlusDa: number, leaveDays: number, divisor: number): { paise: number; rupees: number } {
  const raw = divisor > 0 ? (basicPlusDa / divisor) * leaveDays : 0;
  return { paise: Math.round(raw * 100) / 100, rupees: Math.round(raw) };
}

export function settlementNet(earnings: number[], deductions: number[]): number {
  const e = earnings.reduce((s, n) => s + n, 0);
  const d = deductions.reduce((s, n) => s + n, 0);
  return Math.round((e - d) * 100) / 100;
}

export function settlementWords(net: number): string {
  return amountInWords(net, 'INR');
}

export const WAGE_WARNING = 'Wages may be below 50% of total pay under the Code on Wages; check with your adviser';

/** Optional warning. Wages here are basic + DA + retaining allowance, compared with total pay. */
export function wageWarning(basic: number, da: number, retaining: number, totalPay: number): string | null {
  if (totalPay <= 0) return null;
  if ((basic + da + retaining) / totalPay < 0.5 - 1e-9) return WAGE_WARNING;
  return null;
}

export const FIXED_TERM_PARITY = 'A fixed-term employee receives the same benefits as a regular employee, worked out pro rata for the length of the term.';

export type AppointmentInput = {
  name?: string;
  dob?: string;
  parentName?: string;
  lin?: string;
  uan?: string;
  esic?: string;
  designation?: string;
  employmentType?: string;
  skill?: string;
  doj?: string;
  basic?: string;
  da?: string;
  allowances?: string;
  epf?: string;
  duties?: string;
  signatory?: string;
};

const REQUIRED: { key: keyof AppointmentInput; label: string; test: (v: AppointmentInput) => boolean }[] = [
  { key: 'name', label: 'Name', test: (v) => !!v.name?.trim() },
  { key: 'dob', label: 'Date of birth', test: (v) => !!v.dob?.trim() },
  { key: 'parentName', label: "Father's or mother's name", test: (v) => !!v.parentName?.trim() },
  { key: 'lin', label: 'LIN', test: (v) => !!v.lin?.trim() },
  { key: 'uan', label: 'UAN or ESIC number', test: (v) => !!(v.uan?.trim() || v.esic?.trim()) },
  { key: 'designation', label: 'Designation', test: (v) => !!v.designation?.trim() },
  { key: 'employmentType', label: 'Type of employment', test: (v) => !!v.employmentType?.trim() },
  { key: 'skill', label: 'Skill category', test: (v) => !!v.skill?.trim() },
  { key: 'doj', label: 'Date of joining', test: (v) => !!v.doj?.trim() },
  { key: 'basic', label: 'Wages (basic and DA)', test: (v) => !!(v.basic?.trim() || v.da?.trim()) },
  { key: 'allowances', label: 'Other allowances', test: (v) => !!v.allowances?.trim() },
  { key: 'epf', label: 'EPF and ESIC applicability', test: (v) => !!v.epf?.trim() },
  { key: 'duties', label: 'Broad duties', test: (v) => !!v.duties?.trim() },
  { key: 'signatory', label: 'Employer signature', test: (v) => !!v.signatory?.trim() },
];

export function missingAppointmentFields(input: AppointmentInput): string[] {
  return REQUIRED.filter((row) => !row.test(input)).map((row) => row.label);
}

export function longDate(iso: string): string {
  const d = parseDate(iso);
  if (!d) return iso;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
