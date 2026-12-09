import type { Metadata } from 'next';
import { pageMeta } from '../seo';
import ServicePage, { type ServiceContent } from '../services/ServicePage';

// Hub page for "AI solutions company in India" (Claude, release 11, 6 Dec 2026). Facts only from FACTS.md and the
// live product pages: 110+ / 60+ / 20+, prototype in 7–10 working days, product prices + GST, 2,100+ trained.

const title = 'AI Solutions Company in India for SMEs | Bizgenix AI';
const description = 'Bizgenix AI is an AI solutions company in India: ready AI products, custom AI solutions and corporate AI training for SMEs. 110+ solutions for 60+ organisations.';

export const metadata: Metadata = pageMeta({ title, description, path: '/ai-solutions-company-india' });

const content: ServiceContent = {
  path: '/ai-solutions-company-india',
  eyebrow: 'AI solutions company in India',
  serviceType: 'AI solutions, AI products, custom AI development and AI training',
  h1: 'AI solutions company in India for SMEs and owner-led businesses.',
  lead: 'Bizgenix AI is an AI solutions company in India that gives small and mid-size businesses three ways to use AI: ready AI products, custom AI solutions built around their process, and corporate AI training for their teams. The team has built 110+ AI solutions and automations for 60+ organisations across 20+ industries, and shows a working prototype on your real data in 7–10 working days.',
  primaryCta: 'Talk to us about your business',
  whatTitle: 'Three ways to start, depending on what you need.',
  whatIntro: 'Pick the one that matches your problem. Many clients start with one and add another later.',
  items: [
    { title: 'Ready AI products', text: 'Growth Intelligence for Tally data, Bizgenix AI CRM, BizChat on WhatsApp, the AI Voice Agent and ScaleOS. Use these when your need is a common one and you want to start quickly.' },
    { title: 'Custom AI solutions', text: 'AI applications, agents, CRM, ERP and business intelligence built around your own process, when a ready product does not fit.' },
    { title: 'AI automation', text: 'The repeat work between Tally, Excel, email and WhatsApp: reminders, document checks, reports and follow-ups that no longer depend on someone remembering.' },
    { title: 'AI consulting', text: 'A use-case assessment and phased plan before you spend on technology, so the first project is the one that pays back.' },
    { title: 'Corporate AI training', text: 'Hands-on workshops for leadership and departments, on your team’s own work, in English, Hindi or Gujarati.' },
    { title: 'Support after go-live', text: 'Scope, data access and acceptance criteria are agreed before the build, and the same team supports the system once it is in daily use.' },
  ],
  extra: {
    title: 'What the ready products cost.',
    intro: 'Published prices, all + GST. Custom work is quoted after a scope discussion.',
    items: [
      { title: 'Bizgenix AI CRM', text: 'CRM-only plans are ₹1,700 per user a month + GST, or ₹1,300 on an annual term.' },
      { title: 'BizChat (WhatsApp AI chatbot)', text: 'The software is ₹50,000 a year + GST. WhatsApp messaging charges are billed separately.' },
      { title: 'AI Voice Agent', text: 'The annual subscription is ₹1,20,000 + GST, with talk time and number rental billed separately. It speaks Gujarati, Hindi and English.' },
      { title: 'Corporate AI training', text: 'A full-day workshop for a company team is ₹1,40,000 + GST.' },
    ],
  },
  proofTitle: 'Published work.',
  proofIntro: 'Project descriptions you can read before you speak to us.',
  proof: [
    { label: 'Bhaskar Silk Mills, Surat: textile operations and reporting', slug: 'bhaskar-silk-mills' },
    { label: 'Una Homes: AI-powered RA bill verification', slug: 'una-homes' },
    { label: 'Spectrum Dyes & Chemicals: a knowledge copilot with source-backed answers', slug: 'spectrum-dyes' },
    { label: 'CMAI, Mumbai, 3 June 2026: AI session for 700+ apparel professionals', href: '/corporate-ai-training' },
    { label: 'Scale With AI workshops in Ahmedabad, Surat, Mumbai and Vadodara', href: '/scale-with-ai' },
    { label: 'All 18 implementations', href: '/case-studies' },
  ],
  processTitle: 'How a project runs.',
  steps: [
    { title: 'A first conversation', text: 'You describe one workflow where time, cash or visibility is being lost. We say plainly whether AI is the right tool for it.' },
    { title: 'Scope and prototype', text: 'We agree the task, the data it needs and how it will be tested, then show a working prototype on your real data in 7–10 working days.' },
    { title: 'Build, train, support', text: 'The full build follows the prototype. Your team is trained on it, and a person stays in the loop wherever money or customers are involved.' },
  ],
  faqs: [
    { q: 'What does an AI solutions company do?', a: 'It finds the work in a business that AI can do reliably, then delivers it as a ready product, a custom build or an automation, and trains the team to use it. Bizgenix AI does all three for small and mid-size Indian businesses.' },
    { q: 'Which AI solutions company in India works with SMEs?', a: 'Bizgenix AI works mainly with owner-led small and mid-size businesses. It has built 110+ AI solutions and automations for 60+ organisations across 20+ industries, including textile, real estate and construction, dyes and chemicals, and professional services.' },
    { q: 'Should I buy a ready AI product or get a custom AI solution?', a: 'Buy a product when your need is common, such as lead follow-up, WhatsApp replies or reports from Tally. Choose a custom solution when your process is specific to your business and a product would force you to change it.' },
    { q: 'How fast can we see something working?', a: 'For custom work, we show a working prototype on your real data in 7–10 working days after the scope is agreed. The full build time depends on scope and integrations.' },
    { q: 'How much do AI solutions cost in India?', a: 'Ready products have published prices: Bizgenix AI CRM from ₹1,300 per user a month + GST on an annual term, BizChat at ₹50,000 a year + GST, and the AI Voice Agent at ₹1,20,000 a year + GST. Custom solutions are quoted after a scope discussion.' },
    { q: 'Where is Bizgenix AI based?', a: 'The office is on Science City Road, Sola, Ahmedabad, Gujarat. The team works with businesses across India, in person and remotely.' },
    { q: 'Do you work in Hindi and Gujarati?', a: 'Yes. Training is delivered in English, Hindi or Gujarati, and the AI Voice Agent speaks all three with customers.' },
  ],
  guides: { links: [
    { label: 'How to choose an AI consultant in India', href: '/guides/how-to-choose-an-ai-consultant-india' },
    { label: 'Hiring an AI development company in India', href: '/guides/hire-ai-development-company-india' },
    { label: 'AI product or custom solution: how a business chooses', href: '/blog/custom-ai-vs-ready-made-software' },
    { label: 'Custom AI for businesses outside India', href: '/global' },
  ] },
  related: [
    { label: 'Bizgenix AI company profile (PDF)', href: '/resources/bizgenix-ai-company-profile' },
    { label: 'AI products', href: '/products' },
    { label: 'Custom AI solutions', href: '/custom-solutions' },
    { label: 'AI consulting', href: '/ai-consulting' },
    { label: 'AI automation', href: '/ai-automation' },
    { label: 'Corporate AI training', href: '/corporate-ai-training' },
    { label: 'AI solutions company in Gujarat', href: '/ai-solutions-company-gujarat' },
    { label: 'AI consultant in Ahmedabad', href: '/ai-consultant-ahmedabad' },
    { label: 'Free tool: AI readiness score', href: '/tools/ai-readiness-score' },
  ],
};

export default function AiSolutionsCompanyIndiaPage() {
  return <ServicePage content={content} />;
}
