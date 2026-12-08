import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageMeta, SITE_URL } from '../../seo';
import ServicePage, { type ServiceContent } from '../../services/ServicePage';
import KitTool from '../_kit/KitTool';
import { KIT_PAGES, kitPage } from '../_kit/pages';

// Free tools rebuilt from the 4 PM AI Owner Toolkit (copy in ../_kit/pages.ts, tools in ../_kit).
// Static folders such as /tools/five-leak-score take precedence over this route.
export const dynamicParams = false;
export function generateStaticParams() {
  return KIT_PAGES.map(page => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = kitPage(slug);
  if (!page) return {};
  return pageMeta({ title: page.title, description: page.description, path: `/tools/${page.slug}` });
}

export default async function KitToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = kitPage(slug);
  if (!page) notFound();
  const path = `/tools/${page.slug}`;
  const content: ServiceContent = {
    path,
    eyebrow: `Free tool · ${page.name}`,
    parent: { name: 'Free tools', href: '/tools' },
    schemaType: 'none',
    serviceType: page.name,
    h1: page.h1,
    lead: page.lead,
    primaryCta: page.next.cta,
    contactHref: page.next.href,
    secondaryCta: { label: 'All free tools', href: '/tools' },
    tool: <KitTool slug={page.slug} />,
    whatTitle: page.whatTitle,
    whatIntro: page.whatIntro,
    items: page.items,
    processTitle: 'How to use it.',
    steps: page.steps,
    faqTitle: `Questions about the ${page.name.replace(/^The /, '').toLowerCase()}`,
    faqs: page.faqs,
    related: page.related,
    extraJsonLd: [{
      '@type': 'WebApplication',
      name: page.name,
      url: `${SITE_URL}${path}`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any (web browser)',
      isAccessibleForFree: true,
      inLanguage: 'en-IN',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      description: page.description,
      creator: { '@id': `${SITE_URL}/#founder` },
      author: { '@id': `${SITE_URL}/#founder` },
      publisher: { '@id': `${SITE_URL}/#organization` },
    }],
  };
  return <ServicePage content={content} />;
}
