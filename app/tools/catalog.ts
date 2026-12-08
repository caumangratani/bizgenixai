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

export type Tool = { name: string; time: string; text: string; href: string; guide?: string };
export type ToolGroup = { id: string; title: string; tools: Tool[] };

const groups: ToolGroup[] = [
  { id: 'gst-tax', title: 'GST and tax', tools: [
    { name: 'GST Reconciliation Tool', time: 'Free', text: 'Match your GSTR-2B with your Tally purchase register. See what matches, what is missing, and the ITC at risk, then download an Excel report.', href: '/tools/gst-reconciliation', guide: '/guides/gstr-2b-vs-purchase-register-reconciliation' },
    { name: 'Compliance calendar', time: 'Free', text: 'GST, TDS, advance tax, PF, ESIC and professional tax dates for FY 2026-27, with an Excel list and a phone calendar file.', href: '/tools/compliance-calendar', guide: '/guides/gst-return-due-dates' },
    { name: 'TDS calculator', time: 'Free', text: 'TDS for FY 2026-27 on salary, rent, professional fees and the other common payments, with interest and the deposit date.', href: '/tools/tds-calculator', guide: '/guides/tds-rate-chart-fy-2026-27' },
    { name: 'GST late fee and interest', time: 'Free', text: 'Central late fee for GSTR-3B and GSTR-1 under section 47, and interest on cash tax at the 18% ceiling in section 50.', href: '/tools/gst-late-fee-interest-calculator', guide: '/guides/gst-late-fee-and-interest-explained' },
  ] },
  { id: 'payroll-hr', title: 'Payroll and HR', tools: [
    { name: 'Salary slip generator', time: 'Free', text: 'A payslip PDF with PF, ESI and professional tax, or a sample team and an Excel register. Saved only on your device.', href: '/tools/salary-slip-generator', guide: '/guides/salary-slip-format' },
    { name: 'PF and ESI calculator', time: 'Free', text: 'Employee and employer EPF, EPS, EDLI, admin and ESI, with the ₹25,000 wage ceiling from 17 September 2026.', href: '/tools/pf-esi-calculator', guide: '/guides/pf-calculation-after-25000-wage-ceiling' },
  ] },
  { id: 'documents', title: 'Documents', tools: [
    { name: 'Amount in words', time: 'Free', text: 'Indian rupees in lakh and crore, or the international spelling, with paise and a cheque-style line you can copy.', href: '/tools/amount-in-words-converter', guide: '/guides/amount-in-words-in-excel-indian-rupees' },
  ] },
  { id: 'finance', title: 'Finance analysis', tools: [
    { name: 'Where Is My Money Stuck?', time: 'Free', text: 'Debtor days, stock days, creditor days and the cash cycle from five Tally figures, and what collecting 15 days faster would free.', href: '/tools/where-is-my-money-stuck', guide: '/guides/cash-conversion-cycle-from-tally' },
    { name: 'Ratio analysis calculator', time: 'Free', text: 'Current ratio, quick ratio, DSCR and the rest, each with its formula, from one balance sheet and profit and loss.', href: '/tools/ratio-analysis-calculator', guide: '/guides/ratio-analysis-formulas' },
    { name: 'Working capital calculator', time: 'Free', text: 'Net working capital, the cash cycle, the turnover method, MPBF and drawing power. Margins stay editable.', href: '/tools/working-capital-calculator', guide: '/guides/working-capital-management' },
    { name: 'Bank reconciliation statement', time: 'Free', text: 'Start from the book balance or match a statement to the bank book. Download the BRS in Excel. Files stay on your device.', href: '/tools/bank-reconciliation-statement', guide: '/guides/bank-reconciliation-statement-format' },
  ] },
  { id: 'ai', title: 'AI', tools: [
    { name: 'The 5-Leak Score', time: 'Free', text: 'Score five leaks from 0 to 2: after-hours enquiries, follow-ups, cash collection, visibility of numbers and owner approvals.', href: '/tools/five-leak-score' },
    { name: 'AI Readiness Score', time: 'Free', text: 'A free AI readiness assessment: eight checks from 0 to 2, covering problem, process, data, owner, team, rules, measurement and budget.', href: '/tools/ai-readiness-score' },
    { name: 'AI prompt generator', time: 'Free', text: 'Pick a role, a task and a tone. Copy a prompt for ChatGPT, Claude or Gemini. The page does not call a model.', href: '/tools/ai-prompt-generator', guide: '/guides/ai-prompts-for-chartered-accountants' },
  ] },
];

// Tools from the 4 PM AI Owner Toolkit (page copy in ./_kit/pages.ts) join their group after the tools above.
for (const page of KIT_PAGES) {
  groups.find(group => group.id === page.group)?.tools.push({ name: page.name, time: page.time, text: page.card, href: `/tools/${page.slug}` });
}
groups.find(group => group.id === 'ai')?.tools.push({ name: '101 AI jobs for business owners', time: 'Free', text: 'Ready prompts for 101 weekly jobs, grouped by leak. Each prompt says what a person still checks. No login.', href: '/tools/ai-jobs' });

export const toolGroups = groups.filter(group => group.tools.length > 0);
