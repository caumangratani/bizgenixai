import { addIsoDays, calendarMonthsInclusive, iso, isoParts, monthEnd, nextMonthOn, thirtyDayMonths, daysBetweenIso } from '../isoDate';
import { tdsRule, type NatureKey, type TdsRule } from './rules';

export type Payee = 'individual_huf' | 'other';
export type InterestMethod = 'calendar' | 'thirty';

const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
export const roundRupee = (n: number) => Math.round(n);

export type TdsInput = {
  nature: NatureKey;
  payee: Payee;
  pan: boolean;
  /** Amount of this bill, before a separately shown GST. */
  bill: number;
  gst?: number;
  /** Default on. Fact B17 is unverified under the 2025 Act, so the result says so. */
  excludeGst?: boolean;
  paidSoFar?: number;
  /** Base already subjected to TDS this year for this party and nature. */
  alreadyTaxedBase?: number;
  creditDate?: string;
  paymentDate?: string;
  deductedDate?: string;
  depositedDate?: string;
  /** Lower-deduction certificate, in percent. Applied only when a PAN is available. */
  lowerRatePct?: number;
  /** Default true. */
  specifiedPerson?: boolean;
  /** Default true. 194Q needs last year's turnover above ₹10 crore. */
  buyerTurnoverAbove10Cr?: boolean;
  /** 194IB: deduct in the last month of the year or the tenancy. */
  isLastMonth?: boolean;
};

export type InterestPair = {
  late: boolean;
  monthsCalendar: number;
  monthsThirty: number;
  calendar: number;
  thirty: number;
};

export type TdsResult = {
  deduct: boolean;
  why: string;
  tds: number;
  net: number;
  base: number;
  rate: number;
  sectionText: string;
  oldAct: boolean;
  code: string;
  codeVerify: boolean;
  earlierTds: number;
  earlierNote?: string;
  gstNote?: string;
  dueDate?: string;
  quarterLabel?: string;
  statementForm: string;
  statementDue?: string;
  certificateForm: string;
  certificateDue?: string;
  deductionInterest: InterestPair;
  depositInterest: InterestPair;
  verifyNotes: string[];
  suggestion?: string;
};

const ZERO_INTEREST: InterestPair = { late: false, monthsCalendar: 0, monthsThirty: 0, calendar: 0, thirty: 0 };

export function earlierDate(a?: string, b?: string): string | undefined {
  if (a && b) return a < b ? a : b;
  return a || b;
}

export function depositDueDate(deducted: string, challanCum: boolean): string {
  const { y, m } = isoParts(deducted);
  if (challanCum) return addIsoDays(monthEnd(y, m), 30);
  if (m === 3) return iso(y, 4, 30);
  return nextMonthOn(y, m, 7);
}

export function quarterOf(isoDate: string): { id: string; label: string; statementDue: string; certificateDue: string } {
  const { y, m } = isoParts(isoDate);
  // Financial year starts in April. Q4 (Jan–Mar) belongs to the FY that started the previous April.
  const fyStart = m >= 4 ? y : y - 1;
  if (m >= 4 && m <= 6) return { id: `${fyStart}-Q1`, label: 'Q1 (Apr–Jun)', statementDue: iso(fyStart, 7, 31), certificateDue: iso(fyStart, 8, 15) };
  if (m >= 7 && m <= 9) return { id: `${fyStart}-Q2`, label: 'Q2 (Jul–Sep)', statementDue: iso(fyStart, 10, 31), certificateDue: iso(fyStart, 11, 15) };
  if (m >= 10 && m <= 12) return { id: `${fyStart}-Q3`, label: 'Q3 (Oct–Dec)', statementDue: iso(fyStart + 1, 1, 31), certificateDue: iso(fyStart + 1, 2, 15) };
  return { id: `${fyStart}-Q4`, label: 'Q4 (Jan–Mar)', statementDue: iso(fyStart + 1, 5, 31), certificateDue: iso(fyStart + 1, 6, 15) };
}

export function deductionInterest(tds: number, deductible: string, deducted: string): InterestPair {
  if (deducted <= deductible) return ZERO_INTEREST;
  const monthsCalendar = calendarMonthsInclusive(deductible, deducted);
  const monthsThirty = thirtyDayMonths(deductible, deducted);
  return {
    late: true,
    monthsCalendar,
    monthsThirty,
    calendar: roundRupee(monthsCalendar * 0.01 * tds),
    thirty: roundRupee(monthsThirty * 0.01 * tds),
  };
}

