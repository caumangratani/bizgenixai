import { addIsoDays, formatLong, iso, monthName, nextMonthOn, weekdayName } from '../isoDate';
import { NATIONAL_HOLIDAYS, qrmpGstr3bDay } from './holidays';
import { ruleMeta } from './rules';
import type { CalendarOverride, CalendarProfile, Law, Occurrence } from './types';

type Draft = {
  ruleId: string;
  law: Law;
  title: string;
  plain: string;
  date: string;
  period: string;
  periodLabel: string;
  who: string;
  penalty: string;
  optional?: boolean;
  expected?: boolean;
  verifyNote?: string;
};

const FY_MONTHS: { y: number; m: number }[] = [];
for (let i = 0; i < 12; i++) {
  const m = ((4 - 1 + i) % 12) + 1;
  const y = m >= 4 ? 2026 : 2027;
  FY_MONTHS.push({ y, m });
}

const QUARTERS: { id: string; label: string; endY: number; endM: number; m1: { y: number; m: number }; m2: { y: number; m: number } }[] = [
  { id: '2026-Q1', label: 'Apr–Jun 2026', endY: 2026, endM: 7, m1: { y: 2026, m: 4 }, m2: { y: 2026, m: 5 } },
  { id: '2026-Q2', label: 'Jul–Sep 2026', endY: 2026, endM: 10, m1: { y: 2026, m: 7 }, m2: { y: 2026, m: 8 } },
  { id: '2026-Q3', label: 'Oct–Dec 2026', endY: 2027, endM: 1, m1: { y: 2026, m: 10 }, m2: { y: 2026, m: 11 } },
  { id: '2026-Q4', label: 'Jan–Mar 2027', endY: 2027, endM: 4, m1: { y: 2027, m: 1 }, m2: { y: 2027, m: 2 } },
];

function flagFor(date: string): Pick<Occurrence, 'weekday' | 'sunday' | 'holiday' | 'flagged' | 'flagText'> {
  const weekday = weekdayName(date);
  const sunday = weekday === 'Sunday';
  const holiday = NATIONAL_HOLIDAYS[date];
  const bits = [sunday ? 'falls on a Sunday' : '', holiday ? `falls on ${holiday}` : ''].filter(Boolean);
  return {
    weekday,
    sunday,
    holiday,
    flagged: bits.length > 0,
    flagText: bits.length ? `${bits.join('; ')}. The date is not moved.` : undefined,
  };
}

function finish(draft: Draft, override?: CalendarOverride): Occurrence {
  const meta = ruleMeta(draft.ruleId);
  let date = draft.date;
  let originalDate: string | undefined;
  let extendedNote: string | undefined;
  if (override) {
    originalDate = draft.date;
    date = override.newDate;
    extendedNote = `Extended on ${formatLong(override.announcedOn)}: ${formatLong(override.oldDate)} → ${formatLong(override.newDate)}. ${override.source}`;
  }
  return {
    id: `${draft.ruleId}-${draft.period}`,
    ruleId: draft.ruleId,
    law: draft.law,
    title: draft.title,
    plain: draft.plain,
    date,
    originalDate,
    extendedNote,
    period: draft.period,
    periodLabel: draft.periodLabel,
    who: draft.who,
    penalty: draft.penalty,
    sourceLabel: meta.sourceLabel,
    sourceUrl: meta.sourceUrl,
    optional: !!draft.optional,
    expected: !!draft.expected,
    verifyNote: draft.verifyNote,
    ...flagFor(date),
  };
}

function monthLabel(y: number, m: number): string {
  return `${monthName(m)} ${y}`;
}

