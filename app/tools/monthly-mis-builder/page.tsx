// app/tools/monthly-mis-builder/page.tsx
import type { Metadata } from 'next';
import { pageMeta } from '../../seo';
import ServicePage, { type ServiceContent } from '../../services/ServicePage';
import { toolAppNode } from '../_kit/creator';
import Tool from './Tool';

// Free tool (SEO desk, 10 Dec 2026). Targets: mis report 246,000 (broad); mis dashboard 1,900; mis report in excel
// 1,300; mis report format 590; monthly mis report format 390; sales dashboard excel 720; kpi dashboard excel 210
// (Google Ads India via DataForSEO, 10 Dec 2026). Runs in the browser; nothing is sent. Leads to Growth Intelligence.

const path = '/tools/monthly-mis-builder';
const title = 'Monthly MIS Report Builder: Free, Excel and PDF';
const description = 'Free monthly MIS report builder for Indian businesses. Type about 12 numbers from Tally and get KPIs, variances, cash cycle and comments in Excel or PDF.';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  eyebrow: 'Free tool · Monthly MIS builder',
  parent: { name: 'Free tools', href: '/tools' },
  schemaType: 'none',
  serviceType: 'Monthly MIS report builder',
  h1: 'Monthly MIS report builder: a one-page MIS from Tally numbers.',
  lead: 'Free, no sign-up. Type about twelve numbers from your Tally reports and get a one-page monthly MIS: sales against target, gross margin, operating profit, cash, debtor days, stock days, creditor days and the cash cycle, with plain-English comments and the three actions worth taking first. Download it as Excel or PDF.',
  primaryCta: 'Get this every week from Tally',
  contactHref: '/contact?intent=product&product=growth-intelligence#contact-form',
  secondaryCta: { label: 'MIS dashboard guide', href: '/guides/mis-dashboard-for-small-business' },
  tool: <Tool />,
  enquiry: {
    title: 'Tired of building the MIS by hand every month?',
    pitch: 'Growth Intelligence reads Tally read-only and prepares the numbers and the decisions every week.',
    buttonLabel: 'See Growth Intelligence',
    prefill: 'I used the Monthly MIS builder. We use Tally for __ companies and want the MIS every week: ',
  },
  whatTitle: 'What the MIS shows.',
  whatIntro: 'Sixteen figures on one page, each with the comparison that makes it useful.',
  items: [
    { title: 'Sales', text: 'Against target, last month and the same month last year, and how much of it came from the top 5 customers.' },
    { title: 'Margin and profit', text: 'Gross margin %, expenses against budget, operating profit and operating margin.' },
    { title: 'Cash', text: 'Cash and bank, how many days of costs it covers, and whether supplier payments due in 15 days are covered.' },
    { title: 'Working capital', text: 'Debtor days, stock days, creditor days and the cash cycle, plus the share of receivables overdue by more than 60 days.' },
    { title: 'Comments', text: 'Each comment names the rule that triggered it, such as “expenses over budget”, and the amount involved.' },
    { title: 'Three actions', text: 'The three actions with the most money behind them, ready to give an owner and a date.' },
  ],
  processTitle: 'Where to find the numbers in TallyPrime.',
  steps: [
    { title: 'Sales, costs and expenses', text: 'Profit & Loss A/c for the month (Alt+F2 to set the period): Sales Accounts, cost of goods sold or purchases with opening and closing stock, and the indirect expense groups.' },
    { title: 'Cash, debtors and creditors', text: 'Balance Sheet at month end: Cash-in-Hand and Bank Accounts, Sundry Debtors, Sundry Creditors and Closing Stock. For overdue amounts use Outstandings → Receivables with age-wise analysis.' },
    { title: 'Read, then act', text: 'Read the comments with your accountant, give each action an owner and a date, and check them in next month’s MIS.' },
  ],
  faqTitle: 'Questions about the MIS builder',
  faqs: [
    { q: 'What is a monthly MIS report?', a: 'A monthly management information report: the pack of numbers an owner reads to run the business, usually sales, margin, expenses, profit, cash, receivables, payables and stock, each compared with target or last month.' },
    { q: 'Is my data saved or sent anywhere?', a: 'No. The calculation runs in your browser. Nothing you type leaves your device unless you download the file yourself.' },
    { q: 'How are debtor days worked out here?', a: 'Closing debtors divided by this month’s sales, multiplied by 30. Stock days and creditor days use this month’s cost of goods sold the same way. For a steadier figure, use the average of the last three months’ sales.' },
    { q: 'Can I get the MIS in Excel?', a: 'Yes. Download an Excel file with the MIS, your inputs and the comments on separate sheets, or a PDF to share.' },
    { q: 'Does it work for a manufacturing company?', a: 'Yes. Use materials consumed plus direct costs as cost of goods sold. Our guide to the MIS report for a manufacturing company lists the extra numbers a factory should add.' },
    { q: 'Can this come automatically from Tally?', a: 'Yes. Growth Intelligence, the Virtual CVO from Bizgenix AI, reads TallyPrime read-only and shows these numbers by customer, item and branch every week, with the decisions they point to.' },
  ],
  related: [
    { label: 'MIS dashboard for a small business', href: '/guides/mis-dashboard-for-small-business' },
    { label: 'Monthly MIS report format', href: '/guides/monthly-mis-report-format' },
    { label: 'MIS report in Tally', href: '/guides/mis-report-in-tally' },
    { label: 'MIS report for a manufacturing company', href: '/guides/mis-report-for-manufacturing-company' },
    { label: 'Where is my money stuck?', href: '/tools/where-is-my-money-stuck' },
    { label: 'Growth Intelligence', href: '/products/growth-intelligence' },
  ],
  extraJsonLd: [
    toolAppNode({
      path, name: 'Monthly MIS report builder', description,
      applicationCategory: 'FinanceApplication',
      featureList: ['Sales against target, last month and last year', 'Gross margin, expenses against budget, operating profit', 'Debtor, stock and creditor days and the cash cycle', 'Rule-based comments and top three actions', 'Excel and PDF download', 'Nothing stored or sent'],
    }),
  ],
};

export default function Page() {
  return <ServicePage content={content} />;
}
