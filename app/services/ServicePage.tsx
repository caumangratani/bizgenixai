import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from '../InternalLink';
import Navigation from '../custom-solutions/Navigation';
import ContactSection from '../ContactSection';
import PageEnquiry from '../PageEnquiry';
import { SITE_URL, withToolAttribution } from '../seo';
import EmbedBadge from '../tools/_kit/EmbedBadge';
import { CMAI_PRESS, JAGRAN_HEADLINE, PRESS_EVENTS, PRESS_QUOTE } from '../press';
import styles from './service.module.css';

export type ServiceContent = {
  path: string;
  eyebrow: string;
  h1: string;
  lead: string;
  /** A line under the opening paragraph, for a "who we work with" or "who it fits" note. */
  note?: ReactNode;
  primaryCta: string;
  whatTitle: string;
  whatIntro: string;
  items: { title: string; text: string }[];
  /** Second card grid, e.g. example workflows by industry. */
  extra?: { title: string; intro: string; items: { title: string; text: string }[]; /** Cited public facts about the place or industry, each with its source link. */ facts?: { text: string; source: string; href: string }[] };
  /** Named workshops delivered: organisation, place, format, audience, a real photo and a link to the post or reel. Real ones only. */
  workshops?: { title: string; intro: string; items: { org: string; place?: string; date?: string; format: string; audience?: string; photo?: { src: string; alt: string; width: number; height: number }; link?: { label: string; href: string } }[] };
  proofTitle?: string;
  proofIntro?: string;
  /** Links to proof: a case-study slug, or any href. */
  proof?: { label: string; slug?: string; href?: string }[];
  secondaryCta?: { label: string; href: string };
  /** 'none' leaves out the Service node, for profile, FAQ and pricing pages. */
  schemaType?: 'Service' | 'SoftwareApplication' | 'none';
  /** Breadcrumb parent, e.g. Products. */
  parent?: { name: string; href: string };
  /** City served, for local pages. Defaults to India. */
  areaServedCity?: string;
  /** State served, for state pages (schema.org AdministrativeArea). */
  areaServedState?: string;
  /** Countries served, for international pages. Overrides the India default. */
  areaServedCountries?: string[];
  processTitle: string;
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  related: { label: string; href: string }[];
  /** Guides and tools to read before a buying decision. */
  guides?: { title?: string; links: { label: string; href: string }[] };
  serviceType: string;
  /** Enquiry link for the primary button. Defaults to the custom or product enquiry form. */
  contactHref?: string;
  /** One photo under the hero, only where it shows the real thing. */
  photo?: { src: string; alt: string; caption: string; width: number; height: number };
  /** Extra schema.org nodes, e.g. Course or Event. */
  extraJsonLd?: Record<string, unknown>[];
  /** Interactive block shown right under the hero, e.g. a calculator. */
  tool?: ReactNode;
  /** Heading for the FAQ block. */
  faqTitle?: string;
  /** Shows the press coverage of our founder's sessions (data in app/press.ts). */
  press?: boolean;
  /** Optional copy for the enquiry block. Omitted props keep the original wording. */
  enquiry?: { id?: string; title?: string; pitch?: string; prefill?: string; buttonLabel?: string };
};

