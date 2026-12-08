import type { Metadata } from 'next';
import { pageMeta } from '../../seo';
import ServicePage, { type ServiceContent } from '../../services/ServicePage';
import { toolAppNode, toolCreatorNode } from '../_kit/creator';
import Tool from './Tool';

const path = '/tools/working-capital-calculator';
const title = 'Working Capital Calculator: MPBF and Drawing Power | Bizgenix AI';
const description = 'Work out net working capital, the cash cycle, the turnover-method limit used for smaller loans, MPBF and drawing power from one balance sheet.';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  eyebrow: 'Free tool · Working capital',
  parent: { name: 'Free tools', href: '/tools' },
  schemaType: 'none',
  serviceType: 'Working capital calculator',
  h1: 'Working capital calculator: how much you need and what the bank will lend.',
  lead: 'Working capital is the money tied up in stock and customer dues, less what suppliers fund. Work out your net working capital, cash cycle, the turnover-method requirement used for smaller loans, MPBF and drawing power, all in one place. Your figures are saved only on your device.',
  primaryCta: 'All free tools',
  contactHref: '/tools',
  secondaryCta: { label: 'Ratio analysis', href: '/tools/ratio-analysis-calculator' },
  tool: <Tool />,
  enquiry: {
    title: 'Preparing for a working capital renewal?',
    pitch: 'Get a free 15-minute review with our team.',
    buttonLabel: 'Get a free 15-minute review',
    prefill: 'I used the working capital calculator. Turnover about ₹__. I want help with: (MIS / bank renewal / cash flow) ',
  },
  whatTitle: 'The four numbers a bank file usually needs.',
  whatIntro: 'Net working capital is the starting point. The limit a bank will discuss depends on which method the sanction uses.',
  items: [
    { title: 'Net working capital', text: 'Current assets minus current liabilities. The cash cycle turns the same figures into days: debtor days plus inventory days, less creditor days.' },
    { title: 'Turnover method', text: 'For a limit up to ₹5 crore: 25% of projected turnover, of which the bank finances 20% and you bring 5%. Above ₹5 crore the page says the method is only a reference.' },
    { title: 'MPBF', text: 'Method I is 75% of current assets minus current liabilities other than the bank. Method II is 75% of current assets, minus those other liabilities. Labelled as an older bank method still seen in CMA files.' },
    { title: 'Drawing power', text: 'Stock and eligible receivables after the margins in your sanction, optionally less unpaid creditors, then capped at the sanctioned limit. You edit every margin.' },
  ],
  processTitle: 'How to use it.',
  steps: [
    { title: 'Enter the balance sheet', text: 'The same figures as the ratio calculator. Load Shree Fasteners if you want a worked example first.' },
    { title: 'Set projected turnover', text: 'The turnover method uses the figure you type, not a guessed one. A projection above ₹5 crore is marked as outside the usual band for this method.' },
    { title: 'Edit the drawing-power margins', text: 'Stock margin, debtor margin, eligible receivables, the sanction and whether unpaid creditors come off stock. The page says your sanction letter sets these.' },
    { title: 'Download or move to the full ratios', text: 'Excel includes the working-capital sheet. The ratio page adds the Schedule III note and every other ratio.' },
  ],
  faqTitle: 'Questions about working capital',
  faqs: [
    { q: 'What is working capital?', a: 'In this calculator, net working capital is current assets minus current liabilities: stock, customer dues, cash and other current assets, less bank finance due now, current maturities, suppliers and other current liabilities.' },
    { q: 'How do banks calculate working capital limits?', a: 'There is no single statutory formula. For many smaller limits the turnover method is used. Older CMA files still show MPBF methods I and II. The drawing power you can actually use is set in the sanction letter. This page shows all three and labels which ones are bank methods.' },
    { q: 'What is the turnover method (20% + 5%)?', a: 'Projected annual turnover times 25% is the requirement. The bank’s share in the method used for limits up to ₹5 crore is 20%, and the borrower’s margin is 5%. Above ₹5 crore, banks usually assess on cash flows or MPBF. The figure is shown for reference, with that note.' },
    { q: 'What is MPBF?', a: 'Maximum permissible bank finance, from the Tandon methods still taught and still printed in many CMA files. Method I is 75% of (current assets minus current liabilities excluding the bank). Method II is 75% of current assets, minus those other current liabilities. It is not described here as a current RBI mandate.' },
    { q: 'How is drawing power calculated?', a: 'Stock after the stock margin, plus eligible receivables after the debtor margin. If you switch it on, unpaid creditors are deducted from stock first. The amount you can draw is the lower of that drawing power and the sanctioned limit, then less what is already outstanding.' },
    { q: 'What is the working capital cycle?', a: 'Debtor days plus inventory days minus creditor days. It is the number of days money stays out in stock and customers after supplier credit. The sister tool “Where is my money stuck?” shows what collecting faster would free.' },
    { q: 'What is the net working capital formula?', a: 'Current assets minus current liabilities. A negative figure means current liabilities are larger than current assets. Debt-equity, separately, is shown as “negative net worth” when equity itself is below zero, rather than as a negative ratio.' },
  ],
  related: [
    { label: 'Working capital for small businesses', href: '/guides/working-capital-management' },
    { label: 'Ratio analysis calculator', href: '/tools/ratio-analysis-calculator' },
    { label: 'Ratio analysis formulas', href: '/guides/ratio-analysis-formulas' },
    { label: 'Cash flow statement format', href: '/guides/cash-flow-statement-format' },
    { label: 'DSCR and interest coverage', href: '/guides/dscr-interest-coverage-ratio' },
    { label: 'Where is my money stuck?', href: '/tools/where-is-my-money-stuck' },
    { label: 'Cash conversion cycle from Tally', href: '/guides/cash-conversion-cycle-from-tally' },
    { label: 'Monthly MIS report format', href: '/guides/monthly-mis-report-format' },
  ],
  extraJsonLd: [
    toolCreatorNode(path),
    toolAppNode({
      path, name: 'Working capital calculator', description,
      applicationCategory: 'FinanceApplication',
      featureList: ['Net working capital and cash cycle', 'Turnover method with the ₹5 crore note', 'MPBF methods I and II, labelled as a bank method', 'Drawing power with editable margins', 'Saved only on your device'],
    }),
  ],
};

export default function Page() {
  return <ServicePage content={content} />;
}
