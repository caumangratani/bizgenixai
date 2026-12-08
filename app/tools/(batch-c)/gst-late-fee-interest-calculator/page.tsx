import type { Metadata } from 'next';
import { pageMeta } from '../../../seo';
import ServicePage, { type ServiceContent } from '../../../services/ServicePage';
import { toolAppNode } from '../../_kit/creator';
import Tool from './Tool';

const path = '/tools/gst-late-fee-interest-calculator';
const title = 'GST Late Fee and Interest Calculator | Bizgenix AI';
const description = 'Free GST late fee and interest calculator, no sign-up. GSTR-3B and GSTR-1 under section 47, plus interest on cash tax at the 18% ceiling in section 50.';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  tone: 'forest',
  eyebrow: 'Free tool · no sign-up',
  parent: { name: 'Free tools', href: '/tools' },
  schemaType: 'none',
  serviceType: 'GST late fee and interest calculator',
  h1: 'GST late fee and interest calculator for GSTR-3B and GSTR-1.',
  lead: 'Enter the due date, the date you file, and the tax you pay from the cash ledger. The page works the Central late fee in section 47 and interest at the 18% ceiling in section 50. Lower caps apply to nil returns and smaller taxpayers; check the latest CBIC notification before you pay.',
  primaryCta: 'All free tools',
  contactHref: '/tools',
  secondaryCta: { label: 'Compliance calendar', href: '/tools/compliance-calendar' },
  tool: <Tool />,
  enquiry: {
    title: 'A notice, or a set of late returns?',
    pitch: 'Tell us the period. We will reply about what to check before you pay or reply.',
    buttonLabel: 'Ask about the return',
    prefill: 'I used the GST late fee calculator. I want help with: ',
  },
  whatTitle: 'What is calculated.',
  whatIntro: 'Days late, the Central late fee before any waiver, and interest on the cash portion.',
  items: [
    { title: 'Section 47', text: '₹100 a day under the CGST Act, maximum ₹5,000, for a late GSTR-1 or a late GSTR-3B. That is the text opened on the CBIC repository on 8 December 2026.' },
    { title: 'Nil returns and smaller taxpayers', text: 'Lower caps apply to nil returns and smaller taxpayers. Check the latest CBIC notification. The figure on this page is the amount in section 47.' },
    { title: 'Section 50', text: 'Interest is worked at 18% a year, the ceiling the section names, on tax paid by debiting the electronic cash ledger, for the days after the due date.' },
    { title: 'State tax', text: 'A State GST late fee is a separate levy. It is not added here, because each State Act was not opened for this page.' },
  ],
  processTitle: 'How to use it.',
  steps: [
    { title: 'Pick the return', text: 'GSTR-3B or GSTR-1. The Central late fee in section 47 is the same shape for both. Interest usually belongs to GSTR-3B, where the tax is paid.' },
    { title: 'Enter the two dates', text: 'Days are the filing date minus the due date. Filing on the due date is zero.' },
    { title: 'Enter the cash tax', text: 'Only the part you pay from the electronic cash ledger. Credit used from the ITC ledger is not in this interest line.' },
    { title: 'Read the notes', text: 'The card repeats what was verified and what was left out. Confirm the portal before you pay.' },
  ],
  faqTitle: 'Questions about GST late fee and interest',
  faqs: [
    { q: 'Is this GST late fee calculator free?', a: 'Yes. It runs in the browser with no sign-up. There is nothing to download and nothing to log in for.' },
    { q: 'What is the late fee for a late GSTR-3B?', a: 'Section 47 of the CGST Act sets ₹100 a day, up to ₹5,000. This page uses that amount. Lower caps apply to nil returns and smaller taxpayers; check the latest CBIC notification before you pay.' },
    { q: 'Is the late fee the same for GSTR-1?', a: 'Section 47 covers GSTR-1 and GSTR-3B. The Central amount on this page is the same for both. Lower caps apply to nil returns and smaller taxpayers; check the latest CBIC notification.' },
    { q: 'How is interest on late GST calculated?', a: 'At 18% a year, the ceiling in section 50, on the tax paid from the cash ledger, for the number of days after the due date, using a 365-day year. Rates are as of 8 December 2026.' },
    { q: 'Does a nil return have a different fee?', a: 'Yes. Lower caps apply to nil returns and smaller taxpayers. Check the latest CBIC notification. This page shows the amount in section 47.' },
    { q: 'Are my figures uploaded?', a: 'No. Your numbers and files are saved only on your device. Nothing is uploaded.' },
  ],
  related: [
    { label: 'Late fee and interest explained', href: '/guides/gst-late-fee-and-interest-explained' },
    { label: 'GST return due dates', href: '/guides/gst-return-due-dates' },
    { label: 'Compliance calendar', href: '/tools/compliance-calendar' },
    { label: 'TDS calculator', href: '/tools/tds-calculator' },
    { label: 'All free tools', href: '/tools' },
  ],
  extraJsonLd: [toolAppNode({
    path, name: 'GST late fee and interest calculator', description,
    applicationCategory: 'FinanceApplication',
    featureList: ['GSTR-3B and GSTR-1', 'Section 47 late fee', 'Section 50 interest on cash tax', 'Saved only on your device'],
  })],
};

export default function Page() {
  return <ServicePage content={content} />;
}