export function depositInterest(tds: number, deducted: string, deposited: string, due: string): InterestPair {
  if (deposited <= due) return ZERO_INTEREST;
  const monthsCalendar = calendarMonthsInclusive(deducted, deposited);
  const monthsThirty = thirtyDayMonths(deducted, deposited);
  return {
    late: true,
    monthsCalendar,
    monthsThirty,
    calendar: roundRupee(monthsCalendar * 0.015 * tds),
    thirty: roundRupee(monthsThirty * 0.015 * tds),
  };
}

export function lateStatementFee(due: string, filed: string, tds: number): { days: number; raw: number; fee: number } {
  const days = Math.max(0, daysBetweenIso(due, filed));
  const raw = days * 200;
  return { days, raw, fee: Math.min(raw, Math.max(0, tds)) };
}

function taxableAmount(input: TdsInput): number {
  const gst = input.gst ?? 0;
  const exclude = input.excludeGst !== false;
  return exclude ? input.bill : input.bill + gst;
}

function chooseRate(rule: TdsRule, input: TdsInput): { rate: number; note?: string } {
  let rate = input.payee === 'individual_huf' ? rule.rateIndividual : rule.rateOther;
  const notes: string[] = [];
  if (input.pan && input.lowerRatePct != null && input.lowerRatePct >= 0) {
    rate = input.lowerRatePct / 100;
    notes.push('Lower-deduction certificate rate applied.');
  }
  if (!input.pan) {
    if (input.lowerRatePct != null) notes.push('No PAN: the higher rate applies. A lower-deduction certificate is not applied.');
    rate = Math.max(rate, rule.noPanFloor);
  }
  return { rate, note: notes.join(' ') || undefined };
}

type BaseOut = { base: number; deduct: boolean; why: string; earlierBase: number };

function baseOf(rule: TdsRule, amount: number, paidSoFar: number, alreadyTaxed: number): BaseOut {
  const total = paidSoFar + amount;
  if (rule.thresholdKind === 'none') {
    return { base: amount, deduct: amount > 0, why: 'There is no threshold on this payment.', earlierBase: 0 };
  }
  if (rule.thresholdKind === 'month') {
    if (amount > rule.threshold) {
      return { base: amount, deduct: true, why: `This month ₹${inr(amount)} is above ${inr(rule.threshold)} for a month or part of a month.`, earlierBase: 0 };
    }
    return { base: 0, deduct: false, why: `No TDS. This month ₹${inr(amount)} is not above ${inr(rule.threshold)}.`, earlierBase: 0 };
  }
  if (rule.thresholdKind === 'goods_excess') {
    const base = Math.max(0, total - rule.threshold - alreadyTaxed);
    if (base <= 0) return { base: 0, deduct: false, why: `No TDS. Purchases from this seller are not above ${inr(rule.threshold)} yet.`, earlierBase: 0 };
    const earlierBase = Math.max(0, base - amount);
    return {
      base, deduct: true, earlierBase,
      why: `Amount above ${inr(rule.threshold)} is ${inr(base)}. Total this year ${inr(total)}.`,
    };
  }
  const limit = rule.threshold;
  if (rule.thresholdKind === 'single_or_year') {
    const year = rule.yearLimit ?? limit;
    if (total > year) {
      const base = Math.max(0, total - alreadyTaxed);
      return { base, deduct: base > 0, why: `Total this year ${inr(total)} is above ${inr(year)}.`, earlierBase: Math.max(0, base - amount) };
    }
    if (amount > limit) return { base: amount, deduct: true, why: `This bill ${inr(amount)} is above the ${inr(limit)} single-payment limit.`, earlierBase: 0 };
    return { base: 0, deduct: false, why: `No TDS. This bill is below ${inr(limit)} and ${inr(total)} for the year is not above ${inr(year)}.`, earlierBase: 0 };
  }
  if (total > limit) {
    const base = Math.max(0, total - alreadyTaxed);
    return { base, deduct: base > 0, why: `Total this year ${inr(total)} is above ${inr(limit)}.`, earlierBase: Math.max(0, base - amount) };
  }
  return { base: 0, deduct: false, why: `No TDS. ${inr(total)} for the year is not above ${inr(limit)}.`, earlierBase: 0 };
}

