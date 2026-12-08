import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageMeta, SITE_URL } from '../../../seo';
import ServicePage, { type ServiceContent } from '../../../services/ServicePage';
import KitJob from '../../_kit/KitJob';
import { JOBS, jobBySlug, jobCopy } from '../../_kit/jobPages';

// One page per AI job from the 4 PM AI Owner Toolkit (data in ../../_kit/lib/jobs, copy in ../../_kit/jobPages.ts).
export const dynamicParams = false;
export function generateStaticParams() {
  return JOBS.map(job => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const job = jobBySlug(slug);
  if (!job) return {};
  const copy = jobCopy(job);
  return pageMeta({ title: copy.title, description: copy.description, path: `/tools/ai-jobs/${job.slug}` });
}

export default async function AiJobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = jobBySlug(slug);
  if (!job) notFound();
  const copy = jobCopy(job);
  const path = `/tools/ai-jobs/${job.slug}`;
  const content: ServiceContent = {
    path,
    eyebrow: `AI job · ${copy.leak.name} leak`,
    parent: { name: 'AI jobs', href: '/tools/ai-jobs' },
    schemaType: 'none',
    serviceType: job.title,
    h1: job.title,
    lead: copy.lead,
    primaryCta: copy.next.cta,
    contactHref: copy.next.href,
    secondaryCta: { label: 'All 101 AI jobs', href: '/tools/ai-jobs' },
    tool: <KitJob job={job} />,
    whatTitle: 'At a glance.',
    whatIntro: `One of 101 AI jobs for business owners, under ${copy.fn.name.toLowerCase()}.`,
    items: copy.items,
    processTitle: 'Set it up to run every time.',
    steps: copy.steps,
    faqTitle: 'Questions about this job',
    faqs: copy.faqs,
    related: [
      ...copy.related.map(r => ({ label: r.title, href: `/tools/ai-jobs/${r.slug}` })),
      { label: 'All 101 AI jobs', href: '/tools/ai-jobs' },
      { label: 'The six-leak check', href: '/tools/six-leak-check' },
      { label: copy.next.label, href: copy.next.href },
    ],
    extraJsonLd: [{
      '@type': 'WebApplication',
      name: job.title,
      url: `${SITE_URL}${path}`,
      description: copy.description,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any (web browser)',
      isAccessibleForFree: true,
      inLanguage: 'en-IN',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      creator: { '@id': `${SITE_URL}/#founder` },
    }, {
      '@type': 'HowTo',
      name: job.title,
      description: copy.description,
      url: `${SITE_URL}${path}`,
      totalTime: `PT${job.setup}M`,
      tool: [{ '@type': 'HowToTool', name: job.tool }],
      step: job.steps.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text })),
      author: { '@id': `${SITE_URL}/#founder` },
      publisher: { '@id': `${SITE_URL}/#organization` },
    }],
  };
  return <ServicePage content={content} />;
}
