// Pure payroll maths. No browser APIs. Nearest-rupee and next-rupee use integer division.
import { amountInWords } from '../format';
import {
  ADMIN_MINIMUM, ADMIN_RATE, EDLI_RATE, EPS_RATE_DEN, EPS_RATE_NUM, ESIC_DAILY_WAGE_EXEMPT,
  ESIC_EMPLOYEE_RATE_NUM, ESIC_EMPLOYER_RATE_NUM, ESIC_RATE_DEN, PF_EMPLOYEE_RATE, PF_EMPLOYER_RATE,
  esicPeriodCovers, pfCeiling, professionalTax, type PtState,
} from './rules';

export type PfMode = 'ceiling' | 'actual';
export type Gender = 'man' | 'woman';

export type PayComponent = {
  name: string;
  amount: number;
  /** basic, DA and retaining allowance are wages. The rest default to excluded. */
  kind: 'wage' | 'excluded';
  prorate: boolean;
};

export type PayInput = {
  year: number;
  month: number;
  daysInMonth: number;
  daysPaid: number;
  components: PayComponent[];
  pfApplies: boolean;
  pfMode: PfMode;
  epsMember: boolean;
  esicApplies: boolean;
  disability: boolean;
  /** When set, used for the ₹176 test. Otherwise gross ÷ days paid. */
  averageDailyWage?: number;
  ptState: PtState;
  gender: Gender;
  ptOverride?: number;
  tds?: number;
  otherDeductions?: number;
};

export type Slip = {
  error?: string;
  earnings: { name: string; amount: number }[];
  gross: number;
  wage: number;
  excluded: number;
  addBack: number;
  pfWage: number;
  ceiling: number;
  septemberNote: boolean;
  pfBase: number;
  eePf: number;
  eps: number;
  erEpf: number;
  edli: number;
  admin: number;
  eeEsic: number;
  erEsic: number;
  dailyWage: number;
  pt: number;
  tds: number;
  otherDeductions: number;
  totalDeductions: number;
  net: number;
  employerCost: number;
  words: string;
  warnings: string[];
  daysPaid: number;
  daysInMonth: number;
  lop: number;
};

function divRound(numer: number, denom: number): number {
  return Math.floor((numer * 2 + denom) / (2 * denom));
}
function divCeil(numer: number, denom: number): number {
  if (numer <= 0) return 0;
  return Math.floor((numer + denom - 1) / denom);
}
function rupees(base: number, numer: number, denom: number, mode: 'nearest' | 'up'): number {
  const product = Math.round(base) * numer;
  return mode === 'up' ? divCeil(product, denom) : divRound(product, denom);
}

export function emptySlip(partial: Partial<Slip> & { error: string }): Slip {
  return {
    earnings: [], gross: 0, wage: 0, excluded: 0, addBack: 0, pfWage: 0, ceiling: 0, septemberNote: false,
    pfBase: 0, eePf: 0, eps: 0, erEpf: 0, edli: 0, admin: 0, eeEsic: 0, erEsic: 0, dailyWage: 0,
    pt: 0, tds: 0, otherDeductions: 0, totalDeductions: 0, net: 0, employerCost: 0, words: '',
    warnings: [], daysPaid: 0, daysInMonth: 0, lop: 0, ...partial,
  };
}

