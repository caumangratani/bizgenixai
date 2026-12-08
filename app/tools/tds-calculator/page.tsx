import type { Metadata } from 'next';
import { pageMeta } from '../../seo';
import ServicePage, { type ServiceContent } from '../../services/ServicePage';
import { toolAppNode } from '../_kit/creator';
import Tool from './Tool';

const path = '/tools/tds-calculator';
const title = 'TDS Calculator FY 2026-27: Rate, Interest | Bizgenix AI';
const description = 'Free TDS calculator for FY 2026-27. Pick the payment, see old and new section, rate, threshold, amount, due date and interest. Bulk mode for vendor sheets.';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  eyebrow: 'Free tool · TDS calculator',
  parent: { name: 'Free tools', href: '/tools' },
  schemaType: 'none',
  serviceType: 'TDS calculator',
  h1: 'TDS calculator FY 2026-27: salary, rent and professional fees.',
  lead: 'This free TDS calculator needs no sign-up. Pick the payment, enter the amount and see whether to deduct TDS, the rate, the amount, the deposit due date and any TDS interest or late fee. Rates for FY 2026-27 sit under section 393(1) of the Income-tax Act 2025, shown with the old section numbers; your numbers stay on your device.',
  primaryCta: 'All free tools',
  contactHref: '/tools',
  secondaryCta: { label: 'Compliance calendar', href: '/tools/compliance-calendar' },
  tool: <Tool />,
  enquiry: {
    title: 'Want TDS tracked from your books?',
    pitch: 'Get a free 15-minute review with our team.',
    buttonLabel: 'Get a free 15-minute review',
    prefill: 'I used the TDS calculator. We pay about __ vendors a month and want help with: ',
  },
  whatTitle: 'Section 194C and 194J, and the other rows.',
  whatIntro: 'Old section and new serial, side by side, plus the amount, the due date and the interest if the dates are late.',
  items: [
    { title: 'The right row', text: 'Contractor, professional fees, technical services, rent, commission, interest, purchase of goods, director’s fees, or a payment by an individual who is not a specified person.' },
    { title: 'The year’s running total', text: 'When a yearly limit is crossed on this bill, the working catches up earlier bills that were under the limit. Purchase of goods is taxed only on the amount above ₹50 lakh.' },
    { title: 'No PAN', text: 'The rate becomes the higher of the table rate and 20%, or 5% on purchase of goods. A lower-deduction certificate is not applied when the PAN is missing.' },
    { title: 'Interest, both ways', text: '1% a month for late deduction and 1.5% for late deposit. Calendar months are the default. A 30-day count is shown beside it, because the counting method is not confirmed.' },
  ],
  processTitle: 'How to use it.',
  steps: [
    { title: 'Pick the payment', text: 'The list is in plain English. Each row shows the old section, the section 393(1) serial and the challan code. Codes marked “please verify” are not stated as final.' },
    { title: 'Enter this bill and the year so far', text: 'Add GST only if it is shown separately. The default excludes GST from the base, with a note that this carry-over is not confirmed under the 2025 Act.' },
    { title: 'Add the dates', text: 'Credit or payment, deduction and deposit. March deposits are due on 30 April. The interest panel uses those dates.' },
    { title: 'Or drop a vendor sheet', text: 'Excel or CSV. The tool sorts by party and date, applies the limits in order, and gives a challan summary. A sample sheet is built in.' },
  ],
  faqTitle: 'Questions about TDS',
  faqs: [
    { q: 'What is the TDS limit on rent for FY 2026-27?', a: '₹50,000 for a month or part of a month, when the payer is a specified person. The rate is 10% for land, building or furniture and 2% for plant or machinery. An individual or HUF who is not a specified person follows the old 194IB pattern: 2%, deducted once in the last month of the year or the tenancy.' },
    { q: 'Do sections like 194C still apply?', a: 'For a credit or payment on or before 31 March 2026, the 1961 Act section is the one that applies. From 1 April 2026 the same rates sit in section 393(1) of the Income-tax Act 2025. This calculator shows the new serial first and the old number in brackets, and the old number only when the earlier event is on or before 31 March 2026.' },
    { q: 'Is TDS deducted on the GST amount?', a: 'Where GST is shown separately, the default here excludes it, following CBDT Circular 23/2017 under the 1961 Act. Please verify that this still holds under the Income-tax Act 2025. You can switch the setting and deduct on the gross amount.' },
    { q: 'What if the vendor has no PAN?', a: 'The rate is the higher of the rate in the table and 20%. For purchase of goods the floor is 5%, not 20%. The PAN format is checked (five letters, four digits, one letter). The 4th character is the holder type; a character outside the usual list is flagged for you to verify.' },
    { q: 'What is the interest for late payment of TDS?', a: '1.5% for every month or part of a month from the date of deduction to the date of payment, under section 398(3)(a). Late deduction is 1% from the date it was deductible to the date it was deducted. This page shows a calendar-month count and a 30-day count. Please verify which one applies to your challan.' },
    { q: 'What is the section 194C and 194J rate?', a: 'In this calculator, contractor payments follow the old 194C row and professional or technical fees follow 194J. Both are shown with the section 393(1) serial for FY 2026-27. The rate on the screen is the one for the row you pick, including the no-PAN floor.' },
    { q: 'What is the due date to pay TDS?', a: 'The 7th of the next month. Tax deducted in March is due on 30 April. Challan-cum-statement cases are due 30 days from the end of the month of deduction.' },
    { q: 'Which form replaced 26Q and Form 16A?', a: 'Form 140 is the quarterly statement for non-salary TDS (was 26Q). Form 131 is the certificate (was 16A), due within 15 days of the statement date. Salary uses Form 138 (was 24Q) and Form 130 (was Form 16), due by 15 June after the year.' },
  ],
  related: [
    { label: 'TDS rate chart FY 2026-27', href: '/guides/tds-rate-chart-fy-2026-27' },
    { label: 'TDS on rent', href: '/guides/tds-on-rent' },
    { label: 'TDS on professional fees and commission', href: '/guides/tds-on-professional-fees-and-commission' },
    { label: 'TDS interest and late fee', href: '/guides/tds-interest-and-late-fee' },
    { label: 'Compliance calendar', href: '/tools/compliance-calendar' },
    { label: 'GST reconciliation tool', href: '/tools/gst-reconciliation' },
    { label: 'Monthly MIS report format', href: '/guides/monthly-mis-report-format' },
  ],
  extraJsonLd: [
    toolAppNode({
      path, name: 'TDS calculator FY 2026-27', description,
      applicationCategory: 'FinanceApplication',
      featureList: ['Section 393(1) with old section numbers', 'Thresholds, no-PAN rate, interest and late fee', 'Bulk mode for a vendor sheet', 'Saved only on your device'],
    }),
  ],
};

export default function Page() {
  return <ServicePage content={content} />;
}
