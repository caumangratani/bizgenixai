export const INVOICE_CHECKED = '2026-12-08';

export const INVOICE_SOURCES: { label: string; href: string }[] = [
  { label: 'CGST rule 46, tax invoice particulars', href: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html' },
  { label: 'Notification 78/2020, HSN digits', href: 'https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-78-central-tax-english-2020.pdf' },
  { label: 'CGST rule 48, invoice copies', href: 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule48_v1.00.html' },
  { label: 'E-invoice turnover, Notification 10/2023', href: 'https://einvoice6.gst.gov.in/content/einvoice-mandate/' },
  { label: 'GST rate slabs from 22 September 2025 (PIB)', href: 'https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2168426&lang=2&reg=48' },
];

/** Main slabs since 22 Sep 2025. Special rates stay available for specific goods. 12% and 28% are only for older documents. */
export const RATE_NOTE = 'Main slabs since 22 September 2025 are 5%, 18% and 40%. Rates of 0%, 0.25%, 1.5% and 3% still apply to specific goods. 12% and 28% are listed only for an older document. Confirm the rate on the CBIC notification before you use it.';
