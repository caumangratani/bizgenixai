export type Law = 'GST' | 'Income tax' | 'TDS' | 'PF' | 'ESIC' | 'PT' | 'Labour';

export type CalendarProfile = {
  id: string;
  name: string;
  entity: 'proprietor' | 'partnership' | 'company';
  gst: 'monthly' | 'qrmp' | 'composition' | 'none';
  gstState: string;
  turnover: 'upto2cr' | '2to5cr' | 'above5cr';
  deductsTds: boolean;
  hasSalary: boolean;
  hasStaff: boolean;
  pf: boolean;
  esic: boolean;
  ptState: 'none' | 'gujarat' | 'karnataka' | 'maharashtra';
  ptEmployees: 'over20' | 'upto20';
  /** Maharashtra professional tax frequency is not verified. Leave unset and the calendar will not invent a date. */
  mhPtFrequency: 'unset' | 'monthly' | 'annual';
  audit: 'yes' | 'no' | 'unsure';
  presumptive: boolean;
};

export type CalendarOverride = {
  ruleId: string;
  period: string;
  /** Previous statutory date, YYYY-MM-DD. */
  oldDate: string;
  /** Extended date, YYYY-MM-DD. */
  newDate: string;
  /** When the extension was announced, YYYY-MM-DD. */
  announcedOn: string;
  source: string;
};

export type Occurrence = {
  id: string;
  ruleId: string;
  law: Law;
  title: string;
  plain: string;
  date: string;
  originalDate?: string;
  extendedNote?: string;
  period: string;
  periodLabel: string;
  who: string;
  penalty: string;
  sourceLabel: string;
  sourceUrl: string;
  optional: boolean;
  /** Shown as expected, not as a verified due date. */
  expected: boolean;
  verifyNote?: string;
  weekday: string;
  sunday: boolean;
  holiday?: string;
  flagged: boolean;
  flagText?: string;
};

export const CHECKED = '2026-12-08';
