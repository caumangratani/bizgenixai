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
export type Tool = { name: string; time: string; text: string; href: string };
export type ToolGroup = { id: string; title: string; tools: Tool[] };

const groups: ToolGroup[] = [
  { id: 'start-here', title: 'Start here', tools: [
    { name: 'The 5-Leak Score', time: '10 minutes', text: 'Score five leaks from 0 to 2: after-hours enquiries, follow-ups, cash collection, visibility of numbers and owner approvals. See which one to fix first.', href: '/tools/five-leak-score' },
    { name: 'AI Readiness Score', time: '5 minutes', text: 'Score eight checks from 0 to 2: problem, process, data, owner, team, rules, measurement and budget. See whether to fix the basics, run a pilot or build.', href: '/tools/ai-readiness-score' },
  ] },
  { id: 'ai-tools', title: 'AI tools that do the job', tools: [] },
  { id: 'money', title: 'Money and collections', tools: [
    { name: 'Where Is My Money Stuck?', time: 'Five numbers from Tally', text: 'See your debtor days, stock days, creditor days and cash cycle, the money locked in your business, and what collecting 15 days faster would free.', href: '/tools/where-is-my-money-stuck' },
  ] },
  { id: 'gst', title: 'GST tools', tools: [] },
  { id: 'decide', title: 'Decide before you spend', tools: [] },
  { id: 'library', title: 'AI jobs, templates and prompts', tools: [] },
];

export const toolGroups = groups.filter(group => group.tools.length > 0);
