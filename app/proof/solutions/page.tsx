import type { Metadata } from 'next';
import Link from '../../InternalLink';
import Navigation from '../../custom-solutions/Navigation';
import ContactSection from '../../ContactSection';
import { pageMeta, SITE_URL } from '../../seo';
import styles from '../../services/service.module.css';
import { caseStudies } from '../../case-studies/content';

// Sub-page of the /proof hub (Umang, 6 Dec 2026): the solutions side of our proof, to send for AI solution enquiries.
// The case studies come straight from app/case-studies/content.ts, so this page never drifts from them.
// Prices are the published ones (+ GST). No client results are claimed beyond what each case study states.

const path = '/proof/solutions';
const title = 'AI Solutions We Have Built: Case Studies and Products | Bizgenix AI';
const description = 'The AI solutions Bizgenix AI has built: 110+ solutions and automations for 60+ organisations, 18 published case studies by industry, and five ready AI products.';

export const metadata: Metadata = pageMeta({ title, description, path });

const products = [
  { name: 'Growth Intelligence', text: 'An AI Chief Value Officer for businesses on Tally: cash, receivables, stock and margin, with the next action for each.', href: '/products/growth-intelligence' },
  { name: 'Bizgenix AI CRM', text: 'Leads from ads, IndiaMART, Justdial, WhatsApp and email in one workspace. ₹1,700 per user a month + GST, or ₹1,300 on an annual term.', href: '/products/ai-crm' },
  { name: 'BizChat', text: 'A WhatsApp AI chatbot for replies, follow-ups and payment reminders. ₹50,000 a year + GST; WhatsApp messaging charges are separate.', href: '/products/bizchat' },
  { name: 'AI Voice Agent', text: 'Answers and makes customer calls in Gujarati, Hindi and English. ₹1,20,000 a year + GST; talk time and number rental are separate.', href: '/products/voice-ai' },
  { name: 'ScaleOS', text: 'Tasks, people, processes, approvals and management reports in one system, with WhatsApp alerts.', href: '/products/scaleos' },
];

const numbers = [
  { value: '110+', label: 'AI solutions and automations built' },
  { value: '60+', label: 'organisations served' },
  { value: '20+', label: 'industries' },
  { value: String(caseStudies.length), label: 'published case studies' },
];

const faqs = [
  { q: 'What AI solutions has Bizgenix AI built?', a: `Bizgenix AI has built 110+ AI solutions and automations for 60+ organisations across 20+ industries. ${caseStudies.length} of them are published as case studies, covering retail and F&B, real estate, manufacturing, services and software.` },
  { q: 'Can I see a solution for my industry?', a: 'Yes. The case studies on this page are grouped by industry, and each one describes the business, the problem, what was built and what changed.' },
  { q: 'Do you only build custom solutions?', a: 'No. There are five ready products: Growth Intelligence, Bizgenix AI CRM, BizChat, the AI Voice Agent and ScaleOS. Custom work is for processes a ready product does not fit.' },
  { q: 'How fast can we see something working on our data?', a: 'For custom work, a working prototype on your real data takes 7–10 working days after the scope is agreed.' },
];

const categories = Array.from(new Set(caseStudies.map(study => study.category)));

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: title, description, url: `${SITE_URL}${path}`, about: { '@id': `${SITE_URL}/#organization` }, isPartOf: { '@type': 'WebPage', url: `${SITE_URL}/proof` } },
    { '@type': 'ItemList', name: 'Published AI case studies', itemListElement: caseStudies.map((study, index) => ({ '@type': 'ListItem', position: index + 1, name: `${study.client}: ${study.title}`, url: `${SITE_URL}/case-studies/${study.slug}` })) },
    { '@type': 'FAQPage', mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Proof of work', item: `${SITE_URL}/proof` },
      { '@type': 'ListItem', position: 3, name: 'Solutions', item: `${SITE_URL}${path}` },
    ] },
  ],
};

export default function ProofSolutionsPage() {
  return <div className={styles.page} id="top">
    <a className={styles.skipLink} href="#main-content">Skip to content</a>
    <Navigation activePath={path} theme="light" />
    <main id="main-content">
      <header className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.eyebrow}><Link href="/proof">Proof of work</Link> · Solutions</p>
          <h1>The AI solutions we have built, by industry.</h1>
          <p className={styles.lead}>Bizgenix AI has built 110+ AI solutions and automations for 60+ organisations across 20+ industries. This page lists the {caseStudies.length} we have published as case studies, grouped by industry, and the five ready products that came out of that work.</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/contact?intent=custom#contact-form">Talk to us about your process <span aria-hidden="true">→</span></Link>
            <Link className={styles.secondary} href="/proof/training">See the training we have delivered</Link>
          </div>
        </div>
      </header>

      <section className={styles.section} aria-labelledby="numbers-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}><h2 id="numbers-title">The numbers.</h2><p>Portfolio figures from our own records. The published case studies are a part of them.</p></div>
          <div className={styles.grid}>{numbers.map(item => <article className={styles.card} key={item.label}><h3>{item.value}</h3><p>{item.label}</p></article>)}</div>
        </div>
      </section>

      {categories.map(category => <section className={`${styles.section} ${styles.ruled}`} key={category} aria-label={category}>
        <div className={styles.container}>
          <div className={styles.sectionHead}><h2>{category}.</h2><p>Published case studies in this group.</p></div>
          <ul className={styles.proofList}>{caseStudies.filter(study => study.category === category).map(study => <li key={study.slug}>
            <Link href={`/case-studies/${study.slug}`}><span><strong>{study.client}</strong>: {study.title}<br />{study.summary}</span><span aria-hidden="true">↗</span></Link>
          </li>)}</ul>
        </div>
      </section>)}

      <section className={styles.section} aria-labelledby="products-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}><h2 id="products-title">Ready products.</h2><p>Built from problems we kept solving for clients. Published prices, all + GST.</p></div>
          <div className={styles.grid}>{products.map(item => <article className={styles.card} key={item.name}>
            <h3>{item.name}</h3>
            <p>{item.text}</p>
            <p><Link href={item.href}>See {item.name} <span aria-hidden="true">↗</span></Link></p>
          </article>)}</div>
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
          <Link href="/proof">All proof of work <span aria-hidden="true">↗</span></Link>
          <Link href="/proof/training">Training we have delivered <span aria-hidden="true">↗</span></Link>
          <Link href="/case-studies">All case studies <span aria-hidden="true">↗</span></Link>
          <Link href="/custom-solutions">Custom AI solutions <span aria-hidden="true">↗</span></Link>
          <Link href="/products">AI products <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <ContactSection homeHref="/" />
    </main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  </div>;
}
