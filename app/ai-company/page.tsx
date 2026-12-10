// app/ai-company/page.tsx — hub for the city pages.
import type { Metadata } from 'next';
import { pageMeta, SITE_URL } from '../seo';
import ServicePage, { type ServiceContent } from '../services/ServicePage';
import { INDEXED_CITY_PAGES as CITY_PAGES } from './cities';

const title = 'AI Company for Businesses Across India | Bizgenix AI';
const description = 'Bizgenix AI builds custom AI systems, AI agents and AI products for businesses in Surat, Mumbai, Pune and Delhi NCR, delivered from our Ahmedabad office.';
const path = '/ai-company';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  eyebrow: 'AI company by city',
  h1: 'An AI company for owner-led businesses across India.',
  lead: 'Bizgenix AI is an applied-AI company in Ahmedabad that builds custom AI systems, AI agents and AI products for owner-led businesses across India, with consulting and team training in support. We deliver remotely and travel for discovery, training and go-live. The team has built 110+ AI solutions for 60+ organisations across 20+ industries.',
  note: 'Our only office is in Ahmedabad. Each city page below says what we have done there and what we have not.',
  primaryCta: 'Book a first conversation',
  whatTitle: 'Cities we work in.',
  whatIntro: 'Pick your city for local industries, proof and answers to the questions businesses there ask us.',
  items: [
    { title: 'Ahmedabad (head office)', text: 'Consulting, custom AI and training from our office on Science City Road, Sola.' },
    ...CITY_PAGES.map(city => ({ title: city.alternateName ? `${city.name} (${city.alternateName})` : city.name, text: city.description })),
  ],
  proofTitle: 'City pages.',
  proof: [
    { label: 'AI company in Ahmedabad', href: '/ai-consultant-ahmedabad' },
    ...CITY_PAGES.map(city => ({ label: `AI company in ${city.searchName}`, href: `/ai-company/${city.slug}` })),
    { label: 'AI solutions company in Gujarat', href: '/ai-solutions-company-gujarat' },
    { label: 'Clients outside India', href: '/global' },
  ],
  schemaType: 'none',
  processTitle: 'How we work outside Ahmedabad.',
  steps: [
    { title: 'A video discovery call', text: 'You show us one workflow. We say plainly whether AI is the right tool.' },
    { title: 'A prototype on your own data', text: 'Shown in 7–10 working days once the workflow, inputs and definition of done are agreed.' },
    { title: 'On site when it matters', text: 'Discovery workshops, team training and go-live at your office, planned into the proposal.' },
  ],
  faqs: [
    { q: 'Where is Bizgenix AI based?', a: 'In Ahmedabad, at G-13, Silver Radiance-2, Science City Road, Sola, Ahmedabad 380060. It is our only office.' },
    { q: 'Do you work with businesses outside Gujarat?', a: 'Yes. We deliver remotely across India, including Bengaluru, Chennai and Hyderabad, and travel for workshops, training and go-live. Recent sessions include Mumbai, Pune and Gurugram.' },
    { q: 'How much does an AI project cost?', a: 'Custom work is quoted after a written scope. Ready products and training have published prices on our pricing page.' },
  ],
  related: [
    { label: 'Custom AI solutions', href: '/custom-solutions' },
    { label: 'AI agent development', href: '/ai-agent-development' },
    { label: 'AI consulting', href: '/ai-consulting' },
    { label: 'Corporate AI training', href: '/corporate-ai-training' },
    { label: 'Case studies', href: '/case-studies' },
  ],
  serviceType: 'AI consulting, custom AI solutions, AI agent development and corporate AI training',
  extraJsonLd: [{
    '@type': 'ItemList',
    '@id': `${SITE_URL}${path}#cities`,
    name: 'Bizgenix AI city pages',
    itemListElement: CITY_PAGES.map((city, index) => ({ '@type': 'ListItem', position: index + 1, url: `${SITE_URL}/ai-company/${city.slug}`, name: `AI company in ${city.searchName}` })),
  }],
};

export default function AiCompanyHubPage() {
  return <ServicePage content={content} />;
}
