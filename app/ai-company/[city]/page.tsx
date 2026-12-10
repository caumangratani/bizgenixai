// app/ai-company/[city]/page.tsx — wave-1 city pages, data in app/ai-company/cities.ts.
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageMeta, SITE_URL } from '../../seo';
import ServicePage, { type ServiceContent } from '../../services/ServicePage';
import { CITY_PAGES, cityBySlug, type CityPage } from '../cities';

export const dynamicParams = false;
export function generateStaticParams() {
  return CITY_PAGES.map(city => ({ city: city.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const city = cityBySlug((await params).city);
  if (!city) return {};
  // Cities with no local work yet stay reachable but are noindex (doorway-page check, 10 Dec 2026).
  return pageMeta({ title: city.title, description: city.description, path: `/ai-company/${city.slug}`, index: city.indexed });
}

// Same six services on every city page; the city-specific copy is in industries, delivery, proof and FAQs.
const services = (city: CityPage) => [
  { title: 'Custom AI systems', text: `Operating systems, ERP and CRM built around how your ${city.name} business already works, with AI inside. For one textile manufacturer, one system replaced 80+ spreadsheets.` },
  { title: 'AI agents and voice agents', text: `WhatsApp and voice agents that answer, follow up and update your CRM, with a person approving anything sensitive. Languages: ${city.languages}` },
  { title: 'AI automation', text: 'Reminders, document checks, follow-ups and reports that run on Tally, Excel, Google Sheets, email and WhatsApp, without changing your team’s tools.' },
  { title: 'AI consulting', text: 'Which job to automate first, whether your data is ready, and whether to buy a product or build. A written scope before any build.' },
  { title: 'Corporate AI training', text: 'In-house sessions on your team’s own work with the tools your company approves. Dr. CA Umang Ratani has trained 2,100+ people on AI in person in the last two years.' },
  { title: 'Ready AI products', text: 'Growth Intelligence (a Virtual CVO for Tally), AI CRM, Voice AI, BizChat for WhatsApp and ScaleOS, when a product fits better than a build.' },
];

export default async function CityPageRoute({ params }: { params: Promise<{ city: string }> }) {
  const city = cityBySlug((await params).city);
  if (!city) notFound();
  const path = `/ai-company/${city.slug}`;
  const url = `${SITE_URL}${path}`;
  const content: ServiceContent = {
    path,
    eyebrow: `AI company · ${city.name}`,
    h1: city.h1,
    lead: city.lead,
    note: city.note,
    primaryCta: 'Book a first conversation',
    whatTitle: `What we build for ${city.searchName} businesses.`,
    whatIntro: 'AI products and custom AI systems first, with consulting and training to make them stick.',
    items: services(city),
    extra: { title: `Where AI pays first in ${city.name}.`, intro: city.industriesIntro, items: city.industries, facts: city.facts },
    proofTitle: 'Proof.',
    proofIntro: city.proofIntro,
    proof: city.proof,
    // Own Service node below (areaServed with state and alternate name); ServicePage's default is left out.
    schemaType: 'none',
    parent: { name: 'AI company by city', href: '/ai-company' },
    processTitle: `How we work with ${city.name} businesses.`,
    steps: city.delivery,
    faqs: city.faqs,
    faqTitle: `Questions from ${city.name} businesses.`,
    related: city.related,
    serviceType: 'AI consulting, custom AI solutions, AI agent development and corporate AI training',
    enquiry: { prefill: `We are a business in ${city.name}. The workflow we want to fix first is: ` },
    extraJsonLd: [{
      '@type': 'Service',
      '@id': `${url}#service`,
      name: `AI solutions, AI agents and AI training for ${city.name} businesses`,
      serviceType: 'AI consulting, custom AI solutions, AI agent development and corporate AI training',
      url,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: {
        '@type': 'City',
        name: city.name,
        ...(city.alternateName ? { alternateName: city.alternateName } : {}),
        containedInPlace: { '@type': 'AdministrativeArea', name: city.state },
      },
    }],
  };
  return <ServicePage content={content} />;
}