export function buildCalendar(profile: CalendarProfile, overrides: CalendarOverride[] = []): Occurrence[] {
  const drafts: Draft[] = [];
  const who = profile.name ? profile.name : 'This profile';

  if (profile.gst === 'monthly') {
    for (const { y, m } of FY_MONTHS) {
      const label = monthLabel(y, m);
      drafts.push({
        ruleId: 'gstr1_m', law: 'GST', title: 'GSTR-1',
        plain: `GSTR-1: outward supplies for ${label}`,
        date: nextMonthOn(y, m, 11), period: `${y}-${String(m).padStart(2, '0')}`, periodLabel: label,
        who, penalty: 'Late fee can apply for each day of delay. Confirm the current amount for your turnover before you pay it.',
      });
      drafts.push({
        ruleId: 'gstr3b_m', law: 'GST', title: 'GSTR-3B',
        plain: `GSTR-3B: monthly GST return and tax payment for ${label}`,
        date: nextMonthOn(y, m, 20), period: `${y}-${String(m).padStart(2, '0')}`, periodLabel: label,
        who, penalty: 'Late fee and interest can apply. Confirm both on the GST portal for this period.',
      });
    }
  }

  if (profile.gst === 'qrmp') {
    const day = qrmpGstr3bDay(profile.gstState || 'Gujarat');
    for (const q of QUARTERS) {
      drafts.push({
        ruleId: 'gstr1_q', law: 'GST', title: 'GSTR-1 (QRMP)',
        plain: `GSTR-1: quarterly statement for ${q.label}`,
        date: iso(q.endY, q.endM, 13), period: q.id, periodLabel: q.label,
        who, penalty: 'Late fee can apply. Confirm the current amount for a QRMP filer.',
      });
      drafts.push({
        ruleId: 'gstr3b_q', law: 'GST', title: 'GSTR-3B (QRMP)',
        plain: `GSTR-3B: quarterly return and tax payment for ${q.label}`,
        date: iso(q.endY, q.endM, day), period: q.id, periodLabel: q.label,
        who, penalty: `QRMP due date is the ${day}${day === 22 ? 'nd' : 'th'} for your state. Late fee and interest can apply.`,
      });
      for (const slot of [q.m1, q.m2] as const) {
        const label = monthLabel(slot.y, slot.m);
        const key = `${slot.y}-${String(slot.m).padStart(2, '0')}`;
        drafts.push({
          ruleId: 'pmt06', law: 'GST', title: 'PMT-06',
          plain: `PMT-06: tax payment for ${label}`,
          date: nextMonthOn(slot.y, slot.m, 25), period: key, periodLabel: label,
          who, penalty: 'Interest can apply if the monthly tax is paid late. This is a payment, not a return.',
        });
        drafts.push({
          ruleId: 'iff', law: 'GST', title: 'IFF (optional)',
          plain: `IFF: optional invoice upload for ${label}. The window is the 1st to the 13th.`,
          date: nextMonthOn(slot.y, slot.m, 13), period: key, periodLabel: label,
          who, penalty: 'Optional. Upload only if a buyer needs the invoice in their GSTR-2B before the quarter ends.',
          optional: true,
        });
      }
    }
  }

  if (profile.gst === 'composition') {
    for (const q of QUARTERS) {
      drafts.push({
        ruleId: 'cmp08', law: 'GST', title: 'CMP-08',
        plain: `CMP-08: composition tax statement for ${q.label}`,
        date: iso(q.endY, q.endM, 18), period: q.id, periodLabel: q.label,
        who, penalty: 'Late fee and interest can apply. Confirm the current composition rate for your business.',
      });
    }
    drafts.push({
      ruleId: 'gstr4', law: 'GST', title: 'GSTR-4',
      plain: 'GSTR-4: annual return for FY 2025-26',
      date: '2026-06-30', period: 'FY2025-26', periodLabel: 'FY 2025-26',
      who, penalty: 'Late fee can apply. This is the annual return for composition taxpayers.',
    });
    drafts.push({
      ruleId: 'gstr4', law: 'GST', title: 'GSTR-4',
      plain: 'GSTR-4: annual return for FY 2026-27',
      date: '2027-06-30', period: 'FY2026-27', periodLabel: 'FY 2026-27',
      who, penalty: 'Late fee can apply. This is the annual return for composition taxpayers.',
    });
  }

  if (profile.gst === 'monthly' || profile.gst === 'qrmp') {
    const optional = profile.turnover === 'upto2cr';
    drafts.push({
      ruleId: 'gstr9', law: 'GST', title: 'GSTR-9',
      plain: optional
        ? 'GSTR-9 for FY 2025-26 is optional at your turnover (not required up to ₹2 crore).'
        : 'GSTR-9: annual return for FY 2025-26',
      date: '2026-12-31', period: 'FY2025-26', periodLabel: 'FY 2025-26',
      who, penalty: 'Late fee of ₹50, ₹100 or ₹200 a day by turnover band. Please match your band to Notification 15/2025-Central Tax.',
      optional,
    });
    drafts.push({
      ruleId: 'gstr9', law: 'GST', title: 'GSTR-9',
      plain: 'GSTR-9 for FY 2026-27. The 31 December 2027 date is a planning date, not a verified due date.',
      date: '2027-12-31', period: 'FY2026-27', periodLabel: 'FY 2026-27',
      who, penalty: 'Please verify the due date for FY 2026-27 before you rely on it.',
      optional,
      expected: true,
      verifyNote: 'Please verify. Only the FY 2025-26 due date (31 December 2026) is confirmed in the sources used here.',
    });
    if (profile.turnover === 'above5cr') {
      drafts.push({
        ruleId: 'gstr9c', law: 'GST', title: 'GSTR-9C',
        plain: 'GSTR-9C: reconciliation statement with GSTR-9 for FY 2025-26',
        date: '2026-12-31', period: 'FY2025-26', periodLabel: 'FY 2025-26',
        who, penalty: 'Filed with GSTR-9 when turnover is above ₹5 crore. Late fee follows the annual return.',
      });
    }
  }

  if (profile.deductsTds) {
    for (const { y, m } of FY_MONTHS) {
      const label = monthLabel(y, m);
      const march = m === 3;
      drafts.push({
        ruleId: 'tds_dep', law: 'TDS', title: 'TDS deposit',
        plain: march
          ? `TDS deposit for ${label}. March is due on 30 April, not the 7th.`
          : `TDS deposit for ${label}`,
        date: march ? iso(y, 4, 30) : nextMonthOn(y, m, 7),
        period: `${y}-${String(m).padStart(2, '0')}`, periodLabel: label,
        who, penalty: 'Interest is 1% a month or part for late deduction and 1.5% a month or part for late deposit (section 398(3)(a)).',
      });
    }
    const quarters = [
      { id: '2026-Q1', label: 'Q1 (Apr–Jun 2026)', statement: '2026-07-31', cert: '2026-08-15' },
      { id: '2026-Q2', label: 'Q2 (Jul–Sep 2026)', statement: '2026-10-31', cert: '2026-11-15' },
      { id: '2026-Q3', label: 'Q3 (Oct–Dec 2026)', statement: '2027-01-31', cert: '2027-02-15' },
      { id: '2026-Q4', label: 'Q4 (Jan–Mar 2027)', statement: '2027-05-31', cert: '2027-06-15' },
    ];
    for (const q of quarters) {
      drafts.push({
        ruleId: 'tds_ret', law: 'TDS', title: 'TDS statement',
        plain: `TDS quarterly statement for ${q.label} (Form 140, was 26Q)`,
        date: q.statement, period: q.id, periodLabel: q.label,
        who, penalty: 'Late fee is ₹200 a day, capped at the TDS in the statement (section 427).',
      });
      if (profile.hasSalary) {
        drafts.push({
          ruleId: 'tds_ret', law: 'TDS', title: 'TDS statement (salary)',
          plain: `TDS salary statement for ${q.label} (Form 138, was 24Q)`,
          date: q.statement, period: `${q.id}-salary`, periodLabel: q.label,
          who, penalty: 'Late fee is ₹200 a day, capped at the TDS in the statement (section 427).',
        });
      }
      drafts.push({
        ruleId: 'tds_cert', law: 'TDS', title: 'Form 131',
        plain: `Form 131 (was Form 16A) for ${q.label}, within 15 days of the statement due date`,
        date: q.cert, period: q.id, periodLabel: q.label,
        who, penalty: 'Issue the certificate by this date so the payee can see the credit.',
      });
    }
    if (profile.hasSalary) {
      drafts.push({
        ruleId: 'tds_cert', law: 'TDS', title: 'Form 130',
        plain: 'Form 130 (was Form 16) for salary TDS of FY 2026-27',
        date: '2027-06-15', period: 'FY2026-27-salary', periodLabel: 'FY 2026-27',
        who, penalty: 'Due by 15 June after the year.',
      });
    }
  }

  if (!profile.presumptive) {
    const instalments = [
      { date: '2026-06-15', period: '2026-06', pct: '15%', nth: '1st' },
      { date: '2026-09-15', period: '2026-09', pct: '45%', nth: '2nd' },
      { date: '2026-12-15', period: '2026-12', pct: '75%', nth: '3rd' },
      { date: '2027-03-15', period: '2027-03', pct: '100%', nth: '4th' },
    ];
    for (const row of instalments) {
      drafts.push({
        ruleId: 'adv_tax', law: 'Income tax', title: 'Advance tax',
        plain: `Advance tax: ${row.nth} instalment (${row.pct}) for tax year 2026-27`,
        date: row.date, period: row.period, periodLabel: `Tax year 2026-27 · ${row.pct}`,
        who, penalty: 'Interest can apply on a shortfall. Please verify the interest section under the Income-tax Act 2025.',
        verifyNote: 'Please verify the ₹10,000 advance-tax threshold under the Income-tax Act 2025. These dates are shown because your profile is not on the presumptive one-instalment rule.',
      });
    }
  } else {
    drafts.push({
      ruleId: 'adv_tax', law: 'Income tax', title: 'Advance tax',
      plain: 'Advance tax: one instalment (100%) by 15 March 2027 for a presumptive business',
      date: '2027-03-15', period: '2027-03', periodLabel: 'Tax year 2026-27 · presumptive',
      who, penalty: 'Presumptive taxpayers (the old 44AD / 44ADA pattern) pay in one instalment. Please verify the section number in the 2025 Act.',
      verifyNote: 'Please verify that the one-instalment rule still reads the same way in the Income-tax Act 2025.',
    });
  }

  if (profile.audit === 'yes' || profile.audit === 'unsure') {
    drafts.push({
      ruleId: 'itr', law: 'Income tax', title: 'Income-tax return (audit)',
      plain: 'Income-tax return for AY 2026-27 where audit applies, as extended',
      date: '2026-11-21', period: 'AY2026-27', periodLabel: 'AY 2026-27',
      who, penalty: 'Extended by CBDT Circular 7/2026. A late return can mean interest, fee and loss of some claims.',
      optional: profile.audit === 'unsure',
      verifyNote: profile.audit === 'unsure' ? 'Shown because audit is marked "not sure". Ignore it if audit does not apply.' : undefined,
    });
    drafts.push({
      ruleId: 'tax_audit', law: 'Income tax', title: 'Tax audit report',
      plain: 'Tax audit report for AY 2026-27, as extended',
      date: '2026-10-21', period: 'AY2026-27', periodLabel: 'AY 2026-27',
      who, penalty: 'Extended to 21 October 2026 by CBDT Circular 7/2026.',
      optional: profile.audit === 'unsure',
    });
    drafts.push({
      ruleId: 'itr', law: 'Income tax', title: 'Income-tax return (audit, expected)',
      plain: 'Income-tax return for tax year 2026-27 where audit applies. Expected 31 October 2027.',
      date: '2027-10-31', period: 'TY2026-27', periodLabel: 'Tax year 2026-27',
      who, penalty: 'This 2027 date is not verified.',
      expected: true,
      optional: profile.audit === 'unsure',
      verifyNote: 'Please verify. Return dates for tax year 2026-27 (filed in 2027) are not confirmed in the sources used here.',
    });
    drafts.push({
      ruleId: 'tax_audit', law: 'Income tax', title: 'Tax audit report (expected)',
      plain: 'Tax audit report for tax year 2026-27. Expected 30 September 2027, a month before the audit-case return.',
      date: '2027-09-30', period: 'TY2026-27', periodLabel: 'Tax year 2026-27',
      who, penalty: 'This 2027 date is not verified.',
      expected: true,
      optional: profile.audit === 'unsure',
      verifyNote: 'Please verify. The "a month before the return" rule for 2027 is not confirmed.',
    });
  }

  if (profile.audit !== 'yes') {
    if (profile.entity === 'proprietor') {
      drafts.push({
        ruleId: 'itr', law: 'Income tax', title: 'Income-tax return',
        plain: 'Income-tax return for AY 2026-27 (ITR-1 / ITR-2, non-audit individuals)',
        date: '2026-07-31', period: 'AY2026-27-individual', periodLabel: 'AY 2026-27',
        who, penalty: 'A late return can mean a fee and interest. Confirm which form applies to you.',
      });
      drafts.push({
        ruleId: 'itr', law: 'Income tax', title: 'Income-tax return (expected)',
        plain: 'Income-tax return for tax year 2026-27 (individuals, non-audit). Expected 31 July 2027.',
        date: '2027-07-31', period: 'TY2026-27-individual', periodLabel: 'Tax year 2026-27',
        who, penalty: 'This 2027 date is not verified.',
        expected: true,
        verifyNote: 'Please verify. Return dates for tax year 2026-27 are not confirmed.',
      });
    }
    if (profile.entity !== 'proprietor') {
      drafts.push({
        ruleId: 'itr', law: 'Income tax', title: 'Income-tax return (business, non-audit)',
        plain: 'Income-tax return for AY 2026-27 for a non-audit business',
        date: '2026-08-31', period: 'AY2026-27-business', periodLabel: 'AY 2026-27',
        who, penalty: '31 August 2026 is the non-audit business date noted from the Finance Act 2026. Confirm it for your case.',
      });
      drafts.push({
        ruleId: 'itr', law: 'Income tax', title: 'Income-tax return (expected)',
        plain: 'Income-tax return for tax year 2026-27 for a non-audit business. Expected 31 August 2027.',
        date: '2027-08-31', period: 'TY2026-27-business', periodLabel: 'Tax year 2026-27',
        who, penalty: 'This 2027 date is not verified.',
        expected: true,
        verifyNote: 'Please verify. Return dates for tax year 2026-27 are not confirmed.',
      });
    }
  }

  if (profile.pf) {
    for (const { y, m } of FY_MONTHS) {
      const label = monthLabel(y, m);
      drafts.push({
        ruleId: 'pf', law: 'PF', title: 'EPF',
        plain: `EPF ECR and payment for ${label}`,
        date: nextMonthOn(y, m, 15), period: `${y}-${String(m).padStart(2, '0')}`, periodLabel: label,
        who, penalty: 'Damages and interest can apply if the ECR or the payment is late. Confirm the current EPFO rates.',
      });
    }
  }

  if (profile.esic) {
    for (const { y, m } of FY_MONTHS) {
      const label = monthLabel(y, m);
      drafts.push({
        ruleId: 'esic', law: 'ESIC', title: 'ESIC',
        plain: `ESIC contribution for ${label}`,
        date: nextMonthOn(y, m, 15), period: `${y}-${String(m).padStart(2, '0')}`, periodLabel: label,
        who, penalty: 'Payable within 15 days of the month end. Damages can apply if you are late.',
      });
    }
  }

  if (profile.ptState === 'gujarat') {
    if (profile.ptEmployees === 'over20') {
      for (const { y, m } of FY_MONTHS) {
        const label = monthLabel(y, m);
        drafts.push({
          ruleId: 'pt_gj', law: 'PT', title: 'Gujarat professional tax',
          plain: `Gujarat professional tax for ${label} (more than 20 employees)`,
          date: nextMonthOn(y, m, 15), period: `${y}-${String(m).padStart(2, '0')}`, periodLabel: label,
          who, penalty: 'Monthly payment by the 15th when the employer has more than 20 employees. An annual return is also required: please verify that date for your year.',
        });
      }
    } else {
      for (const q of QUARTERS) {
        drafts.push({
          ruleId: 'pt_gj', law: 'PT', title: 'Gujarat professional tax',
          plain: `Gujarat professional tax for ${q.label} (20 or fewer employees)`,
          date: iso(q.endY, q.endM, 15), period: q.id, periodLabel: q.label,
          who, penalty: 'Quarterly payment by the 15th after the quarter when the employer has 20 or fewer employees. Please verify the annual return date.',
        });
      }
    }
  }

  if (profile.ptState === 'karnataka') {
    for (const { y, m } of FY_MONTHS) {
      const label = monthLabel(y, m);
      drafts.push({
        ruleId: 'pt_ka', law: 'PT', title: 'Karnataka professional tax',
        plain: `Karnataka professional tax for ${label}`,
        date: nextMonthOn(y, m, 20), period: `${y}-${String(m).padStart(2, '0')}`, periodLabel: label,
        who, penalty: 'Pay by the 20th of the next month.',
      });
    }
  }

  if (profile.hasStaff) {
    for (const { y, m } of FY_MONTHS) {
      const label = monthLabel(y, m);
      const payBy = nextMonthOn(y, m, 7);
      drafts.push({
        ruleId: 'wages', law: 'Labour', title: 'Wages',
        plain: `Pay ${label} wages before ${formatLong(payBy)} (Code on Wages, section 17). Shown on the 6th so it is paid before the 7th.`,
        date: nextMonthOn(y, m, 6), period: `${y}-${String(m).padStart(2, '0')}`, periodLabel: label,
        who, penalty: 'Monthly wages are to be paid before the 7th of the next month.',
      });
    }
  }

  const byKey = new Map(overrides.map((row) => [`${row.ruleId}|${row.period}`, row]));
  const items = drafts.map((draft) => finish(draft, byKey.get(`${draft.ruleId}|${draft.period}`)));
  items.sort((a, b) => a.date.localeCompare(b.date) || a.law.localeCompare(b.law) || a.title.localeCompare(b.title));
  return items;
}

export function between(items: Occurrence[], start: string, end: string): Occurrence[] {
  return items.filter((item) => item.date >= start && item.date <= end);
}

export function nextDays(items: Occurrence[], today: string, days = 30): Occurrence[] {
  return between(items, today, addIsoDays(today, days));
}

export function thisWeekSummary(items: Occurrence[], today: string): string {
  const upcoming = items.filter((item) => item.date >= today && item.date <= addIsoDays(today, 6) && !item.optional);
  if (!upcoming.length) return 'No due dates in the next 7 days.';
  const first = upcoming[0];
  const noun = upcoming.length === 1 ? 'date' : 'dates';
  return `${upcoming.length} ${noun} in the next 7 days. The nearest is ${first.title} on ${first.weekday} ${formatLong(first.date)}.`;
}

export function maharashtraNote(profile: CalendarProfile): string | null {
  if (profile.ptState !== 'maharashtra') return null;
  return 'Please verify Maharashtra professional tax due dates. They depend on whether your liability is monthly or annual, and that rule is not confirmed here, so no Maharashtra PT date is placed on the calendar.';
}
