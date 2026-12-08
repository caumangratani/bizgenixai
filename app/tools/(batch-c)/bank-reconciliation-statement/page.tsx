import type { Metadata } from 'next';
import { pageMeta } from '../../../seo';
import ServicePage, { type ServiceContent } from '../../../services/ServicePage';
import { toolAppNode } from '../../_kit/creator';
import Tool from './Tool';

const path = '/tools/bank-reconciliation-statement';
const title = 'Free Bank Reconciliation Statement in Excel | Bizgenix AI';
const description = 'Free bank reconciliation tool, no sign-up. Match a bank statement to the books and download the BRS format in Excel. Files stay on your device.';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  tone: 'forest',
  eyebrow: 'Free tool · no sign-up',
  parent: { name: 'Free tools', href: '/tools' },
  schemaType: 'none',
  serviceType: 'Bank reconciliation statement',
  h1: 'Free bank reconciliation statement: match the bank to your books.',
  lead: 'A bank reconciliation statement explains why the bank balance and the balance in your books differ: cheques not yet presented, deposits not yet credited, and charges or receipts the books do not have yet. Type the figures or drop a CSV, then download the BRS in Excel. Your files stay on your device.',
  primaryCta: 'All free tools',
  contactHref: '/tools',
  secondaryCta: { label: 'GST reconciliation', href: '/tools/gst-reconciliation' },
  tool: <Tool />,
  enquiry: {
    title: 'Several bank accounts each month?',
    pitch: 'Tell us how you keep the bank book. We will reply about doing the match on a schedule.',
    buttonLabel: 'Ask about reconciliation',
    prefill: 'I used the bank reconciliation tool. I want help with: ',
  },
  whatTitle: 'What you get.',
  whatIntro: 'A statement that starts from the books and lands on the bank, plus the lines that still need a voucher.',
  items: [
    { title: 'The standard format', text: 'Balance as per books, add cheques issued but not presented, less deposits not credited, less bank debits, add bank credits, then the balance as per the bank.' },
    { title: 'A match, pass by pass', text: 'Same reference first, then the same amount inside a few days, then a similar narration. One bank credit can match two or more receipts.' },
    { title: 'An Excel file', text: 'The statement, the unmatched lines and a ledger suggestion for charges, interest and transfers.' },
    { title: 'Overdraft', text: 'Mark the balances as overdraft and the signs follow. A worked example is built in.' },
  ],
  processTitle: 'How to prepare a BRS here.',
  steps: [
    { title: 'Start from the books', text: 'Type the book balance and the four kinds of difference, or paste the bank statement and the bank book.' },
    { title: 'Read the difference', text: '₹0.00 means the statement closes. Anything else is shown so you can look for a swapped digit or a missing line.' },
    { title: 'Download Excel', text: 'The workbook is built in the browser. PDF bank statements are not read; export CSV or Excel from the bank.' },
    { title: 'Post what the bank has', text: 'Charges, interest and credits that are only on the statement are listed with a suggested ledger.' },
  ],
  faqTitle: 'Questions about the bank reconciliation statement',
  faqs: [
    { q: 'What is a bank reconciliation statement?', a: 'It is the working that takes the balance in your books to the balance on the bank statement, by listing what one side has and the other does not.' },
    { q: 'Is this bank reconciliation tool free?', a: 'Yes. It runs in the browser with no sign-up. The Excel file downloads without a form.' },
    { q: 'Why do the bank balance and the book balance differ?', a: 'Cheques you issued are not on the statement yet, deposits are not credited yet, or the bank has charged a fee or credited interest that is not in the books.' },
    { q: 'What is the BRS format in Excel?', a: 'One sheet starts from the books and ends at the bank. Further sheets list matched lines, lines only in the books, lines only in the bank, and a ledger suggestion.' },
    { q: 'Can I import the bank statement into Tally?', a: 'TallyPrime has its own bank statement import. This page is for checking the difference and for books kept in Excel. The guide linked below describes the TallyPrime step.' },
    { q: 'Is my statement uploaded?', a: 'No. The file is read in the tab. Nothing is uploaded.' },
  ],
  related: [
    { label: 'BRS format with an example', href: '/guides/bank-reconciliation-statement-format' },
    { label: 'Bank reconciliation in TallyPrime', href: '/guides/bank-reconciliation-in-tallyprime' },
    { label: 'Why the two balances differ', href: '/guides/why-bank-balance-and-book-balance-differ' },
    { label: 'Month-end close checklist', href: '/guides/month-end-close-checklist' },
    { label: 'GST reconciliation tool', href: '/tools/gst-reconciliation' },
    { label: 'All free tools', href: '/tools' },
  ],
  extraJsonLd: [toolAppNode({
    path, name: 'Bank reconciliation statement', description,
    applicationCategory: 'FinanceApplication',
    featureList: ['BRS from the books', 'Match a statement to the bank book', 'Excel download', 'Saved only on your device'],
  })],
};

export default function Page() {
  return <ServicePage content={content} />;
}