export function calculateTds(input: TdsInput): TdsResult {
  const rule = tdsRule(input.nature);
  const paidSoFar = input.paidSoFar ?? 0;
  const alreadyTaxed = input.alreadyTaxedBase ?? 0;
  const specified = input.specifiedPerson !== false;
  const buyerOk = input.buyerTurnoverAbove10Cr !== false;
  const exclude = input.excludeGst !== false;
  const amount = taxableAmount(input);
  const verifyNotes: string[] = [];
  const payTotal = input.bill + (input.gst ?? 0);

  const empty = (why: string, extra?: Partial<TdsResult>): TdsResult => ({
    deduct: false, why, tds: 0, net: payTotal, base: 0, rate: 0,
    sectionText: '', oldAct: false, code: '', codeVerify: false, earlierTds: 0,
    statementForm: 'Form 140 (was 26Q)', certificateForm: 'Form 131 (was 16A)',
    deductionInterest: ZERO_INTEREST, depositInterest: ZERO_INTEREST, verifyNotes, ...extra,
  });

  if (rule.needsBuyerTurnover && !buyerOk) {
    return empty('No TDS under this row. Purchase of goods (section 194Q / 393(1) Sl. 8(ii)) applies only when your turnover in the previous year was above ₹10 crore.');
  }
  if (rule.needsSpecifiedPerson && !specified) {
    return empty(
      `No TDS under ${rule.oldSection}. That section applies to a specified person. An individual or HUF who is not a specified person deducts under section 194M (393(1) Sl. 6(ii)) only when the year's payments cross ₹50 lakh.`,
      { suggestion: 'Switch the payment to "Contract, professional fees or commission by an individual or HUF" if the year will cross ₹50 lakh.' },
    );
  }
  if (rule.onlyIfNotSpecified && specified) {
    return empty('This row is only for an individual or HUF who is not a specified person. Use the contractor, professional, rent or commission row instead.');
  }

  if (rule.key === 'rent_ind' && !input.isLastMonth) {
    verifyNotes.push('Please verify: deduct this rent once, in the last month of the year or the tenancy, not every month.');
    return empty('No deduction this month. For rent paid by an individual or HUF who is not a specified person, deduct in the last month of the year or the tenancy.', { verifyNotes });
  }

  if ((input.gst ?? 0) > 0 && exclude) {
    verifyNotes.push('Please verify: deducting on the amount excluding GST follows CBDT Circular 23/2017 under the 1961 Act. Carry-over to the Income-tax Act 2025 is not confirmed here.');
  }

  const { rate, note: rateNote } = chooseRate(rule, input);
  if (rateNote) verifyNotes.push(rateNote);
  const found = baseOf(rule, amount, paidSoFar, alreadyTaxed);
  const earlier = earlierDate(input.creditDate, input.paymentDate);
  const oldAct = !!earlier && earlier <= '2026-03-31';
  const sectionText = oldAct ? rule.oldSection : `${rule.newSerial} (was ${rule.oldSection})`;
  const code = input.payee === 'individual_huf' ? rule.codeIndividual : rule.codeOther;
  const codeVerify = code === 'verify';
  if (codeVerify) verifyNotes.push('Please verify the challan payment code for this row before you pay.');
  if (!input.pan && rule.key === 'rent_ind') {
    verifyNotes.push('Please verify: where the landlord has no PAN, the higher-rate TDS is capped at the last month\'s rent.');
  }

  if (!found.deduct || found.base <= 0) {
    return empty(found.why, { sectionText, oldAct, verifyNotes, rate });
  }

  const tds = roundRupee(found.base * rate);
  const earlierTds = found.earlierBase > 0 ? roundRupee(found.earlierBase * rate) : 0;
  const earlierNote = earlierTds > 0 ? `includes ${inr(earlierTds)} for earlier bills` : undefined;

  let dueDate: string | undefined;
  let quarterLabel: string | undefined;
  let statementDue: string | undefined;
  let certificateDue: string | undefined;
  const eventDate = input.deductedDate || earlier;
  if (eventDate) {
    dueDate = depositDueDate(eventDate, rule.challanCumStatement);
    const q = quarterOf(eventDate);
    quarterLabel = q.label;
    statementDue = q.statementDue;
    certificateDue = q.certificateDue;
  }

  const deductible = earlier;
  const deduction = (deductible && input.deductedDate && input.deductedDate > deductible)
    ? deductionInterest(tds, deductible, input.deductedDate)
    : ZERO_INTEREST;
  const deposit = (dueDate && input.deductedDate && input.depositedDate)
    ? depositInterest(tds, input.deductedDate, input.depositedDate, dueDate)
    : ZERO_INTEREST;

  return {
    deduct: true,
    why: found.why,
    tds,
    net: payTotal - tds,
    base: found.base,
    rate,
    sectionText,
    oldAct,
    code: codeVerify ? 'please verify' : code,
    codeVerify,
    earlierTds,
    earlierNote,
    gstNote: (input.gst ?? 0) > 0
      ? (exclude ? 'GST shown separately is excluded from the TDS base. Please verify this under the 2025 Act.' : 'You chose to deduct on the amount including GST.')
      : undefined,
    dueDate,
    quarterLabel,
    statementForm: 'Form 140 (was 26Q)',
    statementDue,
    certificateForm: 'Form 131 (was 16A)',
    certificateDue,
    deductionInterest: deduction,
    depositInterest: deposit,
    verifyNotes,
  };
}

export function inrWords(n: number): string {
  return inr(n);
}