export default function ServicePage({ content }: { content: ServiceContent }) {
  const contactHref = content.contactHref ?? (content.path.startsWith('/products/')
    ? `/contact?intent=product&product=${encodeURIComponent(content.path.split('/').pop() || '')}#contact-form`
    : '/contact?intent=custom#contact-form');
  const url = `${SITE_URL}${content.path}`;
  const secondary = content.secondaryCta ?? { label: 'See 18 implementations', href: '/case-studies' };
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ...(content.schemaType === 'none' ? [] : [content.schemaType === 'SoftwareApplication'
        ? (content.path.startsWith('/tools') ? withToolAttribution : (node: Record<string, unknown>) => node)({
          '@type': 'SoftwareApplication',
          name: content.serviceType,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          description: content.lead,
          url,
          publisher: { '@id': `${SITE_URL}/#organization` },
        })
        : {
          '@type': 'Service',
          name: content.h1,
          serviceType: content.serviceType,
          description: content.lead,
          url,
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: content.areaServedCountries ? content.areaServedCountries.map(name => ({ '@type': 'Country', name })) : content.areaServedState ? { '@type': 'AdministrativeArea', name: content.areaServedState, containedInPlace: { '@type': 'Country', name: 'India' } } : content.areaServedCity ? { '@type': 'City', name: content.areaServedCity } : { '@type': 'Country', name: 'India' },
        }]),
      {
        '@type': 'FAQPage',
        mainEntity: content.faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          ...(content.parent ? [{ '@type': 'ListItem', position: 2, name: content.parent.name, item: `${SITE_URL}${content.parent.href}` }] : []),
          { '@type': 'ListItem', position: content.parent ? 3 : 2, name: content.eyebrow, item: url },
        ],
      },
      ...(content.path.startsWith('/tools') ? (content.extraJsonLd ?? []).map(node => withToolAttribution(node)) : (content.extraJsonLd ?? [])),
    ],
  };

  return <div className={`${styles.page} ${content.path.startsWith('/tools') ? styles.toolPage : ''}`} id="top">
    <a className={styles.skipLink} href="#main-content">Skip to content</a>
    <Navigation activePath={content.path} theme="light" />
    <main id="main-content">
      <header className={styles.hero}>
        <div className={styles.container}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {content.parent && <><span aria-hidden="true">/</span><Link href={content.parent.href}>{content.parent.name}</Link></>}
            <span aria-hidden="true">/</span><span aria-current="page">{content.eyebrow}</span>
          </nav>
          <p className={styles.eyebrow}>{content.eyebrow}</p>
          <h1>{content.h1}</h1>
          <p className={styles.lead}>{content.lead}</p>
          {content.note && <p className={styles.note}>{content.note}</p>}
          {content.path.startsWith('/tools') && <p className={styles.byline}>Built by <a href="https://www.umangratani.com">Dr. CA Umang Ratani</a>, Founder, Bizgenix AI</p>}
          <div className={styles.actions}>
            <Link className={styles.primary} href={contactHref}>{content.primaryCta} <span aria-hidden="true">→</span></Link>
            <Link className={styles.secondary} href={secondary.href} target={secondary.href.startsWith('http') ? '_blank' : undefined} rel={secondary.href.startsWith('http') ? 'noopener noreferrer' : undefined}>{secondary.label}</Link>
          </div>
        </div>
      </header>

      {content.tool && <section className={`${styles.section} ${styles.container}`} aria-label="Tool">
        {content.tool}
        {content.tool && content.path.startsWith('/tools/') && <EmbedBadge path={content.path} name={content.serviceType} />}
        {content.path.startsWith('/tools') && <PageEnquiry pageName={content.serviceType} path={content.path} {...content.enquiry} />}
      </section>}

      {!content.tool && content.path.startsWith('/tools') && <div className={styles.container}><PageEnquiry pageName={content.serviceType} path={content.path} {...content.enquiry} /></div>}

      {content.photo && <figure className={`${styles.container} ${styles.heroPhoto} ${content.photo.height > content.photo.width ? styles.heroPortrait : ''}`}>
        <Image src={content.photo.src} alt={content.photo.alt} width={content.photo.width} height={content.photo.height} sizes="(max-width: 900px) 92vw, 1400px" priority />
        <figcaption>{content.photo.caption}</figcaption>
      </figure>}

      <section className={styles.section} aria-labelledby="what-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}><h2 id="what-title">{content.whatTitle}</h2><p>{content.whatIntro}</p></div>
          <div className={styles.grid}>{content.items.map((item, index) => <article className={styles.card} key={item.title}>
            <span className={styles.cardIndex}>{String(index + 1).padStart(2, '0')}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>)}</div>
        </div>
      </section>

      {content.extra && <section className={`${styles.section} ${styles.ruled}`} aria-labelledby="extra-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}><h2 id="extra-title">{content.extra.title}</h2><p>{content.extra.intro}</p></div>
          <div className={styles.grid}>{content.extra.items.map((item, index) => <article className={styles.card} key={item.title}>
            <span className={styles.cardIndex}>{String(index + 1).padStart(2, '0')}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>)}</div>
          {content.extra.facts && content.extra.facts.length > 0 && <ul className={styles.note} style={{ marginTop: 24, paddingLeft: 18 }}>
            {content.extra.facts.map(fact => <li key={fact.href + fact.text} style={{ marginBottom: 8 }}>{fact.text} Source: <a href={fact.href} target="_blank" rel="noopener" style={{ color: '#1E6138' }}>{fact.source}</a>.</li>)}
          </ul>}
        </div>
      </section>}

      {content.workshops && <section className={`${styles.section} ${styles.ruled}`} id="workshops" aria-labelledby="workshops-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}><h2 id="workshops-title">{content.workshops.title}</h2><p>{content.workshops.intro}</p></div>
          <div className={styles.grid}>{content.workshops.items.map(item => <article className={`${styles.card} ${styles.workshop}`} key={item.org}>
            {item.photo && <Image src={item.photo.src} alt={item.photo.alt} width={item.photo.width} height={item.photo.height} sizes="(max-width: 700px) 92vw, 380px" />}
            <h3>{item.org}</h3>
            <p className={styles.workshopMeta}>{[item.place, item.date].filter(Boolean).join(' · ')}</p>
            <p>{item.format}{item.audience ? ` ${item.audience}` : ''}</p>
            {item.link && <p><a href={item.link.href} target="_blank" rel="noopener noreferrer">{item.link.label} <span aria-hidden="true">↗</span></a></p>}
          </article>)}</div>
        </div>
      </section>}

      {content.proof && content.proof.length > 0 && <section className={`${styles.section} ${styles.ruled}`} aria-labelledby="proof-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}><h2 id="proof-title">{content.proofTitle}</h2><p>{content.proofIntro}</p></div>
          <ul className={styles.proofList}>{content.proof.map(item => <li key={item.label}><Link href={item.href ?? `/case-studies/${item.slug}`}><span>{item.label}</span><span aria-hidden="true">↗</span></Link></li>)}</ul>
        </div>
      </section>}

      {content.press && <section className={`${styles.section} ${styles.ruled} ${styles.press}`} id="press" aria-labelledby="press-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}><h2 id="press-title">Our founder in the press.</h2><p>Two AI sessions led by our founder and CEO, Dr. CA Umang Ratani, were covered by the trade press and a national Hindi daily in 2026.</p></div>
          <div className={styles.pressEvents}>{PRESS_EVENTS.map((item, index) => <article className={styles.card} key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            {index === 1 && <p className={styles.pressHeadline}><span lang="hi">“{JAGRAN_HEADLINE}”</span> (AI will change how business is done; whoever learns it today will lead the market tomorrow).</p>}
          </article>)}</div>
          <p className={styles.pressLabel}>Reports on the CMAI masterclass</p>
          <ul className={styles.proofList}>{CMAI_PRESS.map(item => <li key={item.url}><a href={item.url} target="_blank" rel="noopener noreferrer"><span>{item.publisher}, {item.date}</span><span aria-hidden="true">↗</span></a></li>)}</ul>
          <blockquote className={styles.pressQuote}><p>“{PRESS_QUOTE.text}”</p><p className={styles.pressBy}>{PRESS_QUOTE.by}</p></blockquote>
          <div className={styles.related}>
            <Link href="/videos/traditional-business-to-ai-powered-business-cmai-talk">Watch the CMAI talk <span aria-hidden="true">↗</span></Link>
            {content.path !== '/corporate-ai-training' && <Link href="/corporate-ai-training">Book corporate AI training <span aria-hidden="true">↗</span></Link>}
            {content.path !== '/about/umang-ratani' && <Link href="/about/umang-ratani">About Dr. CA Umang Ratani <span aria-hidden="true">↗</span></Link>}
          </div>
        </div>
      </section>}

      <section className={styles.section} aria-labelledby="process-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}><h2 id="process-title">{content.processTitle}</h2></div>
          <ol className={styles.steps}>{content.steps.map((step, index) => <li key={step.title}>
            <span className={styles.stepNumber}>{index + 1}</span>
            <div><h3>{step.title}</h3><p>{step.text}</p></div>
          </li>)}</ol>
        </div>
      </section>

      <section className={`${styles.section} ${styles.ruled}`} aria-labelledby="faq-title">
        <div className={`${styles.container} ${styles.faqLayout}`}>
          <h2 id="faq-title">{content.faqTitle ?? 'Questions owners ask'}</h2>
          <div className={styles.faqList}>{content.faqs.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      {content.guides && content.guides.links.length > 0 && <section className={styles.section} aria-labelledby="guides-title">
        <div className={styles.container}>
          <h2 id="guides-title">{content.guides.title ?? 'Read before you decide'}</h2>
          <ul className={styles.guideLinks}>{content.guides.links.map(item => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
        </div>
      </section>}

      <section className={styles.section} aria-label="Related pages">
        <div className={`${styles.container} ${styles.related}`}>{content.related.map(item => <Link key={item.href} href={item.href}>{item.label} <span aria-hidden="true">↗</span></Link>)}</div>
      </section>

      <ContactSection homeHref="/" surface={content.path.startsWith('/tools') ? 'tool' : undefined} />
    </main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  </div>;
}
