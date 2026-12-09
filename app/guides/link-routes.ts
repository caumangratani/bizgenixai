// app/guides/link-routes.ts  (NEW FILE)
// Internal-link routing for guides: one topic per guide, three "next step" links per guide
// to money pages (service, product, tool), and a short related-guides list that replaces the
// 62-card "More guides" grid. Anchors are descriptive. No prices, no rival names.
import { guides } from './content';

export type Route = { href: string; label: string };
export type Topic = { id: string; label: string; hub: Route; order: string[]; bridge: string[]; routes: Route[] };

/** Revert switch. true restores the old "every guide links every other guide" grid. Leave false. */
export const FULL_MESH = false;

const GI = '/products/growth-intelligence';
const GI_APP = 'https://gi.bizgenix.ai/';

export const topics: Topic[] = [
  {
    id: 'mis', label: 'MIS reports and month-end',
    hub: { href: '/tally', label: 'Tally, finance and AI guides' },
    order: ['monthly-mis-report-format', 'mis-report-in-tally', 'types-of-mis-reports', 'mis-report-for-manufacturing-company', 'monthly-reports-in-tally', 'tally-weekly-owner-review', 'mis-dashboard-for-small-business'],
    bridge: ['cash-flow-forecast-from-tally', 'chief-value-officer'],
    routes: [{ href: GI, label: 'Growth Intelligence, an AI Chief Value Officer for Tally' }, { href: '/custom-solutions', label: 'custom dashboards and report automation' }, { href: '/resources/monthly-mis-report-format-excel', label: 'free monthly MIS format in Excel' }],
  },
  {
    id: 'cash', label: 'Cash, receivables and ratios',
    hub: { href: '/tally', label: 'Tally, finance and AI guides' },
    order: ['cash-flow-forecast-from-tally', 'cash-conversion-cycle-from-tally', 'recover-pending-payments-from-dealers', 'tally-receivables-dashboard-checklist', 'dead-stock-inventory-ageing-in-tally', 'working-capital-management', 'cash-flow-statement-format', 'ratio-analysis-formulas', 'dscr-interest-coverage-ratio'],
    bridge: ['monthly-mis-report-format', 'tally-weekly-owner-review'],
    routes: [{ href: GI, label: 'Growth Intelligence for Tally businesses' }, { href: '/tools/working-capital-calculator', label: 'working capital calculator' }, { href: '/guides/monthly-mis-report-format', label: 'monthly MIS report format' }],
  },
  {
    id: 'giconn', label: 'Tally, dashboards and AI',
    hub: { href: '/tally', label: 'Tally, finance and AI guides' },
    order: ['tally-dashboard-software-compared', 'tally-connector-business-dashboard', 'connect-tally-to-ai-mcp', 'tally-mcp-ai-assistant', 'ai-in-accounting-for-tally-businesses', 'finance-dashboard-owner-review'],
    bridge: ['monthly-mis-report-format', 'chief-value-officer'],
    routes: [{ href: GI, label: 'Growth Intelligence for Tally businesses' }, { href: GI_APP, label: 'Open the Growth Intelligence app' }, { href: '/guides/mis-report-in-tally', label: 'MIS report in Tally Prime' }],
  },
  {
    id: 'cvo', label: 'Chief Value Officer',
    hub: { href: '/tally', label: 'Tally, finance and AI guides' },
    order: ['chief-value-officer', 'chief-value-officer-ai-finance', 'outsourced-finance-lead'],
    bridge: ['monthly-mis-report-format', 'tally-mcp-ai-assistant'],
    routes: [{ href: GI, label: 'Growth Intelligence, our AI Chief Value Officer' }, { href: GI_APP, label: 'Open the Growth Intelligence app' }, { href: '/guides/monthly-mis-report-format', label: 'monthly MIS report format' }],
  },
  {
    id: 'gst', label: 'GST and TDS',
    hub: { href: '/tools', label: 'Free GST, TDS and business tools' },
    order: ['gst-return-due-dates', 'gstr-2b-vs-purchase-register-reconciliation', 'gst-reconciliation-format-excel', 'itc-mismatch-checklist', 'gstr-1-vs-gstr-3b-reconciliation', 'invoice-management-system-ims-gst', 'gstr-9-due-date-and-checklist', 'tds-due-dates', 'tds-rate-chart-fy-2026-27', 'tds-interest-and-late-fee', 'tds-on-rent', 'tds-on-professional-fees-and-commission', 'advance-tax-due-dates'],
    bridge: ['monthly-mis-report-format', 'cash-flow-forecast-from-tally'],
    routes: [{ href: '/tools/compliance-calendar', label: 'compliance calendar FY 2026-27' }, { href: '/guides/monthly-mis-report-format', label: 'monthly MIS report format' }, { href: GI, label: 'Growth Intelligence for Tally businesses' }],
  },
  {
    id: 'consult', label: 'Choosing and buying AI',
    hub: { href: '/ai-consulting', label: 'AI consulting for Indian SMEs' },
    order: ['how-to-choose-an-ai-consultant-india', 'hire-ai-development-company-india', 'cost-to-build-ai-automation-or-agent', 'evaluate-ai-automation-pilot', 'ai-agents-for-small-business', 'whatsapp-automation-for-business', 'whatsapp-crm-for-indian-sales-teams', 'compare-ai-sales-automation-costs', 'gujarati-voice-ai-agent', 'ai-voice-agent-indian-languages', 'create-whatsapp-link'],
    bridge: ['corporate-ai-training-plan', 'ai-for-excel'],
    routes: [{ href: '/ai-consulting', label: 'AI consulting company for SMEs in India' }, { href: '/ai-automation', label: 'AI automation agency in India' }, { href: '/ai-consultant-ahmedabad', label: 'AI consulting in Ahmedabad' }],
  },
  {
    id: 'train', label: 'AI training for teams',
    hub: { href: '/corporate-ai-training', label: 'Corporate AI training in India' },
    order: ['ai-training-providers-india', 'corporate-ai-training-plan', 'evaluate-corporate-ai-training', 'how-to-choose-an-ai-course-india', 'one-day-ai-workshop-for-business-owners', 'ai-training-in-gujarati-for-small-businesses', 'safe-ai-for-teams-dpdp'],
    bridge: ['how-to-choose-an-ai-consultant-india', 'ai-for-excel'],
    routes: [{ href: '/corporate-ai-training', label: 'corporate AI training in India' }, { href: '/ai-trainer-india', label: 'AI trainer in India: Dr. CA Umang Ratani' }, { href: '/scale-with-ai', label: 'Scale With AI workshops' }],
  },
  {
    id: 'aifree', label: 'AI at work (free guides)',
    hub: { href: '/guides', label: 'All business guides' },
    order: ['ai-for-excel', 'ai-for-chartered-accountants', 'claude-vs-chatgpt-vs-gemini-for-business', 'notebooklm-for-business', 'context-engineering-business-context-file', 'claude-skills-for-business', 'claude-projects-vs-cowork', 'how-to-make-ai-videos-for-business', 'ai-for-retail', 'ai-for-apparel-businesses'],
    bridge: ['corporate-ai-training-plan', 'how-to-choose-an-ai-consultant-india'],
    routes: [{ href: '/corporate-ai-training', label: 'corporate AI training for your team' }, { href: '/resources/ai-prompt-library-for-business', label: '109 free AI prompts for business (PDF)' }, { href: '/tools/ai-readiness-score', label: 'free AI readiness score' }],
  },
];

