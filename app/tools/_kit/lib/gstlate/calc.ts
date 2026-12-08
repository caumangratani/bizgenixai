// GST late fee and interest. Only figures read from the CBIC Act pages on 8 Dec 2026 are applied.
// Waiver notifications (nil-return rate, turnover caps) did not open, so they are not applied.

export const GST_LATE_CHECKED = '2026-12-08';

export const CGST_LATE_FEE_PER_DAY = 100;
export const CGST_LATE_FEE_CAP = 5000;
/** Section 50(1) names a ceiling, "not exceeding eighteen per cent", not a notified rate by itself. */
export const INTEREST_CEILING = 0.18;

export type ReturnKind = 'GSTR-3B' | 'GSTR-1';

export type LateFeeResult = {
  days: number;
  cgstLateFee: number;
  capApplied: boolean;
  interest: number;
  cashTax: number;
  notes: string[];
};

export function daysLate(dueIso: string, paidIso: string): number {
  const due = day(dueIso);
  const paid = day(paidIso);
  if (!due || !paid) return 0;
  return Math.max(0, paid - due);
}

function day(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return 0;
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

/** CGST late fee under section 47(1): ₹100 a day, maximum ₹5,000, for GSTR-1 and GSTR-3B. */
export function cgstLateFee(days: number): { fee: number; capApplied: boolean } {
  if (days <= 0) return { fee: 0, capApplied: false };
  const raw = days * CGST_LATE_FEE_PER_DAY;
  return { fee: Math.min(raw, CGST_LATE_FEE_CAP), capApplied: raw > CGST_LATE_FEE_CAP };
}

/** Interest at the 18% ceiling in section 50(1), on the tax paid from the cash ledger, using a 365-day year. */
export function gstInterest(cashTax: number, days: number): number {
  if (days <= 0 || cashTax <= 0) return 0;
  const paise = Math.round(cashTax * INTEREST_CEILING * days * 100 / 365);
  return paise / 100;
}

export function lateFeeResult(input: { due: string; paid: string; cashTax: number }): LateFeeResult {
  const days = daysLate(input.due, input.paid);
  const fee = cgstLateFee(days);
  const notes = [
    'This is the Central tax late fee in section 47. State GST late fee is not added.',
    'Lower caps apply to nil returns and smaller taxpayers; check the latest CBIC notification.',
    'Interest is 18% a year, the ceiling in section 50, on tax paid from the cash ledger.',
    'Days are the filing date minus the due date.',
  ];
  return {
    days,
    cgstLateFee: fee.fee,
    capApplied: fee.capApplied,
    interest: gstInterest(Math.max(0, input.cashTax), days),
    cashTax: Math.max(0, input.cashTax),
    notes,
  };
}

export const CBIC_NOTIFICATIONS = 'https://taxinformation.cbic.gov.in/content-page/explore-notification';

export const GST_LATE_SOURCES: { label: string; href: string }[] = [
  { label: 'CGST Act, section 47, as of 8 December 2026', href: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section47_v1.00.html' },
  { label: 'CGST Act, section 50, as of 8 December 2026', href: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section50_v1.00.html' },
  { label: 'CBIC notifications, as of 8 December 2026', href: CBIC_NOTIFICATIONS },
];
