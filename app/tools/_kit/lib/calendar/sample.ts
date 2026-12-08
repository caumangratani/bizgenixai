import type { CalendarProfile } from './types';

export function profile(partial: Partial<CalendarProfile> & Pick<CalendarProfile, 'id'>): CalendarProfile {
  return {
    name: 'Sample',
    entity: 'company',
    gst: 'none',
    gstState: 'Gujarat',
    turnover: 'upto2cr',
    deductsTds: false,
    hasSalary: false,
    hasStaff: false,
    pf: false,
    esic: false,
    ptState: 'none',
    ptEmployees: 'over20',
    mhPtFrequency: 'unset',
    audit: 'no',
    presumptive: false,
    ...partial,
  };
}

/** Company, monthly GST in Gujarat, turnover above ₹5 crore, TDS, PF, ESIC, Gujarat PT, audit. */
export const sampleCompany = (): CalendarProfile => profile({
  id: 'sample-company',
  name: 'Sample Company',
  entity: 'company',
  gst: 'monthly',
  gstState: 'Gujarat',
  turnover: 'above5cr',
  deductsTds: true,
  hasSalary: true,
  hasStaff: true,
  pf: true,
  esic: true,
  ptState: 'gujarat',
  ptEmployees: 'over20',
  audit: 'yes',
});

export const sampleQrmp = (): CalendarProfile => profile({
  id: 'sample-qrmp',
  name: 'Sample Proprietor',
  entity: 'proprietor',
  gst: 'qrmp',
  gstState: 'Gujarat',
  turnover: 'upto2cr',
  presumptive: true,
  audit: 'no',
});

export const sampleQrmpUp = (): CalendarProfile => profile({
  id: 'sample-up',
  name: 'Sample UP',
  entity: 'proprietor',
  gst: 'qrmp',
  gstState: 'Uttar Pradesh',
  turnover: '2to5cr',
});

export const sampleComposition = (): CalendarProfile => profile({
  id: 'sample-cmp',
  name: 'Sample Composition',
  entity: 'proprietor',
  gst: 'composition',
  gstState: 'Gujarat',
  turnover: 'upto2cr',
});

export const sampleSmallTurnover = (): CalendarProfile => profile({
  id: 'sample-small',
  name: 'Sample Small',
  entity: 'proprietor',
  gst: 'monthly',
  gstState: 'Gujarat',
  turnover: 'upto2cr',
});

export const sampleTds = (): CalendarProfile => profile({
  id: 'sample-tds',
  name: 'Sample Deductor',
  entity: 'company',
  deductsTds: true,
  hasSalary: false,
});
