import type { CalendarOverride } from './types';

/** Live extensions. Empty until a dated government order gives both the old date and the new date. */
export const LIVE_OVERRIDES: CalendarOverride[] = [];

/** Notices that are already built into the dates, so the page can say what last changed. */
export const CALENDAR_NOTICES: { announcedOn: string; text: string; source: string }[] = [
  {
    announcedOn: '2026-10-21',
    text: 'AY 2026-27 audit report is 21 October 2026, and the audit-case return is 21 November 2026, as extended by CBDT Circular 7/2026.',
    source: 'https://www.incometaxindia.gov.in/documents/d/guest/circular-7-2026-pdf',
  },
  {
    announcedOn: '2026-12-08',
    text: 'GSTR-9 for FY 2025-26 is on this calendar as 31 December 2026. No later extension is loaded.',
    source: 'https://gstgyaan.com/storage/pdfs/notification-no-15-2025-central-tax.pdf',
  },
  {
    announcedOn: '2026-12-08',
    text: 'Advance tax for tax year 2026-27 includes 15 December 2026 (75%). A Sunday or holiday is flagged and not moved.',
    source: 'https://indiacode.ecourtsindia.com/income-tax-act-2025/section/408/',
  },
];
