import type { Metadata } from 'next';
import { pageMeta } from '../../../seo';
import ServicePage, { type ServiceContent } from '../../../services/ServicePage';
import { toolAppNode } from '../../_kit/creator';
import Tool from './Tool';

const path = '/tools/amount-in-words-converter';
const title = 'Amount in Words: Indian Rupees and Paise | Bizgenix AI';
const description = 'Free amount in words converter for Indian rupees, no sign-up. Lakh and crore or international, with paise and a cheque-style line you can copy.';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  tone: 'forest',
  eyebrow: 'Free tool · no sign-up',
  parent: { name: 'Free tools', href: '/tools' },
  schemaType: 'none',
  serviceType: 'Amount in words converter',
  h1: 'Amount in words for Indian rupees, in lakh and crore.',
  lead: 'Type a figure, including paise, and copy the words. Indian format uses lakh and crore. International format uses thousand and million. The cheque-style line hyphenates compound numbers and ends with Only. Nothing is uploaded.',
  primaryCta: 'All free tools',
  contactHref: '/tools',
  secondaryCta: { label: 'Salary slip generator', href: '/tools/salary-slip-generator' },
  tool: <Tool />,
  enquiry: {
    title: 'Putting this on every invoice?',
    pitch: 'The same words belong under the tax invoice total. Tell us if you want that on a PDF with your logo.',
    buttonLabel: 'Ask about invoices',
    prefill: 'I used the amount in words converter. I want help with: ',
  },
  whatTitle: 'What you can copy.',
  whatIntro: 'One line for a cheque or an invoice, and the other numbering system beside it.',
  items: [
    { title: 'Lakh and crore', text: '1,00,000 is one lakh. 1,00,00,000 is one crore. The grouping is the one used on Indian invoices.' },
    { title: 'Paise', text: 'Two digits after the decimal become paise. 32400.50 is thirty-two thousand four hundred and fifty paise.' },
    { title: 'Cheque style', text: 'Thirty-Two, with a hyphen, and the word Only at the end. Turn it off if you want a plainer line.' },
    { title: 'A copy button', text: 'Copy the line you will print. Read it against the figure before it goes on a cheque.' },
  ],
  processTitle: 'How to use it.',
  steps: [
    { title: 'Type the amount', text: 'Use a decimal for paise. Commas are fine: 1,23,456.50.' },
    { title: 'Pick the format', text: 'Indian for a cheque or a tax invoice in India. International when the reader expects million.' },
    { title: 'Copy', text: 'The button copies the line. The other format is one more click.' },
    { title: 'Check it', text: 'A swapped digit in the figure becomes a different sentence. Read both before you sign.' },
  ],
  faqTitle: 'Questions about amount in words',
  faqs: [
    { q: 'Is this amount in words converter free?', a: 'Yes. It runs in the browser with no sign-up. Copying the line does not ask for an email.' },
    { q: 'How do you write rupees in lakh and crore?', a: 'After thousands come lakhs (1,00,000) and then crores (1,00,00,000). This page spells them that way when Indian format is on.' },
    { q: 'How are paise written?', a: 'The two digits after the decimal are spelt after the word “and”, then the word Paise. Fifty paise is .50.' },
    { q: 'What is the cheque style?', a: 'Compound numbers take a hyphen, as in Thirty-Two, and the line ends with Only. That is the line many cheques use.' },
    { q: 'Is the amount uploaded?', a: 'No. Your numbers and files are saved only on your device. Nothing is uploaded.' },
  ],
  related: [
    { label: 'Amount in words in Excel', href: '/guides/amount-in-words-in-excel-indian-rupees' },
    { label: 'Salary slip generator', href: '/tools/salary-slip-generator' },
    { label: 'Bank reconciliation statement', href: '/tools/bank-reconciliation-statement' },
    { label: 'All free tools', href: '/tools' },
  ],
  extraJsonLd: [toolAppNode({
    path, name: 'Amount in words converter', description,
    applicationCategory: 'FinanceApplication',
    featureList: ['Indian lakh and crore', 'International format', 'Paise', 'Cheque style', 'Copy'],
  })],
};

export default function Page() {
  return <ServicePage content={content} />;
}
