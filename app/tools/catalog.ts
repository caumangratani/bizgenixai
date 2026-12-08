// The list of free tools shown on /tools. To add a tool, add one entry to the right group; the hub page, its
// ItemList JSON-LD and the layout pick it up. Every tool lives at /tools/<slug>.
// Address map for the toolkit pages that will be built under /tools: seo-aeo/4pm/4pm-change-list-2026-12-06.md
// ("Plan change" section). Group ids below match it, so those pages land here without renaming:
//   start-here  : six-leak-check, should-ai-do-this-job, what-to-hand-to-ai-first, ai-readiness-score (PR 2)
//   ai-tools    : lead-leak-finder, angry-customer-reply, voice-note-to-sop, business-context-file,
//                 payment-follow-up-call-list, hiring-scorecard-and-interview-kit
//   money       : receivables-aging, top-debtors, whatsapp-payment-reminder, late-payment-interest,
//                 margin-markup-calculator, break-even-calculator
//   gst         : gst-calculator, gst-invoice-generator, gst-quotation-generator, sales-register-gst-summary,
//                 gstin-validator
//   decide      : ai-vs-hiring-cost-calculator, is-it-safe-to-paste-into-ai, speed-to-lead-calculator,
//                 manual-hours-cost-calculator
//   library     : ai-jobs, ai-templates, ai-for-business-owners-workbook, owner-prompt-library
// A group with no tools is not shown.
import { KIT_PAGES } from './_kit/pages';

export type Tool = { name: string; time: string; text: string; href: string };
export type ToolGroup = { id: string; title: string; tools: Tool[] };

const groups: ToolGroup[] = [
  { id: 'start-here', title: 'Start here', tools: [
    { name: 'The 5-Leak Score', time: '10 minutes', text: 'Score five leaks from 0 to 2: after-hours enquiries, follow-ups, cash collection, visibility of numbers and owner approvals. See which one to fix first.', href: '/tools/five-leak-score' },
    { name: 'AI Readiness Score', time: '5 minutes', text: 'Score eight checks from 0 to 2: problem, process, data, owner, team, rules, measurement and budget. See whether to fix the basics, run a pilot or build.', href: '/tools/ai-readiness-score' },
  ] },
  { id: 'ai-tools', title: 'AI tools that do the job', tools: [
    { name: 'AI prompt generator', time: 'One task, three prompts', text: 'Pick a role, a task and a tone. Copy a prompt for ChatGPT, Claude or Gemini. The page does not call a model.', href: '/tools/ai-prompt-generator' },
  ] },
  { id: 'money', title: 'Money and collections', tools: [
    { name: 'Where Is My Money Stuck?', time: 'Five numbers from Tally', text: 'See your debtor days, stock days, creditor days and cash cycle, the money locked in your business, and what collecting 15 days faster would free.', href: '/tools/where-is-my-money-stuck' },
    { name: 'Ratio analysis calculator', time: 'One balance sheet', text: 'Every key ratio from one balance sheet and profit and loss, with the formula, the numbers used, and the Schedule III note where a ratio moves by more than 25%.', href: '/tools/ratio-analysis-calculator' },
    { name: 'Working capital calculator', time: 'The bank’s three methods', text: 'Net working capital, the cash cycle, the turnover method for smaller limits, MPBF and drawing power. Margins stay editable.', href: '/tools/working-capital-calculator' },
    { name: 'Bank reconciliation statement', time: 'Books to the bank', text: 'Start from the book balance or match a statement to the bank book. Download the BRS in Excel. Files stay on your device.', href: '/tools/bank-reconciliation-statement' },
    { name: 'Amount in words', time: 'One figure', text: 'Indian rupees in lakh and crore, or the international spelling, with paise and a cheque-style line you can copy.', href: '/tools/amount-in-words-converter' },
  ] },
  { id: 'gst', title: 'GST tools', tools: [
    { name: 'GST Reconciliation Tool', time: 'Two files, two minutes', text: 'Match your GSTR-2B with your Tally purchase register. See what matches, what is missing on either side, wrong GSTINs, duplicates and the ITC at risk, then download an Excel report.', href: '/tools/gst-reconciliation' },
  ] },
  { id: 'tax-compliance', title: 'Tax and compliance', tools: [
    { name: 'Compliance calendar', time: 'Five questions', text: 'Only the GST, TDS, advance tax, PF, ESIC and professional tax dates that apply to you, with a phone calendar download and reminders.', href: '/tools/compliance-calendar' },
    { name: 'TDS calculator', time: 'One bill or a vendor sheet', text: 'Section, rate, threshold, amount, deposit due date and interest under the Income-tax Act 2025, with the old section numbers beside them.', href: '/tools/tds-calculator' },
    { name: 'GST late fee and interest', time: 'Two dates', text: 'Central late fee for GSTR-3B and GSTR-1 under section 47, and interest on cash tax at the 18% ceiling in section 50.', href: '/tools/gst-late-fee-interest-calculator' },
  ] },
  { id: 'payroll-hr', title: 'Payroll and HR', tools: [
    { name: 'Salary slip generator', time: 'One payslip or a team', text: 'A free payslip PDF with PF, ESI and professional tax, or twelve sample slips and an Excel register. Saved only on your device.', href: '/tools/salary-slip-generator' },
    { name: 'PF and ESI calculator', time: 'One month of wages', text: 'Employee and employer EPF, EPS, EDLI, admin and ESI, with the ₹25,000 wage ceiling from 17 September 2026.', href: '/tools/pf-esi-calculator' },
  ] },
  { id: 'decide', title: 'Decide before you spend', tools: [] },
  { id: 'library', title: 'AI jobs, templates and prompts', tools: [] },
];

// Tools from the 4 PM AI Owner Toolkit (page copy in ./_kit/pages.ts) join their group after the tools above.
for (const page of KIT_PAGES) {
  groups.find(group => group.id === page.group)?.tools.push({ name: page.name, time: page.time, text: page.card, href: `/tools/${page.slug}` });
}
groups.find(group => group.id === 'library')?.tools.push({ name: '101 AI jobs for business owners', time: 'Pick one job a week', text: 'Ready prompts for 101 weekly jobs, grouped by leak: leads, cash, hours, control, visibility and knowledge. Each says what a person still checks.', href: '/tools/ai-jobs' });

export const toolGroups = groups.filter(group => group.tools.length > 0);
