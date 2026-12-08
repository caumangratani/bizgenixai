// Statutory figures for the salary slip and the PF / ESI calculator.
// checked: 2026-12-08. A row is "verified" only when an official page opened in this build.
// "recorded" means the 8 Dec 2026 source file marked it verified, and the live page did not open here.

export const RULES_CHECKED = '2026-12-08';

export const PF_EMPLOYEE_RATE = 12;
export const PF_EMPLOYER_RATE = 12;
export const EPS_RATE_NUM = 833;
export const EPS_RATE_DEN = 10000;
export const EDLI_RATE = 0.5;
export const ADMIN_RATE = 0.5;
export const ADMIN_MINIMUM = 500;
export const ESIC_EMPLOYEE_RATE_NUM = 75;
export const ESIC_EMPLOYER_RATE_NUM = 325;
export const ESIC_RATE_DEN = 10000;
export const ESIC_WAGE_CEILING = 21000;
export const ESIC_DISABILITY_CEILING = 25000;
export const ESIC_DAILY_WAGE_EXEMPT = 176;

export type Ceiling = { ceiling: number; septemberNote: boolean };

/** Wage months up to August 2026 use ₹15,000. From October 2026, ₹25,000.
 *  September 2026 uses ₹25,000 for the whole month. The day-split around 17 September is not confirmed. */
export function pfCeiling(year: number, month: number): Ceiling {
  const key = year * 100 + month;
  if (key <= 202608) return { ceiling: 15000, septemberNote: false };
  if (key === 202609) return { ceiling: 25000, septemberNote: true };
  return { ceiling: 25000, septemberNote: false };
}

export type PtState = 'GJ' | 'MH' | 'KA' | 'WB' | 'TS' | 'AP' | 'TN' | 'MP' | 'NONE' | 'OTHER';

export const PT_STATES: { id: PtState; label: string; computed: boolean }[] = [
  { id: 'GJ', label: 'Gujarat', computed: true },
  { id: 'MH', label: 'Maharashtra', computed: true },
  { id: 'KA', label: 'Karnataka', computed: true },
  { id: 'WB', label: 'West Bengal', computed: true },
  { id: 'TS', label: 'Telangana', computed: true },
  { id: 'AP', label: 'Andhra Pradesh', computed: true },
  { id: 'TN', label: 'Tamil Nadu (enter the amount)', computed: false },
  { id: 'MP', label: 'Madhya Pradesh (enter the amount)', computed: false },
  { id: 'NONE', label: 'No professional tax', computed: true },
  { id: 'OTHER', label: 'Other state (enter the amount)', computed: false },
];

export function professionalTax(state: PtState, gross: number, month: number, gender: 'man' | 'woman'): number {
  if (state === 'NONE' || state === 'TN' || state === 'MP' || state === 'OTHER') return 0;
  if (state === 'GJ') return gross <= 12000 ? 0 : 200;
  if (state === 'KA') return gross < 25000 ? 0 : (month === 2 ? 300 : 200);
  if (state === 'MH') {
    if (gender === 'woman') return gross <= 25000 ? 0 : (month === 2 ? 300 : 200);
    if (gross <= 7500) return 0;
    if (gross <= 10000) return 175;
    return month === 2 ? 300 : 200;
  }
  if (state === 'WB') {
    if (gross <= 20000) return 0;
    if (gross <= 30000) return 100;
    if (gross <= 50000) return 140;
    if (gross <= 100000) return 170;
    return 208;
  }
  if (state === 'TS' || state === 'AP') {
    if (gross <= 15000) return 0;
    if (gross <= 20000) return 150;
    return 200;
  }
  return 0;
}

/** Contribution periods are 1 Apr–30 Sep and 1 Oct–31 Mar. Coverage is fixed at the period start. */
export function esicPeriodCovers(opts: { month: number; grossAtPeriodStart: number; disability: boolean }): boolean {
  return opts.grossAtPeriodStart <= (opts.disability ? ESIC_DISABILITY_CEILING : ESIC_WAGE_CEILING);
}

export const PAYROLL_SOURCES: { label: string; href: string }[] = [
  { label: 'PIB: EPF wage ceiling ₹25,000 from 17 September 2026, EPS 8.33% up to ₹2,083', href: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2313829' },
  { label: 'EPFO contribution-rate sheet (12%, EDLI 0.5%, admin 0.5%). The PDF returned 403 in this build.', href: 'https://www.epfo.gov.in/wp-content/themes/epfo-child/assets/pdfs/ContributionRate.pdf' },
  { label: 'ESIC contribution page (0.75% and 3.25%, ceiling ₹21,000). The page did not load in this build.', href: 'https://esic.gov.in/contribution' },
  { label: 'Code on Wages, section 2(88), wages and the 50% add-back', href: 'https://www.indiacode.nic.in/indiacode/bitstream/123456789/16823/1/aA2020-36.pdf' },
  { label: 'Maharashtra professional tax schedule', href: 'https://www.mahagst.gov.in/public/uploads/menufiles/PT%20Rate%20Schedule%20updated%20upto%2031.03.2025%20(1)%20(1).pdf' },
  { label: 'Karnataka professional tax FAQ', href: 'https://ptax.karnataka.gov.in/ptemployer/FAQ' },
];
