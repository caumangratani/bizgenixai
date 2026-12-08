// One row per statutory rule. `checked` is the date the desk last opened the source.
import type { Law } from './types';
import { CHECKED } from './types';

export type RuleMeta = {
  id: string;
  law: Law;
  title: string;
  sourceLabel: string;
  sourceUrl: string;
  checked: typeof CHECKED;
  /** V official page, V2 two secondary sources, U not verified. */
  status: 'V' | 'V2' | 'U';
};

const gstRule = 'https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule61_v1.00.html';
const qrmp = 'https://tutorial.gst.gov.in/offlineutilities/returns/QRMP_Advisory.pdf';
const iff = 'https://tutorial.gst.gov.in/contextualhelp/Einv/FAQs_IFF.htm';

export const RULES: RuleMeta[] = [
  { id: 'gstr1_m', law: 'GST', title: 'GSTR-1 monthly', sourceLabel: 'GSTR-1 due date (portal help and QRMP advisory)', sourceUrl: qrmp, checked: CHECKED, status: 'V2' },
  { id: 'gstr1_q', law: 'GST', title: 'GSTR-1 quarterly (QRMP)', sourceLabel: 'QRMP advisory', sourceUrl: qrmp, checked: CHECKED, status: 'V2' },
  { id: 'iff', law: 'GST', title: 'IFF (optional)', sourceLabel: 'IFF FAQ on the GST portal', sourceUrl: iff, checked: CHECKED, status: 'V' },
  { id: 'gstr3b_m', law: 'GST', title: 'GSTR-3B monthly', sourceLabel: 'CGST rule 61', sourceUrl: gstRule, checked: CHECKED, status: 'V' },
  { id: 'gstr3b_q', law: 'GST', title: 'GSTR-3B quarterly (QRMP)', sourceLabel: 'CGST rule 61 and QRMP advisory', sourceUrl: gstRule, checked: CHECKED, status: 'V' },
  { id: 'pmt06', law: 'GST', title: 'PMT-06', sourceLabel: 'QRMP advisory', sourceUrl: qrmp, checked: CHECKED, status: 'V2' },
  { id: 'cmp08', law: 'GST', title: 'CMP-08', sourceLabel: 'Composition statement due date', sourceUrl: 'https://pragmachartered.com/blog/gst-return-due-dates', checked: CHECKED, status: 'V2' },
  { id: 'gstr4', law: 'GST', title: 'GSTR-4', sourceLabel: 'Composition annual return', sourceUrl: 'https://pragmachartered.com/blog/gst-return-due-dates', checked: CHECKED, status: 'V2' },
  { id: 'gstr9', law: 'GST', title: 'GSTR-9', sourceLabel: 'Notification 15/2025-Central Tax (copy) and GSTR-9 applicability note', sourceUrl: 'https://gstgyaan.com/storage/pdfs/notification-no-15-2025-central-tax.pdf', checked: CHECKED, status: 'V2' },
  { id: 'gstr9c', law: 'GST', title: 'GSTR-9C', sourceLabel: 'GSTR-9C with GSTR-9 above ₹5 crore', sourceUrl: 'https://www.taxmann.com/post/blog/gstr-9-applicability', checked: CHECKED, status: 'V2' },
  { id: 'tds_dep', law: 'TDS', title: 'TDS deposit', sourceLabel: 'Income-tax deposit FAQ and rule 218', sourceUrl: 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/tax-payments-faq', checked: CHECKED, status: 'V' },
  { id: 'tds_ret', law: 'TDS', title: 'TDS quarterly statement', sourceLabel: 'Quarterly statement dates (forms 138 and 140)', sourceUrl: 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/tax-payments-faq', checked: CHECKED, status: 'V' },
  { id: 'tds_cert', law: 'TDS', title: 'TDS certificate', sourceLabel: 'Form 131 and Form 130 FAQs', sourceUrl: 'https://www.incometaxindia.gov.in/documents/d/guest/form-131-faqs', checked: CHECKED, status: 'V' },
  { id: 'adv_tax', law: 'Income tax', title: 'Advance tax', sourceLabel: 'Section 408 instalments (Act text mirrors)', sourceUrl: 'https://indiacode.ecourtsindia.com/income-tax-act-2025/section/408/', checked: CHECKED, status: 'V2' },
  { id: 'itr', law: 'Income tax', title: 'Income-tax return', sourceLabel: 'CBDT Circular 7/2026 and Finance Act 2026 notes', sourceUrl: 'https://www.incometaxindia.gov.in/documents/d/guest/circular-7-2026-pdf', checked: CHECKED, status: 'V' },
  { id: 'tax_audit', law: 'Income tax', title: 'Tax audit report', sourceLabel: 'CBDT Circular 7/2026; 2027 date not verified', sourceUrl: 'https://www.incometaxindia.gov.in/documents/d/guest/circular-7-2026-pdf', checked: CHECKED, status: 'U' },
  { id: 'pf', law: 'PF', title: 'EPF payment and ECR', sourceLabel: 'EPF Scheme para 38 (secondary) and payroll calendar note', sourceUrl: 'https://www.zfour.in/blog/post/payroll-compliance-calendar-2026-27', checked: CHECKED, status: 'V2' },
  { id: 'esic', law: 'ESIC', title: 'ESIC contribution', sourceLabel: 'ESIC contribution page', sourceUrl: 'https://esic.gov.in/contribution', checked: CHECKED, status: 'V' },
  { id: 'pt_gj', law: 'PT', title: 'Gujarat professional tax', sourceLabel: 'Gujarat profession tax notifications (copies)', sourceUrl: 'https://taxguru.in/goods-and-service-tax/reduction-rate-profession-tax-employment-gujarat.html', checked: CHECKED, status: 'V2' },
  { id: 'pt_ka', law: 'PT', title: 'Karnataka professional tax', sourceLabel: 'Karnataka PT employer FAQ', sourceUrl: 'https://ptax.karnataka.gov.in/ptemployer/FAQ', checked: CHECKED, status: 'V' },
  { id: 'pt_mh', law: 'PT', title: 'Maharashtra professional tax', sourceLabel: 'Maharashtra PT rate schedule. Due date not verified.', sourceUrl: 'https://www.mahagst.gov.in/public/uploads/menufiles/PT%20Rate%20Schedule%20updated%20upto%2031.03.2025%20(1)%20(1).pdf', checked: CHECKED, status: 'U' },
  { id: 'wages', law: 'Labour', title: 'Wages paid before the 7th', sourceLabel: 'Code on Wages section 17 (Ministry handbook)', sourceUrl: 'https://www.labour.gov.in/static/uploads/2026/02/83978455025732b99b0165def80ab171.pdf', checked: CHECKED, status: 'V2' },
];

export const ruleMeta = (id: string) => RULES.find((rule) => rule.id === id)!;
