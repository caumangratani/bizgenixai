import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '../InternalLink';
import Navigation from '../custom-solutions/Navigation';
import ContactSection from '../ContactSection';
import { pageMeta, SITE_URL } from '../seo';
import styles from '../services/service.module.css';
import { proofGroups } from './content';

// Shareable proof page (Umang, 6 Dec 2026): one link to send for corporate training and AI solution enquiries.
// Every item links to our own public post or reel. Figures only from FACTS.md, the hub or Umang's message of 6 Dec.

const path = '/proof-of-work';
const title = 'Proof of Work: AI Training, Events and Solutions | Bizgenix AI';
const description = 'See the work behind Bizgenix AI: corporate AI training sessions, Scale With AI events in five cities, participant testimonials and 18 published implementations.';

export const metadata: Metadata = pageMeta({ title, description, path });

const faqs = [
  { q: 'How many people has Bizgenix AI trained on AI?', a: 'Our founder, Umang Ratani, has trained 2,100+ people on AI physically in the last two years, in corporate sessions, industry forums and our own Scale With AI events.' },
  { q: 'Which organisations has Bizgenix AI trained?', a: 'Sessions include CMAI in Mumbai for 600+ apparel professionals, the AI Summit with RAI and CMAI in Gurugram, Kalamandir Jewellers in Surat, Precihole, Lilac Insights, SJ Sangath Group and JITO. Each one on this page links to the post or reel from that session.' },
  { q: 'Where can I see AI solutions Bizgenix AI has built?', a: 'The case studies page has 18 published implementations. Bizgenix AI has built 110+ AI solutions and automations for 60+ organisations across 20+ industries.' },
  { q: 'Can we book a corporate AI training session?', a: 'Yes. A full-day workshop for a company team is ₹1,40,000 + GST, delivered at your office in English, Hindi or Gujarati.' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: title, description, url: `${SITE_URL}${path}`, about: { '@id': `${SITE_URL}/#organization` } },
    { '@type': 'FAQPage', mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Proof of work', item: `${SITE_URL}${path}` },
    ] },
  ],
};

const numbers = [
  { value: '2,100+', label: 'people trained on AI physically in the last two years' },
  { value: '110+', label: 'AI solutions and automations built' },
  { value: '60+', label: 'organisations across 20+ industries' },
  { value: '18', label: 'published implementations' },
];

export default function ProofOfWorkPage() {
  return <div className={styles.page} id="top">
    <a className={styles.skipLink} href="#main-content">Skip to content</a>
    <Navigation activePath={path} theme="light" />
    <main id="main-content">
      <header className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Proof of work</p>
          <h1>The work we have done, in one place.</h1>
          <p className={styles.lead}>Bizgenix AI trains company teams on AI and builds AI solutions for Indian businesses. This page links to the sessions we have led, the events we have run, what participants said and the solutions we have published, so you can check the work before you talk to us.</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/contact?intent=training#contact-form">Plan training for your team <span aria-hidden="true">→</span></Link>
            <Link className={styles.secondary} href="/case-studies">See 18 implementations</Link>
          </div>
        </div>
      </header>

      <figure className={`${styles.container} ${styles.heroPhoto}`}>
        <Image src="/training/scale-with-ai-ahmedabad-hall.jpg" alt="Business owners at a Scale With AI event in Ahmedabad" width={1800} height={1200} sizes="(max-width: 900px) 92vw, 1400px" priority />
        <figcaption>A Scale With AI event in Ahmedabad.</figcaption>
      </figure>

      <section className={styles.section} aria-labelledby="numbers-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}><h2 id="numbers-title">The numbers.</h2><p>Counted from our own records. The detail is on the pages linked below.</p></div>
          <div className={styles.grid}>{numbers.map(item => <article className={styles.card} key={item.label}><h3>{item.value}</h3><p>{item.label}</p></article>)}</div>
        </div>
      </section>

      {proofGroups.map(group => <section className={`${styles.section} ${styles.ruled}`} id={group.id} key={group.id} aria-labelledby={`${group.id}-title`}>
        <div className={styles.container}>
          <div className={styles.sectionHead}><h2 id={`${group.id}-title`}>{group.title}</h2><p>{group.intro}</p></div>
          <ul className={styles.proofList}>{group.items.map(item => <li key={item.href}>
            <a href={item.href} target="_blank" rel="noopener noreferrer"><span><strong>{item.label}</strong>{item.note ? <><br />{item.note}</> : null}</span><span aria-hidden="true">↗</span></a>
          </li>)}</ul>
        </div>
      </section>)}

      <section className={styles.section} aria-labelledby="built-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}><h2 id="built-title">AI solutions we have built.</h2><p>Published project descriptions, with the scope of each one.</p></div>
          <ul className={styles.proofList}>
            <li><Link href="/case-studies/bhaskar-silk-mills"><span>Bhaskar Silk Mills, Surat: textile operations and reporting</span><span aria-hidden="true">↗</span></Link></li>
            <li><Link href="/case-studies/una-homes"><span>Una Homes: AI-powered RA bill verification</span><span aria-hidden="true">↗</span></Link></li>
            <li><Link href="/case-studies/spectrum-dyes"><span>Spectrum Dyes & Chemicals: a knowledge copilot</span><span aria-hidden="true">↗</span></Link></li>
            <li><Link href="/case-studies/just-roofing"><span>Just Roofing Solutions: ERP operations and analytics</span><span aria-hidden="true">↗</span></Link></li>
            <li><Link href="/case-studies"><span>All 18 implementations</span><span aria-hidden="true">↗</span></Link></li>
            <li><Link href="/videos"><span>Watch Umang teach: video library</span><span aria-hidden="true">↗</span></Link></li>
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.ruled}`} aria-labelledby="faq-title">
        <div className={`${styles.container} ${styles.faqLayout}`}>
          <h2 id="faq-title">Questions people ask</h2>
          <div className={styles.faqList}>{faqs.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section className={styles.section} aria-label="Related pages">
        <div className={`${styles.container} ${styles.related}`}>
          <Link href="/corporate-ai-training">Corporate AI training <span aria-hidden="true">↗</span></Link>
          <Link href="/scale-with-ai">Scale With AI events <span aria-hidden="true">↗</span></Link>
          <Link href="/custom-solutions">Custom AI solutions <span aria-hidden="true">↗</span></Link>
          <Link href="/about/umang-ratani">About our founder <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <ContactSection homeHref="/" />
    </main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  </div>;
}
