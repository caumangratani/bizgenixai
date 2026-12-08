import type { Metadata } from 'next';
import { pageMeta } from '../../seo';
import ServicePage, { type ServiceContent } from '../../services/ServicePage';
import { toolAppNode, toolCreatorNode } from '../_kit/creator';
import Tool from './Tool';

const path = '/tools/compliance-calendar';
const title = 'Compliance Calendar FY 2026-27: GST, TDS, Tax Dates | Bizgenix AI';
const description = 'Free compliance calendar for FY 2026-27: your GST, TDS, advance tax, PF, ESIC and PT due dates in one list, with a phone calendar download.';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  eyebrow: 'Free tool · Compliance calendar',
  parent: { name: 'Free tools', href: '/tools' },
  schemaType: 'none',
  serviceType: 'Compliance calendar',
  h1: 'Compliance calendar: every GST, TDS and tax due date for your business.',
  lead: 'Answer five questions and get only the due dates that apply to you for FY 2026-27: GST returns, TDS deposits and statements, advance tax, PF, ESIC and professional tax. Add them to your phone calendar with reminders; your answers are saved only on your device.',
  primaryCta: 'All free tools',
  contactHref: '/tools',
  secondaryCta: { label: 'TDS calculator', href: '/tools/tds-calculator' },
  tool: <Tool />,
  enquiry: {
    title: 'Want these dates tracked for you?',
    pitch: 'Get a free 15-minute review with our team.',
    buttonLabel: 'Get a free 15-minute review',
    prefill: 'I used the compliance calendar. I want help with: ',
  },
  whatTitle: 'What the calendar keeps in view.',
  whatIntro: 'December 2026 has three dates that many businesses cannot miss. The calendar shows only the ones that match your profile.',
  items: [
    { title: '15 December: advance tax', text: 'The third instalment, 75% of the year’s advance tax, for a business that is not on the one-instalment presumptive rule.' },
    { title: '20 December: GSTR-3B', text: 'Monthly return and tax for November. In 2026 this date falls on a Sunday. The calendar flags it and does not move it.' },
    { title: '31 December: GSTR-9', text: 'Annual return for FY 2025-26. GSTR-9C is added when turnover is above ₹5 crore. Up to ₹2 crore it is marked optional.' },
    { title: 'Your other laws', text: 'TDS deposit and statements, PF, ESIC, professional tax for Gujarat and Karnataka, and wages before the 7th, when you say they apply.' },
  ],
  processTitle: 'How to use it.',
  steps: [
    { title: 'Answer the profile', text: 'Entity, GST (monthly, QRMP or composition) and state, turnover band, TDS, PF, ESIC, professional tax and whether audit or the presumptive scheme applies.' },
    { title: 'Read the next 30 days', text: 'Or switch to the month and the full year through the 2027 filing dates. Optional items, such as IFF, are labelled optional.' },
    { title: 'Tick what is done', text: 'The tick is saved on this device, with the profile. Add another profile if you look after more than one client.' },
    { title: 'Download the phone calendar', text: 'The .ics file has a reminder 3 days before and 1 day before. The same list downloads as Excel or PDF. Nothing is uploaded.' },
  ],
  faqTitle: 'Questions about due dates',
  faqs: [
    { q: 'What is the GSTR-3B due date?', a: 'Monthly filers: the 20th of the next month. QRMP filers: the 22nd after the quarter in Category I states (including Gujarat, Maharashtra and Karnataka) and the 24th in other states.' },
    { q: 'What is the GSTR-1 due date?', a: 'Monthly filers: the 11th of the next month. QRMP filers: the 13th of the month after the quarter. IFF, for the first two months of a quarter, is optional and open from the 1st to the 13th.' },
    { q: 'When is advance tax due?', a: 'For tax year 2026-27 the instalments are 15% by 15 June 2026, 45% by 15 September, 75% by 15 December 2026 and 100% by 15 March 2027. A presumptive business pays one instalment by 15 March. Please verify the ₹10,000 threshold under the Income-tax Act 2025 before you rely on who must pay.' },
    { q: 'What is the last date for GSTR-9 for FY 2025-26?', a: '31 December 2026. It is not required up to ₹2 crore turnover. GSTR-9C is filed with it when turnover is above ₹5 crore. The due date for FY 2026-27 is shown only as an expected planning date.' },
    { q: 'What is the TDS payment due date?', a: 'The 7th of the next month. Tax deducted in March is due on 30 April. A challan-cum-statement case (some rent and section 194M payments) is 30 days from the end of the month.' },
    { q: 'What is the PF and ESIC due date?', a: 'Both are the 15th of the next month: the EPF ECR and payment, and the ESIC contribution.' },
    { q: 'What if a due date falls on a Sunday?', a: 'The calendar says so and leaves the date where it is. Whether your office may shift it is not confirmed here. Please verify before you file on the next working day.' },
    { q: 'How do I add these dates to my phone?', a: 'Download the .ics file and open it on your phone. It carries two reminders, three days before and one day before. Importing the same file again uses the same event id, so the calendar updates instead of duplicating.' },
  ],
  related: [
    { label: 'GST return due dates FY 2026-27', href: '/guides/gst-return-due-dates' },
    { label: 'Advance tax due dates', href: '/guides/advance-tax-due-dates' },
    { label: 'TDS due dates', href: '/guides/tds-due-dates' },
    { label: 'GSTR-9 due date and checklist', href: '/guides/gstr-9-due-date-and-checklist' },
    { label: 'TDS calculator', href: '/tools/tds-calculator' },
    { label: 'GST reconciliation tool', href: '/tools/gst-reconciliation' },
    { label: 'Monthly MIS report format', href: '/guides/monthly-mis-report-format' },
  ],
  extraJsonLd: [
    toolCreatorNode(path),
    toolAppNode({
      path, name: 'Compliance calendar FY 2026-27', description,
      applicationCategory: 'BusinessApplication',
      featureList: ['Profile-based GST, TDS, advance tax, PF, ESIC and professional tax dates', 'Next 30 days, month and full year', 'Phone calendar file with reminders', 'Saved only on your device'],
    }),
  ],
};

export default function Page() {
  return <ServicePage content={content} />;
}