// Per-guide overrides of the three route links (replaces the topic default).
export const routeOverrides: Record<string, Route[]> = {
  'monthly-mis-report-format': [{ href: GI, label: 'Growth Intelligence, an AI Chief Value Officer for Tally' }, { href: '/custom-solutions', label: 'custom dashboards and report automation' }, { href: '/ai-automation', label: 'automate the month-end report pack' }],
  'types-of-mis-reports': [{ href: GI, label: 'Growth Intelligence, an AI Chief Value Officer for Tally' }, { href: '/resources/monthly-mis-report-format-excel', label: 'free monthly MIS format in Excel' }, { href: '/custom-solutions', label: 'custom dashboards and report automation' }],
  'mis-report-for-manufacturing-company': [{ href: GI, label: 'Growth Intelligence, an AI Chief Value Officer for Tally' }, { href: '/industries/manufacturing', label: 'AI and automation for manufacturers in Gujarat and India' }, { href: '/resources/monthly-mis-report-format-excel', label: 'free monthly MIS format in Excel' }],
  'tally-weekly-owner-review': [{ href: GI, label: 'Growth Intelligence for Tally businesses' }, { href: '/guides/monthly-mis-report-format', label: 'monthly MIS report format' }, { href: '/tools/where-is-my-money-stuck', label: 'Where is my money stuck? calculator' }],
  'cash-flow-forecast-from-tally': [{ href: GI, label: 'Growth Intelligence for Tally businesses' }, { href: '/tools/where-is-my-money-stuck', label: 'Where is my money stuck? calculator' }, { href: '/guides/tally-weekly-owner-review', label: 'weekly Tally review' }],
  'recover-pending-payments-from-dealers': [{ href: GI, label: 'Growth Intelligence for Tally businesses' }, { href: '/tools/where-is-my-money-stuck', label: 'Where is my money stuck? calculator' }, { href: '/ai-automation', label: 'AI automation for payment follow-ups' }],
  'outsourced-finance-lead': [{ href: GI, label: 'Growth Intelligence, our AI Chief Value Officer' }, { href: GI_APP, label: 'Open the Growth Intelligence app' }, { href: '/tally', label: 'Tally, finance and AI guides' }],
  'gstr-2b-vs-purchase-register-reconciliation': [{ href: '/tools/gst-reconciliation', label: 'GST reconciliation tool' }, { href: '/guides/monthly-mis-report-format', label: 'monthly MIS report format' }, { href: GI, label: 'Growth Intelligence for Tally businesses' }],
  'gst-reconciliation-format-excel': [{ href: '/tools/gst-reconciliation', label: 'GST reconciliation tool' }, { href: '/guides/monthly-mis-report-format', label: 'monthly MIS report format' }, { href: GI, label: 'Growth Intelligence for Tally businesses' }],
  'itc-mismatch-checklist': [{ href: '/tools/gst-reconciliation', label: 'GST reconciliation tool' }, { href: '/guides/monthly-mis-report-format', label: 'monthly MIS report format' }, { href: GI, label: 'Growth Intelligence for Tally businesses' }],
  'gstr-1-vs-gstr-3b-reconciliation': [{ href: '/tools/gst-reconciliation', label: 'GST reconciliation tool' }, { href: '/guides/monthly-mis-report-format', label: 'monthly MIS report format' }, { href: GI, label: 'Growth Intelligence for Tally businesses' }],
  'invoice-management-system-ims-gst': [{ href: '/tools/gst-reconciliation', label: 'GST reconciliation tool' }, { href: '/guides/monthly-mis-report-format', label: 'monthly MIS report format' }, { href: GI, label: 'Growth Intelligence for Tally businesses' }],
  'tds-rate-chart-fy-2026-27': [{ href: '/tools/tds-calculator', label: 'TDS calculator FY 2026-27' }, { href: '/guides/monthly-mis-report-format', label: 'monthly MIS report format' }, { href: GI, label: 'Growth Intelligence for Tally businesses' }],
  'tds-interest-and-late-fee': [{ href: '/tools/tds-calculator', label: 'TDS calculator FY 2026-27' }, { href: '/guides/monthly-mis-report-format', label: 'monthly MIS report format' }, { href: GI, label: 'Growth Intelligence for Tally businesses' }],
  'tds-on-rent': [{ href: '/tools/tds-calculator', label: 'TDS calculator FY 2026-27' }, { href: '/guides/monthly-mis-report-format', label: 'monthly MIS report format' }, { href: GI, label: 'Growth Intelligence for Tally businesses' }],
  'tds-on-professional-fees-and-commission': [{ href: '/tools/tds-calculator', label: 'TDS calculator FY 2026-27' }, { href: '/guides/monthly-mis-report-format', label: 'monthly MIS report format' }, { href: GI, label: 'Growth Intelligence for Tally businesses' }],
  'how-to-choose-an-ai-consultant-india': [{ href: '/ai-consulting', label: 'AI consulting company for SMEs in India' }, { href: '/ai-consultant-ahmedabad', label: 'AI consulting in Ahmedabad' }, { href: '/tools/ai-readiness-score', label: 'free AI readiness score' }],
  'hire-ai-development-company-india': [{ href: '/custom-solutions', label: 'custom AI solutions company in India' }, { href: '/ai-solutions-company-india', label: 'AI solutions company in India' }, { href: '/ai-consultant-ahmedabad', label: 'AI consulting in Ahmedabad' }],
  'cost-to-build-ai-automation-or-agent': [{ href: '/custom-solutions', label: 'custom AI solutions company in India' }, { href: '/ai-agent-development', label: 'AI agent development company in India' }, { href: '/ai-consulting', label: 'AI consulting company for SMEs in India' }],
  'evaluate-ai-automation-pilot': [{ href: '/ai-automation', label: 'AI automation agency in India' }, { href: '/ai-automation-ahmedabad', label: 'AI automation in Ahmedabad' }, { href: '/tools/five-leak-score', label: '5-leak score for your business' }],
  'ai-agents-for-small-business': [{ href: '/ai-agent-development', label: 'AI agent development company in India' }, { href: '/ai-automation', label: 'AI automation agency in India' }, { href: '/tools/ai-readiness-score', label: 'free AI readiness score' }],
  'whatsapp-automation-for-business': [{ href: '/products/bizchat', label: 'BizChat WhatsApp automation' }, { href: '/ai-automation', label: 'AI automation agency in India' }, { href: '/tools/five-leak-score', label: '5-leak score for your business' }],
  'whatsapp-crm-for-indian-sales-teams': [{ href: '/products/ai-crm', label: 'AI CRM for Indian sales teams' }, { href: '/products/bizchat', label: 'BizChat WhatsApp automation' }, { href: '/ai-automation', label: 'AI automation agency in India' }],
  'compare-ai-sales-automation-costs': [{ href: '/products/ai-crm', label: 'AI CRM' }, { href: '/products/voice-ai', label: 'Voice AI agent in Gujarati, Hindi and English' }, { href: '/ai-automation', label: 'AI automation agency in India' }],
  'gujarati-voice-ai-agent': [{ href: '/products/voice-ai', label: 'Voice AI agent in Gujarati, Hindi and English' }, { href: '/ai-solutions-company-gujarat', label: 'AI solutions company in Gujarat' }, { href: '/ai-agent-development', label: 'AI agent development company in India' }],
  // Rendered next-step rows must stay at three links. The Indian-languages guide is the next
  // item in this topic, and the Gujarati guide body links to it.
  'ai-voice-agent-indian-languages': [{ href: '/products/voice-ai', label: 'AI voice agent' }, { href: '/guides/gujarati-voice-ai-agent', label: 'Gujarati voice AI agent' }, { href: '/ai-agent-development', label: 'AI agent development company in India' }],
  'mis-dashboard-for-small-business': [{ href: GI, label: 'Growth Intelligence, an AI Chief Value Officer for Tally' }, { href: '/tools/monthly-mis-builder', label: 'free Monthly MIS builder' }, { href: '/guides/monthly-mis-report-format', label: 'monthly MIS report format' }],
  'create-whatsapp-link': [{ href: '/tools/whatsapp-link-generator', label: 'free WhatsApp link generator' }, { href: '/products/bizchat', label: 'BizChat WhatsApp automation' }, { href: '/guides/whatsapp-automation-for-business', label: 'WhatsApp automation for business' }],
  'one-day-ai-workshop-for-business-owners': [{ href: '/scale-with-ai', label: 'Scale With AI workshops' }, { href: '/ai-trainer-ahmedabad', label: 'AI trainer in Ahmedabad' }, { href: '/corporate-ai-training', label: 'corporate AI training in India' }],
  'ai-training-in-gujarati-for-small-businesses': [{ href: '/corporate-ai-training-gujarat', label: 'corporate AI training in Gujarat' }, { href: '/ai-trainer-ahmedabad', label: 'AI trainer in Ahmedabad' }, { href: '/corporate-ai-training', label: 'corporate AI training in India' }],
  'safe-ai-for-teams-dpdp': [{ href: '/corporate-ai-training', label: 'corporate AI training in India' }, { href: '/ai-trainer-india', label: 'AI trainer in India: Dr. CA Umang Ratani' }, { href: '/tools/ai-readiness-score', label: 'free AI readiness score' }],
  'ai-for-excel': [{ href: '/guides/monthly-mis-report-format', label: 'monthly MIS report format' }, { href: '/corporate-ai-training', label: 'corporate AI training for your team' }, { href: '/resources/ai-prompt-library-for-business', label: '109 free AI prompts for business (PDF)' }],
  'ai-for-chartered-accountants': [{ href: '/corporate-ai-training', label: 'corporate AI training for your team' }, { href: '/guides/ai-in-accounting-for-tally-businesses', label: 'AI in accounting for Tally users' }, { href: '/tools/ai-readiness-score', label: 'free AI readiness score' }],
  'ai-for-apparel-businesses': [{ href: '/industries/textile', label: 'AI and automation for textile manufacturers' }, { href: '/corporate-ai-training', label: 'corporate AI training for your team' }, { href: '/resources/ai-prompt-library-for-business', label: '109 free AI prompts for business (PDF)' }],
};

