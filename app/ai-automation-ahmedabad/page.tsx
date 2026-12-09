import type { Metadata } from 'next';
import { pageMeta } from '../seo';
import ServicePage, { type ServiceContent } from '../services/ServicePage';

// AI automation, Ahmedabad (Claude, release 11, 6 Dec 2026). Distinct from /ai-consultant-ahmedabad (consulting) and
// /ai-automation (India). Facts from FACTS.md and /ai-automation.

const title = 'AI Automation in Ahmedabad: Prototype in 7–10 Days';
const description = 'Bizgenix AI automates follow-ups, reminders, document checks and reports for Ahmedabad firms on Tally, Excel and WhatsApp. Prototype in 7–10 working days.';

export const metadata: Metadata = pageMeta({ title, description, path: '/ai-automation-ahmedabad' });

const content: ServiceContent = {
  path: '/ai-automation-ahmedabad',
  eyebrow: 'AI automation in Ahmedabad',
  serviceType: 'AI automation and workflow automation',
  areaServedCity: 'Ahmedabad',
  h1: 'AI automation company in Ahmedabad, built on the tools you already use.',
  lead: 'Bizgenix AI is an AI automation company in Ahmedabad that takes over the repeat work between Tally, Excel, email and WhatsApp: follow-ups, payment reminders, document checks and daily reports. The team has built 110+ AI solutions and automations for 60+ organisations across 20+ industries, and shows a working prototype on your real data in 7–10 working days.',
  primaryCta: 'Show us one workflow',
  whatTitle: 'Work we automate most often.',
  whatIntro: 'Each one starts with a written rule for what good looks like. AI then does the repeat part.',
  items: [
    { title: 'Payment reminders', text: 'A daily list of who is overdue and by how much, with polite reminders on WhatsApp and email, and the hard calls sent to a person.' },
    { title: 'Lead and quotation follow-up', text: 'Every enquiry gets an owner and a next date. Quotes that go quiet are flagged and the follow-up is drafted.' },
    { title: 'WhatsApp replies', text: 'First replies, catalogue and price-range answers, and order status on WhatsApp, with a handover to your team when needed.' },
    { title: 'Document checking', text: 'Bills, purchase orders and forms checked against your rules before they reach the approver.' },
    { title: 'Reports from Tally and Excel', text: 'The weekly numbers prepared and sent without someone rebuilding a sheet by hand.' },
    { title: 'Email triage', text: 'Incoming mail sorted, summarised and routed, with draft replies for the routine ones.' },
  ],
  extra: {
    title: 'Is a workflow ready to automate?',
    intro: 'Three quick tests we apply before quoting.',
    items: [
      { title: 'It repeats', text: 'The task happens daily or weekly in roughly the same way. One-off work is rarely worth automating.' },
      { title: 'The rule can be written down', text: 'If the owner decides each case by feel, we write the rule first. AI makes a clear process faster. It does not repair an unclear one.' },
      { title: 'The data exists somewhere', text: 'In Tally, a sheet, an inbox or WhatsApp. If it lives only in someone’s head, capturing it is step one.' },
    ],
  },
  proofTitle: 'Published work.',
  proofIntro: 'Automation projects you can read about, and our own workshop in the city.',
  proof: [
    { label: 'Una Homes: AI-powered RA bill verification', slug: 'una-homes' },
    { label: 'Bhaskar Silk Mills, Surat: textile operations and reporting', slug: 'bhaskar-silk-mills' },
    { label: 'Just Roofing Solutions: ERP operations and analytics system', slug: 'just-roofing' },
    { label: 'Scale With AI, Ahmedabad, 31 October 2026, Hyatt Ahmedabad: our workshop for business owners', href: '/scale-with-ai/ahmedabad-october-2026' },
    { label: 'AI consultant in Ahmedabad', href: '/ai-consultant-ahmedabad' },
    { label: 'All 18 implementations', href: '/case-studies' },
  ],
  processTitle: 'How it starts.',
  steps: [
    { title: 'One workflow', text: 'Come to our office on Science City Road or get on a call, and walk us through one task from start to finish.' },
    { title: 'Prototype on your data', text: 'In 7–10 working days you see it working on your own records, with a person approving anything that touches money or customers.' },
    { title: 'Go live and measure', text: 'We agree what will be measured for the first month, then move to the next workflow only when this one runs without you.' },
  ],
  faqs: [
    { q: 'Which company does AI automation in Ahmedabad?', a: 'Bizgenix AI, on Science City Road in Sola, Ahmedabad, builds AI automations for owner-led businesses on top of Tally, Excel, email and WhatsApp.' },
    { q: 'Can we visit your office in Ahmedabad?', a: 'Yes. Our office is at G-13, Silver Radiance-2, Science City Road, Sola, Ahmedabad 380060. Book a time first so the right person is there to look at your workflow.' },
    { q: 'What can be automated in a small business?', a: 'The work that repeats and follows a rule: payment reminders, lead and quotation follow-up, first replies on WhatsApp, checking bills against rates, and weekly reports from Tally or Excel.' },
    { q: 'Do we have to change our software?', a: 'Usually not. Most automations sit on top of the tools you already use, such as Tally, Excel, Gmail and WhatsApp.' },
    { q: 'How long does it take?', a: 'A working prototype on your real data takes 7–10 working days after the scope is agreed. The full build depends on scope and integrations.' },
    { q: 'How much does AI automation cost?', a: 'It depends on the workflow, the data and the integrations, so it is quoted after a scope discussion. Ready products have published prices, for example BizChat at ₹50,000 a year + GST.' },
    { q: 'Will AI send messages to customers without anyone checking?', a: 'Only where you decide it should. Anything that quotes a price, or reaches a customer, a bank or your accounts, gets a human approval unless you set a rule that allows it.' },
    { q: 'Not sure where to start?', a: 'Take the free AI readiness score or the 5-leak score. Both take a few minutes and point to the first workflow to fix.' },
  ],
  guides: { links: [
    { label: 'WhatsApp automation for business: what you can automate', href: '/guides/whatsapp-automation-for-business' },
    { label: 'How to evaluate an AI automation pilot', href: '/guides/evaluate-ai-automation-pilot' },
    { label: 'What drives the cost of an AI automation or agent', href: '/guides/cost-to-build-ai-automation-or-agent' },
    { label: 'AI agent development', href: '/ai-agent-development' },
  ] },
  related: [
    { label: 'AI automation (India)', href: '/ai-automation' },
    { label: 'AI consultant in Ahmedabad', href: '/ai-consultant-ahmedabad' },
    { label: 'AI solutions company in Gujarat', href: '/ai-solutions-company-gujarat' },
    { label: 'BizChat on WhatsApp', href: '/products/bizchat' },
    { label: 'Free tool: AI readiness score', href: '/tools/ai-readiness-score' },
    { label: 'Free tool: the 5-leak score', href: '/tools/five-leak-score' },
    { label: 'Contact and directions', href: '/contact' },
  ],
};

export default function AiAutomationAhmedabadPage() {
  return <ServicePage content={content} />;
}
