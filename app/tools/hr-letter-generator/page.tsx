import type { Metadata } from 'next';
import { pageMeta } from '../../seo';
import ServicePage, { type ServiceContent } from '../../services/ServicePage';
import { toolAppNode } from '../_kit/creator';
import Tool from './Tool';

const path = '/tools/hr-letter-generator';
const title = 'HR Letter Generator: Offer to Relieving | Bizgenix AI';
const description = 'Free HR letter generator for Indian firms. Offer, appointment, relieving, experience and increment letters on your letterhead. Saved on your device.';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  eyebrow: 'Free tool · HR letters',
  parent: { name: 'Free tools', href: '/tools' },
  schemaType: 'none',
  serviceType: 'HR letter generator',
  h1: 'HR letter generator: offer, appointment, relieving and experience letters on your letterhead.',
  lead: 'Pick a letter, fill the details once, and download it on your letterhead with your logo and signature. The appointment letter includes the fields the central Labour Code rules list. Nothing leaves your device.',
  primaryCta: 'All free tools',
  contactHref: '/tools',
  secondaryCta: { label: 'GST invoice generator', href: '/tools/gst-invoice-generator' },
  tool: <Tool />,
  enquiry: {
    title: 'Want the HR paperwork set up once?',
    pitch: 'Appointment letters, payroll and policies. The download is not held back.',
    buttonLabel: 'Get HR paperwork help',
    prefill: 'I used the HR letter generator for a __-person team. I want help with: (appointment letters under the Labour Codes / payroll / HR policies)',
  },
  whatTitle: 'Letters an employer actually sends.',
  whatIntro: 'Eighteen letters, one letterhead, and the appointment fields listed in the central rules.',
  items: [
    { title: 'Joining', text: 'Offer, appointment, internship offer and confirmation. The offer can carry a salary annexure and the clauses you switch on.' },
    { title: 'During employment', text: 'Increment, promotion, transfer, warning, salary certificate, employment verification, a no-objection letter and a bonafide certificate.' },
    { title: 'Leaving', text: 'Resignation acceptance, relieving letter, experience certificate, internship certificate, full and final settlement and termination.' },
    { title: 'Your letterhead', text: 'Logo and signature saved on this device, shared with the invoice maker. No Bizgenix AI line unless you tick the footer.' },
  ],
  processTitle: 'How to use it.',
  steps: [
    { title: 'Save the letterhead', text: 'Company name, address, logo and the person who signs. A reference series such as HR/26-27/015 is kept on this device.' },
    { title: 'Save the employee', text: 'Name, dates, designation and pay. The next letter reuses the same record.' },
    { title: 'Read the checklist', text: 'The appointment letter ticks the central rule 6 fields and still downloads if one is empty, with a warning.' },
    { title: 'Download', text: 'PDF, a Word file, or copy the text. A CSV of employees can produce a zip of the same letter.' },
  ],
  faqTitle: 'Questions about HR letters',
  faqs: [
    { q: 'What should an appointment letter include under the Labour Codes?', a: 'The central OSHWC Rules 2026, rule 6, list the employee’s name, date of birth, father’s or mother’s name, Aadhaar where the employee consents, the establishment’s LIN, UAN or ESIC number, designation, type of employment, skill category, date of joining, wages as basic and dearness allowance, other allowances, whether EPF and ESIC apply, broad duties, maternity benefit for a woman employee, and the employer’s signature. This is a central rule. State rules may differ. This page is not legal advice.' },
    { q: 'How is an offer letter different from an appointment letter?', a: 'An offer letter sets out the role, pay and the date you want the person to join. The appointment letter is the employment document, and under the central rules it carries the prescribed fields. Issue the appointment letter when the person joins.' },
    { q: 'What is a relieving letter?', a: 'It confirms that the person has been relieved from service on a stated last working day, and usually names the last designation. It is not the same document as an experience certificate, which states the period of service.' },
    { q: 'Experience letter or relieving letter?', a: 'The experience letter states the period and the role. The relieving letter states that the person has been released from service. Many employers issue both.' },
    { q: 'Is an experience certificate mandatory?', a: 'Where the model standing orders apply to an industrial establishment with 300 or more workers, a service certificate is due within 10 days of leaving. Confirm whether those standing orders apply to you.' },
    { q: 'When must full and final be paid?', a: 'The Code on Wages says wages on resignation, removal, retrenchment or closure are payable within two working days. Confirm the date that applies to this employee.' },
    { q: 'Can I add my logo and signature?', a: 'Yes. PNG, JPG or SVG, saved on this device. You can also type the signatory’s name.' },
    { q: 'Is this legal advice?', a: 'No. It is a draft on your letterhead. Warning and termination letters ask you to get advice and to follow your standing orders or service rules before you issue them.' },
  ],
  related: [
    { label: 'Relieving letter format', href: '/guides/relieving-letter-format' },
    { label: 'Experience letter format', href: '/guides/experience-letter-format' },
    { label: 'Appointment letter under the Labour Codes', href: '/guides/appointment-letter-format-labour-codes' },
    { label: 'Offer letter format', href: '/guides/offer-letter-format' },
    { label: 'GST invoice generator', href: '/tools/gst-invoice-generator' },
    { label: 'Compliance calendar', href: '/tools/compliance-calendar' },
  ],
  extraJsonLd: [
    toolAppNode({
      path, name: 'HR letter generator', description,
      applicationCategory: 'BusinessApplication',
      featureList: ['Offer, appointment, relieving and experience letters', 'Labour Code appointment fields', 'Your logo and letterhead', 'Saved only on your device'],
    }),
  ],
};

export default function Page() {
  return <ServicePage content={content} />;
}