const topicOf = new Map<string, Topic>();
for (const topic of topics) for (const slug of topic.order) topicOf.set(slug, topic);

export function topicFor(slug: string): Topic | undefined { return topicOf.get(slug); }

/** Three "next step" links to money pages. */
export function routesFor(slug: string): Route[] {
  return routeOverrides[slug] ?? topicOf.get(slug)?.routes ?? [];
}

/**
 * Up to eight related guides: the topic's two pinned guides, then the next four in the
 * topic ring, then the topic's two bridge guides. Pinned guides receive the most links;
 * small topics give each guide about two to four. Every guide stays reachable from /guides and /tally.
 */
export function relatedFor(slug: string): string[] {
  const topic = topicOf.get(slug);
  if (!topic) return [];
  const order = topic.order;
  const out: string[] = order.slice(0, 2).filter(s => s !== slug);
  const start = order.indexOf(slug);
  for (let step = 1; step < order.length && out.length < 6; step += 1) {
    const candidate = order[(start + step) % order.length];
    if (candidate !== slug && !out.includes(candidate)) out.push(candidate);
  }
  for (const bridge of topic.bridge) if (bridge !== slug && !out.includes(bridge)) out.push(bridge);
  const known = new Set(guides.map(guide => guide.slug));
  return out.filter(s => known.has(s)).slice(0, 8);
}