export function computeSlip(input: PayInput): Slip {
  const days = Math.max(0, Math.round(input.daysInMonth));
  let paid = Math.max(0, Math.round(input.daysPaid));
  const warnings: string[] = [];
  if (days > 0 && paid > days) {
    warnings.push(`Days paid (${paid}) is higher than the days in the month (${days}). Pay is worked on the full month.`);
    paid = days;
  }
  const wageNamed = input.components.filter((c) => c.kind === 'wage');
  const wageFull = wageNamed.reduce((s, c) => s + (Number.isFinite(c.amount) ? c.amount : 0), 0);
  if (wageFull <= 0) return emptySlip({ error: 'Basic or DA must be entered.', warnings, daysPaid: paid, daysInMonth: days });

  const earnings = input.components.map((c) => {
    const full = Number.isFinite(c.amount) ? Math.max(0, c.amount) : 0;
    const amount = c.prorate && days > 0 ? divRound(Math.round(full) * paid, days) : Math.round(full);
    return { name: c.name, amount, kind: c.kind };
  }).filter((row) => row.amount !== 0 || row.kind === 'wage');

  const gross = earnings.reduce((s, row) => s + row.amount, 0);
  let wage = earnings.filter((row) => row.kind === 'wage').reduce((s, row) => s + row.amount, 0);
  const excluded = earnings.filter((row) => row.kind === 'excluded').reduce((s, row) => s + row.amount, 0);
  const total = wage + excluded;
  let addBack = 0;
  if (excluded * 2 > total) {
    addBack = divRound(excluded * 2 - total, 2);
    wage += addBack;
    warnings.push(`Excluded pay is more than half of total pay. ₹${addBack.toLocaleString('en-IN')} is added back to wages for PF. Wages become ₹${wage.toLocaleString('en-IN')}.`);
  }

  const { ceiling, septemberNote } = pfCeiling(input.year, input.month);
  if (septemberNote) warnings.push('September 2026 uses the ₹25,000 ceiling for the whole month. How to split the days around 17 September is not confirmed.');
  const pfWage = wage;
  const capped = Math.min(pfWage, ceiling);
  const pfBase = input.pfApplies ? (input.pfMode === 'ceiling' ? capped : pfWage) : 0;
  const eePf = input.pfApplies ? rupees(pfBase, PF_EMPLOYEE_RATE, 100, 'nearest') : 0;
  const eps = input.pfApplies && input.epsMember ? rupees(Math.min(pfWage, ceiling), EPS_RATE_NUM, EPS_RATE_DEN, 'nearest') : 0;
  const erTotal = input.pfApplies ? rupees(pfBase, PF_EMPLOYER_RATE, 100, 'nearest') : 0;
  const erEpf = Math.max(0, erTotal - eps);
  const edli = input.pfApplies ? rupees(Math.min(pfWage, ceiling), 5, 1000, 'nearest') : 0;
  const admin = input.pfApplies ? rupees(pfBase, 5, 1000, 'nearest') : 0;
  if (eps > erTotal) warnings.push('EPS is higher than the employer 12% share. Check the EPS membership and the wage.');

  const dailyWage = input.averageDailyWage ?? (paid > 0 ? gross / paid : gross);
  let eeEsic = 0;
  let erEsic = 0;
  if (input.esicApplies) {
    erEsic = rupees(gross, ESIC_EMPLOYER_RATE_NUM, ESIC_RATE_DEN, 'up');
    eeEsic = dailyWage <= ESIC_DAILY_WAGE_EXEMPT ? 0 : rupees(gross, ESIC_EMPLOYEE_RATE_NUM, ESIC_RATE_DEN, 'up');
    if (dailyWage <= ESIC_DAILY_WAGE_EXEMPT) warnings.push(`Average daily wage is ₹${dailyWage.toFixed(2)}, so the employee ESIC share is nil. The employer share is still due.`);
  }

  const ptAuto = professionalTax(input.ptState, gross, input.month, input.gender);
  const pt = input.ptState === 'TN' || input.ptState === 'MP' || input.ptState === 'OTHER'
    ? Math.max(0, Math.round(input.ptOverride || 0))
    : ptAuto;
  const tds = Math.max(0, Math.round(input.tds || 0));
  const otherDeductions = Math.max(0, Math.round(input.otherDeductions || 0));
  const totalDeductions = eePf + eeEsic + pt + tds + otherDeductions;
  const net = gross - totalDeductions;
  const employerCost = gross + erEpf + eps + edli + admin + erEsic;
  if (net < 0) warnings.push('Net pay is negative. Check the deductions before you pay this salary.');
  if (input.pfApplies && pfWage === 0) warnings.push('PF is on, and wages are zero.');

  return {
    earnings: earnings.map(({ name, amount }) => ({ name, amount })),
    gross, wage, excluded, addBack, pfWage, ceiling, septemberNote, pfBase,
    eePf, eps, erEpf, edli, admin, eeEsic, erEsic, dailyWage, pt, tds, otherDeductions,
    totalDeductions, net, employerCost,
    words: amountInWords(net, 'INR', { cheque: true }),
    warnings, daysPaid: paid, daysInMonth: days, lop: Math.max(0, days - paid),
  };
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function payslipFileName(id: string, name: string, year: number, month: number): string {
  const safe = (value: string) => value.replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-') || 'employee';
  return `${safe(id)}-${safe(name)}-${MONTHS[month - 1] || 'Mon'}-${year}.pdf`;
}

export function summarise(slips: Slip[]) {
  const sum = (pick: (slip: Slip) => number) => slips.reduce((total, slip) => total + pick(slip), 0);
  const admin = sum((slip) => slip.admin);
  const members = slips.some((slip) => slip.eePf > 0 || slip.erEpf > 0 || slip.eps > 0);
  return {
    count: slips.length,
    gross: sum((slip) => slip.gross),
    eePf: sum((slip) => slip.eePf),
    eps: sum((slip) => slip.eps),
    erEpf: sum((slip) => slip.erEpf),
    edli: sum((slip) => slip.edli),
    admin,
    adminTopUp: members ? Math.max(0, ADMIN_MINIMUM - admin) : 0,
    eeEsic: sum((slip) => slip.eeEsic),
    erEsic: sum((slip) => slip.erEsic),
    pt: sum((slip) => slip.pt),
    net: sum((slip) => slip.net),
    employerCost: sum((slip) => slip.employerCost),
  };
}

export type CtcSplit = { basic: number; hra: number; special: number; gross: number; monthlyCtc: number; note: string };

export function suggestCtc(annual: number, opts: { metro: boolean; year: number; month: number; ptState: PtState; gender: Gender; epsMember: boolean; disability: boolean }): CtcSplit {
  const monthlyCtc = divRound(Math.round(annual), 12);
  let gross = monthlyCtc;
  let basic = 0;
  let hra = 0;
  let special = 0;
  const seen = new Set<number>();
  for (let i = 0; i < 16; i++) {
    basic = divRound(gross, 2);
    hra = divRound(basic * (opts.metro ? 50 : 40), 100);
    special = Math.max(0, gross - basic - hra);
    const ceiling = opts.disability ? 25000 : 21000;
    const slip = computeSlip({
      year: opts.year, month: opts.month, daysInMonth: 30, daysPaid: 30,
      components: [
        { name: 'Basic', amount: basic, kind: 'wage', prorate: true },
        { name: 'HRA', amount: hra, kind: 'excluded', prorate: true },
        { name: 'Special allowance', amount: special, kind: 'excluded', prorate: true },
      ],
      pfApplies: true, pfMode: 'ceiling', epsMember: opts.epsMember,
      esicApplies: esicPeriodCovers({ month: opts.month, grossAtPeriodStart: gross, disability: opts.disability }),
      disability: opts.disability, ptState: opts.ptState, gender: opts.gender,
    });
    const employer = slip.erEpf + slip.eps + slip.edli + slip.admin + slip.erEsic;
    const next = Math.max(0, monthlyCtc - employer);
    if (next === gross || seen.has(next)) break;
    seen.add(gross);
    gross = next;
  }
  return {
    basic, hra, special, gross, monthlyCtc,
    note: 'This split keeps basic at half of pay so the Code wage test passes. Employer PF, EPS, EDLI, admin charges and ESIC sit inside the annual CTC.',
  };
}

export const RATE_NOTE = {
  pf: '12% employee and 12% employer, EPS 8.33% of wages up to the ceiling, EDLI 0.5% up to the ceiling, admin 0.5% of the PF base. Nearest rupee.',
  esic: '0.75% employee and 3.25% employer, rounded to the next rupee. The employee share is nil when average daily wage is ₹176 or less. The next-rupee step was not confirmed on esic.gov.in.',
  adminMinimum: ADMIN_MINIMUM,
  edliRate: EDLI_RATE,
  adminRate: ADMIN_RATE,
};
