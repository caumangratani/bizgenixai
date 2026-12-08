import type { Metadata } from 'next';
import { pageMeta } from '../../../seo';
import ServicePage, { type ServiceContent } from '../../../services/ServicePage';
import { toolAppNode } from '../../_kit/creator';
import Tool from './Tool';

const path = '/tools/salary-slip-generator';
const title = 'Salary Slip Generator: PF, ESI, PT PDF | Bizgenix AI';
const description = 'Free salary slip generator for India, no sign-up. One payslip PDF or a team from a list, with PF, ESI and professional tax. Saved only on your device.';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  tone: 'forest',
  eyebrow: 'Free tool · no sign-up',
  parent: { name: 'Free tools', href: '/tools' },
  schemaType: 'none',
  serviceType: 'Salary slip generator',
  h1: 'Free salary slip generator for India: one payslip, or the whole team.',
  lead: 'Enter the salary, the days worked and the deductions. You get a payslip PDF with PF, ESI and professional tax, using the ₹25,000 PF wage ceiling in force since 17 September 2026. A sample team of twelve builds every payslip and a payroll register on this device. Nothing is uploaded.',
  primaryCta: 'All free tools',
  contactHref: '/tools',
  secondaryCta: { label: 'PF and ESI calculator', href: '/tools/pf-esi-calculator' },
  tool: <Tool />,
  enquiry: {
    title: 'Want this done every month?',
    pitch: 'Tell us how many people you pay. We will reply about payroll from your own attendance.',
    buttonLabel: 'Ask about payroll',
    prefill: 'I used the salary slip generator. I want help with: ',
  },
  whatTitle: 'What the payslip shows.',
  whatIntro: 'Gross, statutory deductions, net pay in figures and in words, and the employer’s PF and ESI cost.',
  items: [
    { title: 'PF with the new ceiling', text: 'Employee 12%, EPS 8.33% up to the ceiling, employer EPF, EDLI and admin. October 2026 onwards uses ₹25,000. August 2026 and earlier use ₹15,000.' },
    { title: 'ESI when the person is covered', text: '0.75% and 3.25% on the gross paid, rounded up to the next rupee. A person who was covered on 1 October stays covered to 31 March.' },
    { title: 'Professional tax by state', text: 'Gujarat, Maharashtra, Karnataka, West Bengal, Telangana and Andhra Pradesh are worked from the slabs we checked. Tamil Nadu and Madhya Pradesh ask you to type the amount.' },
    { title: 'The 50% wage test', text: 'If excluded pay is more than half of total pay, the extra is added back to wages before PF. The working is shown on the payslip card.' },
  ],
  processTitle: 'How to use it.',
  steps: [
    { title: 'One employee or a CTC', text: 'Type basic, allowances and days. Or enter an annual CTC and take a split that keeps basic at half of pay.' },
    { title: 'Read the net pay', text: 'The card shows PF, ESI, professional tax and the employer cost. Warnings stay on screen if net pay is negative or the wage test adds pay back.' },
    { title: 'Download the PDF', text: 'The PDF is created in the browser when you click. There is no login and no email gate.' },
    { title: 'Or the sample team', text: 'Twelve made-up employees produce a zip of PDFs and an Excel register with PF, ESI, professional tax and a bank list.' },
  ],
  faqTitle: 'Questions about salary slips',
  faqs: [
    { q: 'Is this salary slip generator free?', a: 'Yes. It runs in the browser with no sign-up and no login. The PDF and the Excel register download without a form.' },
    { q: 'What must a salary slip show?', a: 'The month, the employee, earnings, deductions, gross, total deductions and net pay. This one also shows PF, ESI, professional tax and the amount in words.' },
    { q: 'How is PF calculated after the ₹25,000 ceiling?', a: 'From October 2026 the wage ceiling is ₹25,000. Employee PF is 12% of wages up to that ceiling, unless you choose full wages. EPS is 8.33% of wages up to the ceiling, and the rest of the employer 12% goes to EPF.' },
    { q: 'When does ESIC apply?', a: 'Cover is tested on gross wages at the start of the contribution period, 1 April or 1 October. The ceiling used here is ₹21,000, or ₹25,000 where you mark a disability. Crossing the ceiling later in the same period does not end the cover.' },
    { q: 'What is the professional tax in Gujarat and Maharashtra?', a: 'Gujarat: nil up to ₹12,000 a month, otherwise ₹200. Maharashtra, for a man: nil up to ₹7,500, ₹175 up to ₹10,000, then ₹200, and ₹300 in February. A woman in Maharashtra pays nil up to ₹25,000.' },
    { q: 'Is employee data uploaded?', a: 'No. Your numbers and files are saved only on your device. Nothing is uploaded.' },
  ],
  related: [
    { label: 'Salary slip format', href: '/guides/salary-slip-format' },
    { label: 'PF after the ₹25,000 ceiling', href: '/guides/pf-calculation-after-25000-wage-ceiling' },
    { label: 'Professional tax slabs', href: '/guides/professional-tax-slab-by-state' },
    { label: 'CTC to in-hand salary', href: '/guides/ctc-to-in-hand-salary' },
    { label: 'PF and ESI calculator', href: '/tools/pf-esi-calculator' },
    { label: 'All free tools', href: '/tools' },
  ],
  extraJsonLd: [toolAppNode({
    path, name: 'Salary slip generator', description,
    applicationCategory: 'BusinessApplication',
    featureList: ['Payslip PDF', 'PF, ESI and professional tax', 'CTC to in-hand', 'Payroll register Excel', 'Saved only on your device'],
  })],
};

export default function Page() {
  return <ServicePage content={content} />;
}
