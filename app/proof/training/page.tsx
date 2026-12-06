import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '../../InternalLink';
import Navigation from '../../custom-solutions/Navigation';
import ContactSection from '../../ContactSection';
import { pageMeta, SITE_URL } from '../../seo';
import styles from '../../services/service.module.css';
import { trainingGroups } from './content';

// Sub-page of the /proof hub (Umang, 6 Dec 2026): the training side of our proof, to send for corporate training
// enquiries. Every item links to our own public post or reel. Figures match the hub, which took them from the captions.

const path = '/proof/training';
const title = 'AI Training Proof: Workshops, Events and Testimonials | Bizgenix AI';
const description = 'Every AI workshop Bizgenix AI has delivered, with the post or reel from the room: Scale With AI events in four cities, corporate training, industry bodies and participant testimonials.';

export const metadata: Metadata = pageMeta({ title, description, path });

const faqs = [
  { q: 'How many people has Bizgenix AI trained on AI?', a: 'Our founder, Umang Ratani, has trained 2,100+ people on AI physically in the last two years, in corporate sessions, industry forums and our own Scale With AI events.' },
  { q: 'Which companies and associations has Bizgenix AI trained?', a: 'Corporate sessions include Precihole Group, Kalamandir Jewellers in Surat, Lilac Insights in Navi Mumbai and SJ Sangath Group at GIFT City. Association sessions include CMAI in Mumbai for 600+ apparel professionals, the AI for MSMEs masterclass with RAI and CMAI, the AI Summit in Gurugram, JITO Pune and BNI Ahmedabad.' },
  { q: 'Where have the Scale With AI events been held?', a: 'In Ahmedabad (10 January and 31 October 2026), Surat (28 February 2026), Mumbai (2 May 2026) and Vadodara (22 August 2026).' },
  { q: 'Can I see what participants said?', a: 'Yes. The page links to five reels of participants speaking on camera in Ahmedabad, Surat, Mumbai and Vadodara.' },
  { q: 'What does a corporate AI workshop cost?', a: 'A full-day workshop for a company team is ₹1,40,000 + GST, at your office, in English, Hindi or Gujarati.' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: title, description, url: `${SITE_URL}${path}`, about: { '@id': `${SITE_URL}/#organization` }, isPartOf: { '@type': 'WebPage', url: `${SITE_URL}/proof` } },
    { '@type': 'FAQPage', mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Proof of work', item: `${SITE_URL}/proof` },
      { '@type': 'ListItem', position: 3, name: 'Training', item: `${SITE_URL}${path}` },
    ] },
  ],
};

const numbers = [
  { value: '2,100+', label: 'people trained on AI physically in the last two years' },
  { value: '5', label: 'Scale With AI editions in four cities in 2026' },
  { value: '600+', label: 'apparel professionals at the CMAI session in Mumbai' },
];

export default function ProofTrainingPage() {
  return <div className={styles.page} id="top">
    <a className={styles.skipLink} href="#main-content">Skip to content</a>
    <Navigation activePath={path} theme="light" />
    <main id="main-content">
      <header className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.eyebrow}><Link href="/proof">Proof of work</Link> · Training</p>
          <h1>Every room we have trained, with the post from the day.</h1>
          <p className={styles.lead}>Bizgenix AI has trained 2,100+ people on AI in person in the last two years, led by founder Umang Ratani. This page lists the events, corporate workshops and association sessions, each with a link to the post or reel from that room, and what participants said afterwards.</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/contact?intent=training#contact-form">Plan training for your team <span aria-hidden="true">→</span></Link>
            <Link className={styles.secondary} href="/proof/solutions">See the AI we have built</Link>
          </div>
        </div>
      </header>

      <figure className={`${styles.container} ${styles.heroPhoto}`}>
        <Image src="/training/scale-with-ai-ahmedabad-hall.jpg" alt="Business owners at a Scale With AI event in Ahmedabad" width={1800} height={1200} sizes="(max-width: 900px) 92vw, 1400px" priority />
        <figcaption>A Scale With AI event in Ahmedabad.</figcaption>
      </figure>

      <section className={styles.section} aria-labelledby="numbers-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}><h2 id="numbers-title">The numbers.</h2><p>Counted from our own records and the captions of the posts linked below.</p></div>
          <div className={styles.grid}>{numbers.map(item => <article className={styles.card} key={item.label}><h3>{item.value}</h3><p>{item.label}</p></article>)}</div>
        </div>
      </section>

      {trainingGroups.map(group => <section className={`${styles.section} ${styles.ruled}`} id={group.id} key={group.id} aria-labelledby={`${group.id}-title`}>
        <div className={styles.container}>
          <div className={styles.sectionHead}><h2 id={`${group.id}-title`}>{group.title}</h2><p>{group.intro}</p></div>
          <ul className={styles.proofList}>{group.items.map(item => <li key={item.label}>
            <a href={item.href} target="_blank" rel="noopener noreferrer"><span><strong>{item.label}</strong>{item.note ? <><br />{item.note}</> : null}</span><span aria-hidden="true">↗</span></a>
          </li>)}</ul>
        </div>
      </section>)}

      <section className={`${styles.section} ${styles.ruled}`} aria-labelledby="faq-title">
        <div className={`${styles.container} ${styles.faqLayout}`}>
          <h2 id="faq-title">Questions people ask</h2>
          <div className={styles.faqList}>{faqs.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section className={styles.section} aria-label="Related pages">
        <div className={`${styles.container} ${styles.related}`}>
          <Link href="/proof">All proof of work <span aria-hidden="true">↗</span></Link>
          <Link href="/proof/solutions">AI solutions we have built <span aria-hidden="true">↗</span></Link>
          <Link href="/corporate-ai-training">Corporate AI training <span aria-hidden="true">↗</span></Link>
          <Link href="/scale-with-ai">Scale With AI events <span aria-hidden="true">↗</span></Link>
          <Link href="/videos">Watch Umang teach <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <ContactSection homeHref="/" />
    </main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  </div>;
}
