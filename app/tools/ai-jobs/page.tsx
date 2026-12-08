import type { Metadata } from 'next';
import Link from '../../InternalLink';
import { pageMeta, SITE_URL } from '../../seo';
import ServicePage, { type ServiceContent } from '../../services/ServicePage';
import { JOBS, LEAKS, leakOf, STARTER_JOBS } from '../_kit/lib/jobs';

// Index of the 101 AI jobs, grouped by the six leaks. Anchors (#leads, #cash ...) are used by the six-leak check.
const PATH = '/tools/ai-jobs';
const TITLE = '101 AI Jobs for Business Owners: Free Prompts | Bizgenix AI';
const DESCRIPTION = '101 ready AI jobs for Indian business owners, grouped by the six places a business leaks: leads, cash, hours, control, visibility and knowledge. Free prompts.';

export const metadata: Metadata = pageMeta({ title: TITLE, description: DESCRIPTION, path: PATH });

function JobList() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <nav aria-label="Jump to a leak" className="mb-6 flex flex-wrap gap-2">
        {LEAKS.map(l => <a key={l.id} href={`#${l.id}`} className="rounded-full border border-[var(--color-line)] px-3 py-1 text-sm font-semibold hover:border-[var(--color-sangam)]">{l.name}</a>)}
      </nav>
      <section className="mb-10">
        <h2 className="text-2xl font-bold">Start with these five</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {STARTER_JOBS.map(j => <li key={j.slug}><Link href={`${PATH}/${j.slug}`} className="block rounded-xl border border-[var(--color-line)] bg-white p-4 font-semibold hover:border-[var(--color-sangam)]">{j.title}</Link></li>)}
        </ul>
      </section>
      {LEAKS.map(l => {
        const jobs = JOBS.filter(j => leakOf(j.slug) === l.id);
        return (
          <section key={l.id} id={l.id} className="mb-10 scroll-mt-24">
            <h2 className="text-2xl font-bold">{l.name}: “{l.says}” <span className="text-base font-normal text-[var(--color-muted)]">({jobs.length} jobs)</span></h2>
            <p className="mt-1 text-[var(--color-muted)]">{l.line}</p>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {jobs.map(j => (
                <li key={j.slug}>
                  <Link href={`${PATH}/${j.slug}`} className="block h-full rounded-xl border border-[var(--color-line)] bg-white p-4 hover:border-[var(--color-sangam)]">
                    <b className="block leading-snug">{j.title}</b>
                    <span className="mt-1 block text-sm text-[var(--color-muted)]">{j.tool} · {j.level} · {j.setup} min setup</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

const content: ServiceContent = {
  path: PATH,
  eyebrow: 'Free library · 101 AI jobs',
  parent: { name: 'Free tools', href: '/tools' },
  schemaType: 'none',
  serviceType: '101 AI jobs for business owners',
  h1: '101 AI jobs for business owners',
  lead: 'Each job is one task an owner or team does every week, written as a ready prompt with the steps to set it up and what a person still checks. They are grouped by the six places a business leaks: leads, cash, hours, control, visibility and knowledge. Pick a leak, open a job, fill the blanks and run it in ChatGPT, Claude or Gemini.',
  primaryCta: 'Have us set these up for your team',
  contactHref: '/contact?intent=custom#contact-form',
  secondaryCta: { label: 'Find your leak first', href: '/tools/six-leak-check' },
  tool: <JobList />,
  whatTitle: 'How the jobs are written.',
  whatIntro: 'Every job page has the same parts, so your team can run any of them the same way.',
  items: [
    { title: 'A ready prompt', text: 'Fill the blanks once. Your business details are remembered in your browser for the next job.' },
    { title: 'The right level', text: 'Chat jobs work in minutes. Recipe jobs are saved once and reused. Agent jobs run on their own with checks.' },
    { title: 'Setup steps', text: 'How to make the job run every time, not just once.' },
    { title: 'What you still check', text: 'AI drafts and a named person approves. Each job says what that person looks at.' },
  ],
  processTitle: 'How to use the library.',
  steps: [
    { title: 'Find your leak', text: 'Take the six-leak check, or pick the leak that sounds like your week.' },
    { title: 'Pick one job', text: 'Start with one job a week. The five starters are a good first week.' },
    { title: 'Test on past cases', text: 'Run it on ten real past cases before you trust it live.' },
    { title: 'Make it a habit', text: 'Follow the setup steps so the job runs the same way every time.' },
  ],
  faqTitle: 'Questions about the 101 AI jobs',
  faqs: [
    { q: 'Are these AI jobs free?', a: 'Yes. Every job page, prompt and checklist is free to use. You need your own ChatGPT, Claude or Gemini account to run the prompts.' },
    { q: 'Where do these jobs come from?', a: 'They are from The 4 PM AI Owner by Dr. CA Umang Ratani, founder of Bizgenix AI, and are written for owners of Indian small and mid-size businesses.' },
    { q: 'Which job should I start with?', a: 'Start with the leak that costs you most. The six-leak check takes two minutes and points you to the first jobs to try.' },
    { q: 'Is my business information safe?', a: 'The blanks you fill stay in your browser. Nothing is sent to us. Text goes to an AI assistant only when you press the button to open it there.' },
  ],
  related: [
    { label: 'The six-leak check', href: '/tools/six-leak-check' },
    { label: 'Should AI do this job?', href: '/tools/should-ai-do-this-job' },
    { label: 'All free tools', href: '/tools' },
    { label: 'Corporate AI training', href: '/corporate-ai-training' },
  ],
  extraJsonLd: [{
    '@type': 'WebApplication',
    name: '101 AI jobs for business owners',
    url: `${SITE_URL}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any (web browser)',
    isAccessibleForFree: true,
    inLanguage: 'en-IN',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    creator: { '@id': `${SITE_URL}/#founder` },
  }, {
    '@type': 'CollectionPage',
    name: '101 AI jobs for business owners',
    description: DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    author: { '@id': `${SITE_URL}/#founder` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: JOBS.length,
      itemListElement: JOBS.map((j, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}${PATH}/${j.slug}`, name: j.title })),
    },
  }],
};

export default function AiJobsPage() {
  return <ServicePage content={content} />;
}
