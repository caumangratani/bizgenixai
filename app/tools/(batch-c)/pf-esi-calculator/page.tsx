import type { Metadata } from 'next';
import { pageMeta } from '../../../seo';
import ServicePage, { type ServiceContent } from '../../../services/ServicePage';
import { toolAppNode } from '../../_kit/creator';
import Tool from './Tool';

const path = '/tools/pf-esi-calculator';
const title = 'PF and ESI Calculator: Both Shares | Bizgenix AI';
const description = 'Free PF and ESI calculator, no sign-up. Employee and employer EPF, EPS, EDLI and ESI, with the ₹25,000 wage ceiling from 17 September 2026.';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  tone: 'forest',
  eyebrow: 'Free tool · no sign-up',
  parent: { name: 'Free tools', href: '/tools' },
  schemaType: 'none',
  serviceType: 'PF and ESI calculator',
  h1: 'PF and ESI calculator: what the employee and the employer each pay.',
  lead: 'Enter basic, DA and the pay that sits outside wages. You see employee PF, EPS, employer EPF, EDLI, admin charges and ESI. The wage ceiling is ₹25,000 from 17 September 2026, and ₹15,000 before September 2026. The working stays on this device.',
  primaryCta: 'All free tools',
  contactHref: '/tools',
  secondaryCta: { label: 'Salary slip generator', href: '/tools/salary-slip-generator' },
  tool: <Tool />,
  enquiry: {
    title: 'PF and ESI for the whole team?',
    pitch: 'The salary slip tool builds the payslip as well. Tell us if you want it from the attendance sheet.',
    buttonLabel: 'Ask about payroll',
    prefill: 'I used the PF and ESI calculator. I want help with: ',
  },
  whatTitle: 'What the two challans contain.',
  whatIntro: 'The employee share, which comes out of gross, and the employer share, which sits on top.',
  items: [
    { title: 'EPF 12% and EPS 8.33%', text: 'The employee pays 12% of the PF base. The employer’s 12% is split: 8.33% to EPS up to the ceiling, and the rest to EPF. The PIB note puts the EPS maximum at ₹2,083 from the new ceiling.' },
    { title: 'EDLI and admin', text: '0.5% for EDLI on wages up to the ceiling, and 0.5% admin on the PF base. An establishment with members pays at least ₹500 of admin in the month. One employee’s own share can be less, and the top-up is shown.' },
    { title: 'ESI 0.75% and 3.25%', text: 'On the gross, when you mark the person as covered. The employee share is nil at an average daily wage of ₹176 or less. Rounding up to the next rupee is how the examples are worked; that rounding step was not on the page we could open.' },
    { title: 'The 50% test', text: 'If excluded allowances are more than half of total pay, the extra is added back before PF. The same rule is on the salary slip.' },
  ],
  processTitle: 'How to use it.',
  steps: [
    { title: 'Enter wages', text: 'Basic and DA are wages. HRA and the other allowances you type in the third box are excluded, until the 50% test adds something back.' },
    { title: 'Set the month', text: 'August 2026 and earlier use ₹15,000. From October 2026 the ceiling is ₹25,000. September 2026 is the whole month at ₹25,000, and the page says the day-split is not confirmed.' },
    { title: 'Mark EPS and ESI', text: 'Turn EPS off when the person is not a pension member. Turn ESI on only when they are covered for the contribution period.' },
    { title: 'Read the employer line', text: 'The large figure is what the employer pays on top of gross, including the admin top-up to ₹500 when one employee’s admin is below that.' },
  ],
  faqTitle: 'Questions about PF and ESI',
  faqs: [
    { q: 'Is this PF and ESI calculator free?', a: 'Yes. It runs in the browser with no sign-up. Nothing is filed from this page.' },
    { q: 'What is the EPF wage ceiling in 2026?', a: '₹25,000 a month from 17 September 2026, as stated in the Press Information Bureau release of 23 September 2026, which cites gazette S.O. 5109(E). Before that month the ceiling used here is ₹15,000.' },
    { q: 'How is the employer’s 12% split?', a: '8.33% goes to EPS, on wages up to the ceiling. The PIB note says the maximum pension contribution becomes ₹2,083. The balance of the employer 12% goes to EPF.' },
    { q: 'What are the ESI rates?', a: '0.75% from the employee and 3.25% from the employer, on the gross wages paid, for a person who is covered. The ESIC contribution page is the source named for this. It did not load during this build.' },
    { q: 'When is ESI not deducted from the employee?', a: 'When the average daily wage is ₹176 or less, the employee share is nil. The employer share is still worked.' },
    { q: 'Are the wages uploaded?', a: 'No. Your numbers and files are saved only on your device. Nothing is uploaded.' },
  ],
  related: [
    { label: 'PF after the ₹25,000 ceiling', href: '/guides/pf-calculation-after-25000-wage-ceiling' },
    { label: 'ESI rates and due dates', href: '/guides/esi-contribution-rates-and-due-dates' },
    { label: 'Salary slip generator', href: '/tools/salary-slip-generator' },
    { label: 'Compliance calendar', href: '/tools/compliance-calendar' },
    { label: 'All free tools', href: '/tools' },
  ],
  extraJsonLd: [toolAppNode({
    path, name: 'PF and ESI calculator', description,
    applicationCategory: 'FinanceApplication',
    featureList: ['Employee and employer EPF', 'EPS, EDLI and admin', 'ESI employee and employer', '₹25,000 wage ceiling'],
  })],
};

export default function Page() {
  return <ServicePage content={content} />;
}
