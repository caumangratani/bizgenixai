import type { Metadata } from 'next';
import { pageMeta } from '../../seo';
import ServicePage, { type ServiceContent } from '../../services/ServicePage';
import { toolAppNode, toolCreatorNode } from '../_kit/creator';
import Tool from './Tool';

const path = '/tools/ratio-analysis-calculator';
const title = 'Ratio Analysis Calculator: All Financial Ratios | Bizgenix AI';
const description = 'Enter your balance sheet and profit and loss once and get every key ratio with formulas and plain meaning: current, quick, debt-equity, DSCR, ROCE, turnover ratios, plus the Schedule III ratio note in Excel.';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  eyebrow: 'Free tool · Ratio analysis',
  parent: { name: 'Free tools', href: '/tools' },
  schemaType: 'none',
  serviceType: 'Ratio analysis calculator',
  h1: 'Ratio analysis calculator: every key financial ratio from one balance sheet.',
  lead: 'Type your balance sheet and profit and loss figures once and get the liquidity, profitability, efficiency and debt ratios, each with its formula, the numbers used and what it means for your business. It also builds the Schedule III ratio note with the 25% change explanations; your figures are saved only on your device.',
  primaryCta: 'All free tools',
  contactHref: '/tools',
  secondaryCta: { label: 'Working capital calculator', href: '/tools/working-capital-calculator' },
  tool: <Tool />,
  enquiry: {
    title: 'Want these ratios in a monthly MIS?',
    pitch: 'Get a free 15-minute review with our team.',
    buttonLabel: 'Get a free 15-minute review',
    prefill: 'I used the ratio analysis tool. Turnover about ₹__. I want help with: (MIS / bank renewal / cash flow) ',
  },
  whatTitle: 'What one set of figures produces.',
  whatIntro: 'The Schedule III set of 11 ratios, plus the liquidity, margin and days measures an owner actually uses.',
  items: [
    { title: 'Schedule III set', text: 'Current ratio, debt-equity, DSCR, return on equity, inventory turnover, receivables turnover, payables turnover, net capital turnover, net profit ratio, ROCE and return on investment.' },
    { title: 'The 25% test', text: 'A change above 25% against last year is flagged so you can write the reason in the notes to accounts. The reason is yours. The tool does not invent one.' },
    { title: 'Plain meaning', text: 'Each ratio shows the formula, the numbers used and one sentence on what it says. A figure such as 1.33 is labelled as a bank method, not a legal rule.' },
    { title: 'Profit versus cash', text: 'An indirect-method operating cash flow from the two years, so you can see why profit and cash moved differently.' },
  ],
  processTitle: 'How to use it.',
  steps: [
    { title: 'Load the sample or type your own', text: 'Shree Fasteners is a fictional company in ₹ lakh, so you can see every line before you replace it. Switch between ₹ and ₹ lakh. The ratios do not change.' },
    { title: 'Add last year where you have it', text: 'Averages use opening and closing. If last year is blank, the average uses the closing figure and the page says so.' },
    { title: 'Read the Schedule III table', text: 'Copy the rows into your notes, and write a reason wherever the change is above 25%.' },
    { title: 'Download the workbook', text: 'Excel has inputs, ratios, the Schedule III note, working capital and cash flow. The PDF is a short summary. Your logo is not required.' },
  ],
  faqTitle: 'Questions about ratios',
  faqs: [
    { q: 'What is ratio analysis?', a: 'It is reading a balance sheet and a profit and loss account as relationships: how easily bills can be paid, how fast stock and customers turn, how much debt sits against equity, and how much profit the capital earns. One number on its own rarely decides anything.' },
    { q: 'Which ratios does Schedule III require?', a: 'For a company that is not on Ind AS, Division I asks for current ratio, debt-equity, debt service coverage, return on equity, inventory turnover, trade receivables turnover, trade payables turnover, net capital turnover, net profit ratio, return on capital employed and return on investment, with the numerator and the denominator, and an explanation when a ratio moves by more than 25%.' },
    { q: 'What is a good current ratio?', a: 'It depends on the business. MPBF method II is often worked with a current ratio of at least 1.33. That is a bank method used in many CMA files, not a rule in the Companies Act. Your sanction letter is what your bank will use.' },
    { q: 'How is DSCR calculated?', a: 'Profit after tax, plus depreciation and finance cost, divided by finance cost plus lease payments plus principal repaid. A dash means there was no finance cost, lease or principal to cover.' },
    { q: 'What is the inventory turnover ratio?', a: 'Cost of goods sold divided by average inventory. Days are average inventory divided by cost of goods sold, times 365. If there is no stock, the ratio is skipped.' },
    { q: 'What is the interest coverage ratio formula?', a: 'EBIT divided by finance cost. If finance cost is zero the ratio is not shown, with the note “no finance cost”.' },
    { q: 'How is ROCE different from ROE?', a: 'Return on equity is profit after tax divided by average equity: the return for the owners. ROCE is EBIT divided by capital employed (equity plus total debt plus deferred tax): the return on the longer-term money in the business, before interest.' },
    { q: 'Can I use figures in lakh?', a: 'Yes. Switch the unit. Every ratio stays the same. Amounts, including the cash-flow lines, scale by one lakh when you move between ₹ and ₹ lakh.' },
  ],
  related: [
    { label: 'Ratio analysis formulas', href: '/guides/ratio-analysis-formulas' },
    { label: 'Cash flow statement format', href: '/guides/cash-flow-statement-format' },
    { label: 'Working capital for small businesses', href: '/guides/working-capital-management' },
    { label: 'DSCR and interest coverage', href: '/guides/dscr-interest-coverage-ratio' },
    { label: 'Working capital calculator', href: '/tools/working-capital-calculator' },
    { label: 'Where is my money stuck?', href: '/tools/where-is-my-money-stuck' },
    { label: 'Monthly MIS report format', href: '/guides/monthly-mis-report-format' },
    { label: 'MIS report in Tally', href: '/guides/mis-report-in-tally' },
  ],
  extraJsonLd: [
    toolCreatorNode(path),
    toolAppNode({
      path, name: 'Ratio analysis calculator', description,
      applicationCategory: 'FinanceApplication',
      featureList: ['Schedule III ratios with the 25% change flag', 'Liquidity, profitability, efficiency and cover', 'Indirect-method cash flow', 'Excel download', 'Saved only on your device'],
    }),
  ],
};

export default function Page() {
  return <ServicePage content={content} />;
}
