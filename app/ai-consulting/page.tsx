import type { Metadata } from 'next';
import Link from '../InternalLink';
import { pageMeta } from '../seo';
import ServicePage, { type ServiceContent } from '../services/ServicePage';

const title = 'AI Consulting Company for SMEs in India | Bizgenix AI';
const description = 'Bizgenix AI is an AI consulting and build company for Indian SMEs. 110+ AI solutions built for 60+ organisations in 20+ industries. Plan, pilot and build.';

export const metadata: Metadata = pageMeta({ title, description, path: '/ai-consulting' });

const content: ServiceContent = {
  path: '/ai-consulting',
  eyebrow: 'AI Consulting',
  serviceType: 'AI consulting services',
  h1: 'AI consulting company for Indian SMEs and owner-led businesses.',
  lead: 'Bizgenix AI is an AI consulting company for Indian SMEs: we find the one job where AI will pay back first, check the data it needs, and then build it, so the advice ends in a working system. The team has built 110+ AI solutions and automations for 60+ organisations across 20+ industries, led by founder Dr. CA Umang Ratani.',
  note: <>Before you call: take the <Link href="/tools/ai-readiness-score">free AI readiness assessment</Link> and read <Link href="/guides/how-to-choose-an-ai-consultant-india">how to choose an AI consultant in India</Link>.</>,
  primaryCta: 'Book a first conversation',
  whatTitle: 'What the engagement covers.',
  whatIntro: 'AI strategy and AI implementation for owner-led Indian businesses, led by Dr. CA Umang Ratani and delivered by the Bizgenix AI team.',
  items: [
    { title: 'Use-case assessment', text: 'We sort your tasks into what AI should do, what people should keep, and what is not worth touching yet.' },
    { title: 'Data readiness', text: 'Money, customers, products and knowledge: the four registers are cleaned before anything is built on them.' },
    { title: 'A phased implementation plan', text: 'Agree a pilot, acceptance criteria and a responsible owner before committing to a wider rollout. Timing depends on scope, data readiness and integrations.' },
    { title: 'Build or buy decisions', text: 'An independent view on whether a ready product, a custom build or no software at all is the right answer.' },
    { title: 'Vendor evaluation', text: 'One question for every AI vendor: show the smallest real outcome, with evidence, before the larger order.' },
    { title: 'Team adoption', text: 'The conversation with your team happens before the tools arrive, so the people who will use AI help shape it.' },
  ],
  proofTitle: 'What this looks like when it is built.',
  proofIntro: 'Explore our published project descriptions to understand the kinds of workflows the team works on. Confirm the relevant scope and evidence during your discussion.',
  proof: [
    { label: 'Textile operations and reporting', slug: 'bhaskar-silk-mills' },
    { label: 'AI-powered RA bill verification', slug: 'una-homes' },
    { label: 'A knowledge copilot with source-backed answers', slug: 'spectrum-dyes' },
    { label: 'Franchise operations control system', slug: 'waffle-castle' },
    { label: 'ERP operations and analytics system', slug: 'just-roofing' },
    { label: 'One system for the whole business', slug: 'sanjay-jain-scaleos' },
  ],
  processTitle: 'How we work with you.',
  steps: [
    { title: 'A first conversation', text: 'You describe where time, cash or visibility is being lost. We tell you plainly whether AI is the right tool for it.' },
    { title: 'Assessment and plan', text: 'We map the use cases, check the data they depend on and agree the first task, its owner and its test.' },
    { title: 'Prototype, then build', text: 'You see it working on your own data before the full build. The plan is revised from what the prototype shows.' },
  ],
  faqs: [
    { q: 'Who leads AI consulting at Bizgenix AI?', a: 'Dr. CA Umang Ratani is the founder of Bizgenix AI. Founder-led business assessment connects with the team delivering custom solutions, products and practical AI training.' },
    { q: 'What happens in the first 30 days?', a: 'A first conversation, then an assessment of your workflows and data, a written plan with one first task, its owner and its acceptance test, and a prototype on your own data. The plan is revised from what the prototype shows.' },
    { q: 'Should we hire an AI consultant, an AI agency or an in-house person?', a: 'Hire a consultant to decide what to do, an agency to build it, and an in-house person once AI work is continuous. Bizgenix AI covers the first two and trains the person who will own it.' },
    { q: 'How much does AI consulting cost?', a: 'Fees depend on the assessment, workflow, integrations, delivery scope and ongoing support. Share your current process and desired outcome for a scoped proposal; there is no single price for every project.' },
    { q: 'Should we buy an AI product or build a custom solution?', a: 'Evaluate a product when its workflow fits your requirements. Consider custom development when essential integrations, processes or controls need adaptation. Compare implementation, maintenance and human review as well as licence fees.' },
    { q: 'What should we prepare for the first conversation?', a: 'Bring one workflow, your current tools, the people who use it, the problem to resolve and your target timeline. Use anonymised examples initially and agree a secure process before sharing confidential records.' },
    { q: 'What does an AI consultant do?', a: 'An AI consultant identifies where AI will pay back in a business, checks whether the data and processes are ready, chooses between buying and building, and guides implementation until the system is in daily use.' },
    { q: 'How is this different from buying an AI tool?', a: 'A tool solves one task for everyone. Consulting starts from your business: which task matters most, what data it needs and who will own it. Sometimes the answer is a tool you already pay for.' },
    { q: 'Do we need clean data before we start?', a: 'Not before we start, but before anything is built. Data readiness is part of the engagement, and it is usually where the first results come from.' },
    { q: 'How long before we see something working?', a: 'Timing is agreed after reviewing the workflow, access, data and integration dependencies. Start with a bounded pilot and an acceptance test; a fixed delivery date is not promised before scoping.' },
    { q: 'Do you work with businesses outside Ahmedabad?', a: 'Yes. Our office is in Ahmedabad and we work with businesses across India, in person and remotely.' },
    { q: 'Can you train our team as part of the engagement?', a: 'Yes. Corporate AI workshops and the Scale With AI programme run alongside consulting when the team needs them.' },
  ],
  guides: { links: [
    { label: 'Hiring an AI development company in India', href: '/guides/hire-ai-development-company-india' },
    { label: 'What drives the cost of an AI automation or agent', href: '/guides/cost-to-build-ai-automation-or-agent' },
    { label: 'How to evaluate an AI automation pilot', href: '/guides/evaluate-ai-automation-pilot' },
    { label: '5-leak score: where a business loses time and money', href: '/tools/five-leak-score' },
  ] },
  related: [
    { label: 'Free AI readiness assessment', href: '/tools/ai-readiness-score' },
    { label: 'How to choose an AI consultant in India', href: '/guides/how-to-choose-an-ai-consultant-india' },
    { label: 'AI company by city', href: '/ai-company' },
    { label: 'Guide: AI product or custom solution?', href: '/blog/custom-ai-vs-ready-made-software' },
    { label: 'AI automation', href: '/ai-automation' },
    { label: 'Custom AI solutions', href: '/custom-solutions' },
    { label: 'AI training and workshops', href: '/courses' },
    { label: 'Read: The 90-day AI implementation plan', href: '/blog/90-day-ai-implementation-plan' },
    { label: 'Read: What AI can and cannot do', href: '/blog/what-ai-can-and-cannot-do-4r-framework' },
  ],
};

export default function AiConsultingPage() {
  return <ServicePage content={content} />;
}
