import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '../../InternalLink';
import Navigation from '../../custom-solutions/Navigation';
import ContactSection from '../../ContactSection';
import { pageMeta, SITE_URL } from '../../seo';
import { caseStudies } from '../../case-studies/content';
import p from '../_ui/proof.module.css';
import LiteYouTube from '../_ui/LiteYouTube';
import { SectionNav, StickyCta, PrintButton } from '../_ui/Chrome';

// Sub-page of the /proof hub (Umang, 6 Dec 2026): the solutions side of our proof, to send for AI solution enquiries.
// Case studies and their screenshots come straight from app/case-studies/content.ts, so this page never drifts from
// them. No prices here (desk brief, 6 Dec 2026); prices live on /pricing and the product pages.

const path = '/proof/solutions';
const title = 'AI Solutions We Have Built: Case Studies and Products | Bizgenix AI';
const description = 'AI solutions Bizgenix AI has built: 110+ solutions and automations for 60+ organisations, 18 published case studies by industry, and five ready AI products.';

export const metadata: Metadata = pageMeta({ title, description, path });

const launch = { id: 'X-RmucLvUL4', name: 'Growth Intelligence launch, Bizgenix AI, October 2026' };

const products = [
  { name: 'Growth Intelligence', text: 'An AI Chief Value Officer for businesses on Tally: cash, receivables, stock and margin, with the next action for each.', href: '/products/growth-intelligence' },
  { name: 'Bizgenix AI CRM', text: 'Leads from ads, IndiaMART, Justdial, WhatsApp and email in one workspace, each with an owner and a next action.', href: '/products/ai-crm' },
  { name: 'BizChat', text: 'A WhatsApp AI chatbot for replies, follow-ups and payment reminders.', href: '/products/bizchat' },
  { name: 'AI Voice Agent', text: 'Answers and makes customer calls in Gujarati, Hindi and English.', href: '/products/voice-ai' },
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
const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const sections = [...categories.map(c => ({ id: slug(c), label: c })), { id: 'products', label: 'Products' }, { id: 'faq', label: 'FAQ' }];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: title, description, url: `${SITE_URL}${path}`, about: { '@id': `${SITE_URL}/#organization` }, isPartOf: { '@type': 'WebPage', url: `${SITE_URL}/proof` } },
    { '@type': 'ItemList', name: 'Published AI case studies', itemListElement: caseStudies.map((study, index) => ({ '@type': 'ListItem', position: index + 1, name: `${study.client}: ${study.title}`, url: `${SITE_URL}/case-studies/${study.slug}` })) },
    { '@type': 'VideoObject', name: launch.name, description: 'The launch of Growth Intelligence, the AI Chief Value Officer for businesses on Tally, by Bizgenix AI.', thumbnailUrl: `https://i.ytimg.com/vi/${launch.id}/hqdefault.jpg`, embedUrl: `https://www.youtube-nocookie.com/embed/${launch.id}`, contentUrl: `https://www.youtube.com/watch?v=${launch.id}` },
    { '@type': 'FAQPage', mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Proof of work', item: `${SITE_URL}/proof` },
      { '@type': 'ListItem', position: 3, name: 'Solutions', item: `${SITE_URL}${path}` },
    ] },
  ],
};

