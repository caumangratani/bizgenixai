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
  { id: 'ai', title: 'AI for your business', tools: [
    { name: 'AI Readiness Score', time: 'Free', text: 'A free AI readiness assessment: eight checks from 0 to 2, covering problem, process, data, owner, team, rules, measurement and budget.', href: '/tools/ai-readiness-score' },
    { name: 'WhatsApp link generator', time: 'Free', text: 'Make a wa.me chat link and QR code with a pre-filled message, plus AI-written greeting and away messages in English, Hindi, Hinglish or Gujarati.', href: '/tools/whatsapp-link-generator', guide: '/guides/create-whatsapp-link' },
    { name: 'The 5-Leak Score', time: 'Free', text: 'Score five leaks from 0 to 2: after-hours enquiries, follow-ups, cash collection, visibility of numbers and owner approvals.', href: '/tools/five-leak-score' },
  ] },
  { id: 'finance', title: 'Finance analysis', tools: [
    { name: 'Monthly MIS builder', time: 'Free', text: 'Type about twelve numbers from Tally and get a one-page monthly MIS with variances, cash cycle and plain-English comments. Download Excel or PDF.', href: '/tools/monthly-mis-builder', guide: '/guides/mis-dashboard-for-small-business' },
    { name: 'Where Is My Money Stuck?', time: 'Free', text: 'Debtor days, stock days, creditor days and the cash cycle from five Tally figures, and what collecting 15 days faster would free.', href: '/tools/where-is-my-money-stuck', guide: '/guides/cash-conversion-cycle-from-tally' },
    { name: 'Ratio analysis calculator', time: 'Free', text: 'Current ratio, quick ratio, DSCR and the rest, each with its formula, from one balance sheet and profit and loss.', href: '/tools/ratio-analysis-calculator', guide: '/guides/ratio-analysis-formulas' },
    { name: 'Working capital calculator', time: 'Free', text: 'Net working capital, the cash cycle, the turnover method, MPBF and drawing power. Margins stay editable.', href: '/tools/working-capital-calculator', guide: '/guides/working-capital-management' },
  ] },
  { id: 'gst-tax', title: 'GST and tax', tools: [
    { name: 'GST Reconciliation Tool', time: 'Free', text: 'Match your GSTR-2B with your Tally purchase register. See what matches, what is missing, and the ITC at risk, then download an Excel report.', href: '/tools/gst-reconciliation', guide: '/guides/gstr-2b-vs-purchase-register-reconciliation' },
    { name: 'Compliance calendar', time: 'Free', text: 'GST, TDS, advance tax, PF, ESIC and professional tax dates for FY 2026-27, with an Excel list and a phone calendar file.', href: '/tools/compliance-calendar', guide: '/guides/gst-return-due-dates' },
    { name: 'TDS calculator', time: 'Free', text: 'TDS for FY 2026-27 on salary, rent, professional fees and the other common payments, with interest and the deposit date. Rates checked 8 December 2026.', href: '/tools/tds-calculator', guide: '/guides/tds-rate-chart-fy-2026-27' },
  ] },
  { id: 'payroll-hr', title: 'Payroll and HR', tools: [] },
  { id: 'documents', title: 'Documents', tools: [] },
];

// Tools from the 4 PM AI Owner Toolkit (page copy in ./_kit/pages.ts) join their group after the tools above.
for (const page of KIT_PAGES) {
  groups.find(group => group.id === page.group)?.tools.push({ name: page.name, time: page.time, text: page.card, href: `/tools/${page.slug}` });
}
groups.find(group => group.id === 'ai')?.tools.push({ name: '101 AI jobs for business owners', time: 'Free', text: 'Ready prompts for 101 weekly jobs, grouped by leak. Each prompt says what a person still checks. No login.', href: '/tools/ai-jobs' });

export const toolGroups = groups.filter(group => group.tools.length > 0);