export default function ProofSolutionsPage() {
  return <div className={p.wrap} id="top">
    <div className={p.noPrint}><Navigation activePath={path} theme="light" /></div>
    <main id="main-content">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={`${p.container} ${p.printOnly}`} src="/bizgenixlogo.webp" alt="Bizgenix AI" style={{ width: 150, margin: '0 0 12px' }} loading="lazy" />
      <header className={p.hero} id="proof-hero">
        <Image src="/people/umang-ratani-teaching-ahmedabad-2026.jpg" alt="Dr. CA Umang Ratani, founder of Bizgenix AI, presenting on stage in Ahmedabad in 2026" width={1600} height={1066} sizes="100vw" priority style={{ objectPosition: 'center 25%' }} />
        <div className={`${p.container} ${p.heroInner}`}>
          <p className={p.crumb}><Link href="/proof">Proof of work</Link> · Solutions</p>
          <h1>The AI we have built, running inside real businesses.</h1>
          <p className={p.sub}>110+ AI solutions and automations for 60+ organisations across 20+ industries. {caseStudies.length} are published here, with screens from the working system.</p>
          <div className={p.actions}>
            <Link className={p.btn} href="/contact?intent=custom#contact-form">Talk to us about your process <span aria-hidden="true">→</span></Link>
            <a className={p.btnGhost} href="https://wa.me/918780671906" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            <PrintButton className={p.btnGhost} />
          </div>
        </div>
      </header>

      <div className={p.container}>
        <div className={p.numbers}>{numbers.map(n => <div className={p.number} key={n.label}><strong>{n.value}</strong><span>{n.label}</span></div>)}</div>
        <section className={p.names} aria-labelledby="names-title">
          <h2 className={p.label} id="names-title">Industries in the published work</h2>
          <ul className={p.chips}>{Array.from(new Set(caseStudies.map(s => s.industry))).map(n => <li key={n}>{n}</li>)}</ul>
        </section>
      </div>

      <SectionNav items={sections} />

      {categories.map((category, index) => <section className={`${p.section} ${index % 2 ? p.alt : ''}`} id={slug(category)} key={category} aria-labelledby={`${slug(category)}-title`}>
        <div className={p.container}>
          <div className={p.head}><h2 id={`${slug(category)}-title`}>{category}.</h2><p>Each card opens the full case study: the business, the problem, what we built and what changed.</p></div>
          <div className={p.cards}>{caseStudies.filter(study => study.category === category).map(study => {
            const shot = study.images?.[0];
            return <article className={p.card} key={study.slug}>
              {shot ? <Image className={p.shot} src={shot.src} alt={`${study.client}: ${shot.caption}`} width={shot.width} height={shot.height} sizes="(max-width: 900px) 90vw, 400px" /> : null}
              <div className={p.cardBody}>
                <span className={p.tag}>{study.kind} · {study.industry}</span>
                <h3>{study.client}</h3>
                <p><strong>{study.title}.</strong> {study.summary}</p>
                <Link className={p.cardLink} href={`/case-studies/${study.slug}`}>Read the case study →</Link>
              </div>
            </article>;
          })}</div>
        </div>
      </section>)}

      <section className={`${p.section} ${p.dark}`} id="products" aria-labelledby="products-title">
        <div className={p.container}>
          <div className={p.head}><h2 id="products-title">Ready products, built from that work.</h2><p>Problems we kept solving for clients became products. Growth Intelligence launched on 10 October 2026.</p></div>
          <div className={p.cards}>
            <article className={p.card}>
              <LiteYouTube id={launch.id} title={launch.name} />
              <div className={p.cardBody}><span className={p.tag}>Launch video</span><h3>{products[0].name}</h3><p>{products[0].text}</p><Link className={p.cardLink} href={products[0].href}>See {products[0].name} →</Link></div>
            </article>
            {products.slice(1).map(item => <article className={p.card} key={item.name}>
              <div className={p.cardBody}><h3>{item.name}</h3><p>{item.text}</p><Link className={p.cardLink} href={item.href}>See {item.name} →</Link></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className={`${p.section} ${p.noPrint}`} id="faq" aria-labelledby="faq-title">
        <div className={p.container}>
          <div className={p.head}><h2 id="faq-title">Questions people ask</h2></div>
          <div className={p.faq}>{faqs.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
          <div className={p.related}>
            <Link href="/proof">All proof of work</Link>
            <Link href="/proof/training">Training we have delivered</Link>
            <Link href="/case-studies">All case studies</Link>
            <Link href="/custom-solutions">Custom AI solutions</Link>
            <Link href="/pricing">Pricing</Link>
          </div>
        </div>
      </section>

      <div className={`${p.container} ${p.printOnly} ${p.printContact}`}>
        <strong>Bizgenix AI</strong> · bizgenix.ai/proof/solutions<br />
        Phone and WhatsApp: +91 87806 71906 · Email: info@bizgenix.ai<br />
        G-13, Silver Radiance-2, Science City Road, Sola, Ahmedabad, Gujarat 380060
      </div>

      <div className={p.noPrint}><ContactSection homeHref="/" /></div>
    </main>
    <StickyCta />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  </div>;
}
