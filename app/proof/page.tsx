import type { Metadata } from 'next';
import Link from '../InternalLink';
import Navigation from '../custom-solutions/Navigation';
import ContactSection from '../ContactSection';
import { pageMeta, SITE_URL } from '../seo';
import s from './proof.module.css';
import { stats, events, testimonials, corporate, alsoTrained, associations, professionalBodies, reviewUrl, profileUrl, faqs, reels, viewsAsOf, launch, solutions, caseStudyPicks, type ProofItem } from './content';

const title = 'Proof of work | Bizgenix AI';
const description = 'Events, workshops, corporate AI training and AI solutions by Bizgenix AI and Dr. CA Umang Ratani, in one place: Scale With AI city editions, participant feedback, named company and association sessions, and the products we have built.';
export const metadata: Metadata = pageMeta({ title, description, path: '/proof', image: { url: '/proof/ahmedabad-oct-2026.webp', width: 640, height: 480, alt: 'Umang Ratani on stage at Scale With AI Ahmedabad' } });

const TRAINING = '/contact?intent=training#contact-form';
const SOLUTIONS = '/contact?intent=custom#contact-form';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmt = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; };

function Card({ item, cta }: { item: ProofItem; cta?: string }) {
  return <article className={s.card}>
    {item.image && <a href={item.href} rel="noopener" target="_blank" aria-hidden="true" tabIndex={-1} className={s.media}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.image.src} alt={item.image.alt} width={640} height={480} loading="lazy" decoding="async" />
      {item.kind === 'Reel' && <span className={s.play} aria-hidden="true">▶</span>}
    </a>}
    <div className={s.body}>
      <p className={s.meta}>{item.meta}</p>
      <h3>{item.title}</h3>
      {item.attendance && <p className={s.count}><strong>{item.attendance.value}</strong> <span>({item.attendance.source})</span></p>}
      <p>{item.text}</p>
      <p className={s.links}>
        {item.href && <a href={item.href} rel="noopener" target="_blank">{cta || `Watch the ${item.kind === 'Post' ? 'post' : 'reel'}`} ↗</a>}
        {item.more?.map(m => m.href.startsWith('http') ? <a key={m.href} href={m.href} rel="noopener" target="_blank">{m.label} ↗</a> : <Link key={m.href} href={m.href}>{m.label} →</Link>)}
      </p>
      {item.posted && <p className={s.posted}>Instagram {item.account}, posted {fmt(item.posted)}</p>}
    </div>
  </article>;
}

export default function ProofPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/proof#page`,
        name: 'Proof of work: Bizgenix AI and Dr. CA Umang Ratani',
        url: `${SITE_URL}/proof`,
        description,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        about: [{ '@id': `${SITE_URL}/#organization` }, { '@id': `${SITE_URL}/#founder` }],
        primaryImageOfPage: `${SITE_URL}/proof/ahmedabad-oct-2026.webp`,
        mainEntity: {
          '@type': 'ItemList',
          name: 'Scale With AI events',
          itemListOrder: 'https://schema.org/ItemListOrderDescending',
          numberOfItems: events.length,
          itemListElement: events.map((e, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'Event',
              name: e.name,
              startDate: e.date,
              eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
              eventStatus: 'https://schema.org/EventScheduled',
              location: { '@type': 'Place', name: e.venue || e.city, address: { '@type': 'PostalAddress', addressLocality: e.city, addressCountry: 'IN' } },
              image: e.image ? [`${SITE_URL}${e.image.src}`] : undefined,
              description: e.text,
              organizer: { '@id': `${SITE_URL}/#organization` },
              performer: { '@id': `${SITE_URL}/#founder` },
              url: `${SITE_URL}${e.page}`,
              sameAs: e.href,
            },
          })),
        },
      },
      { '@type': 'FAQPage', mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` }, { '@type': 'ListItem', position: 2, name: 'Proof of work', item: `${SITE_URL}/proof` }] },
    ],
  };

  return <div className={s.page} id="top">
    <a className={s.skip} href="#main-content">Skip to content</a>
    <Navigation activePath="/proof" theme="light" />
    <main id="main-content">
      <header className={s.hero}>
        <p className={s.eyebrow}>PROOF OF WORK</p>
        <h1>The rooms, the teams and the AI we have built.</h1>
        <p className={s.lead}>Bizgenix AI builds AI solutions for Indian businesses and runs hands-on AI training. Dr. CA Umang Ratani, Founder and CEO, leads the training. Every item below links to the original post or page.</p>
        <ul className={s.stats}>{stats.map(([n, l]) => <li key={n}><strong>{n}</strong><span>{l}</span></li>)}</ul>
        <div className={s.ctas}>
          <Link className={s.primary} href={TRAINING}>Corporate training enquiry</Link>
          <Link className={s.secondary} href={SOLUTIONS}>AI solutions enquiry</Link>
        </div>
        <nav className={s.jump} aria-label="On this page">
          <a href="#events">Events</a><a href="#voices">What participants say</a><a href="#corporate">Company training</a><a href="#associations">Associations</a><a href="#professional-bodies">Professional bodies</a><a href="#reels">Reels</a><a href="#built">AI we built</a>
        </nav>
      </header>

      <section className={s.section} id="events" aria-labelledby="events-title">
        <h2 id="events-title">Scale With AI events</h2>
        <p className={s.intro}>Full-day, in-person AI workshops for business owners, run by Bizgenix AI. Newest first. Attendance is shown only where a caption or our event page states it.</p>
        <div className={s.grid}>{events.map(e => <Card key={e.id} item={{ ...e, more: [{ label: 'Event page', href: e.page }, ...(e.more || [])] }} />)}</div>
        <p className={s.more}><Link href="/scale-with-ai">All Scale With AI editions →</Link></p>
      </section>

      <section className={s.section} id="voices" aria-labelledby="voices-title">
        <h2 id="voices-title">What participants say</h2>
        <p className={s.intro}>Feedback films recorded with participants after the workshops, in their own words.</p>
        <div className={s.grid}>{testimonials.map(t => <Card key={t.id} item={t} cta="Watch the feedback" />)}</div>
        <div className={s.review}>
          <p><strong>Attended a session or worked with us?</strong> A short, honest Google review helps other business owners find this work.</p>
          <a className={s.primary} href={reviewUrl} rel="noopener" target="_blank">Review us on Google ↗</a>
          <a className={s.reviewProfile} href={profileUrl} rel="noopener" target="_blank">See Bizgenix AI on Google Maps ↗</a>
        </div>
      </section>

      <section className={s.section} id="corporate" aria-labelledby="corporate-title">
        <h2 id="corporate-title">Corporate AI training delivered</h2>
        <p className={s.intro}>On-site training for company teams, built around their own work.</p>
        <div className={s.grid}>{corporate.map(c => <Card key={c.id} item={c} />)}</div>
        {alsoTrained.length > 0 && <p className={s.also}>Also trained: {alsoTrained.join(', ')}.</p>}
        <p className={s.more}><Link href="/corporate-ai-training">How our corporate AI training works →</Link></p>
      </section>

      <section className={s.section} id="associations" aria-labelledby="associations-title">
        <h2 id="associations-title">Associations and business networks</h2>
        <p className={s.intro}>Industry associations and business networks that hosted AI sessions for their members.</p>
        <div className={s.grid}>{associations.map(a => <Card key={a.id} item={a} />)}</div>
        <h3 className={s.sub} id="professional-bodies">Professional bodies</h3>
        <p className={s.intro}>Delivered full-day AI workshops for ICAI members in Surat, Gandhinagar and Jamnagar in 2026, in the AICA Level 1 programme.</p>
        <ul className={s.plain}>{professionalBodies.map(b => <li key={b.id}><strong>{b.title}</strong> <span>{b.text}{b.note ? ` ${b.note}.` : ''}</span> <a href={b.href} rel="noopener" target="_blank">Watch the reel ↗</a> <small>Instagram {b.account}, posted {fmt(b.posted)}</small></li>)}</ul>
      </section>

      <section className={s.section} id="reels" aria-labelledby="reels-title">
        <h2 id="reels-title">Most-watched reels</h2>
        <p className={s.intro}>Short AI explainers from Dr. CA Umang Ratani on Instagram. Views as of {viewsAsOf}; these are reach, not attendance.</p>
        <ol className={s.reels}>{reels.map(r => <li key={r.id}><a href={r.href} rel="noopener" target="_blank"><span className={s.views}>{r.views}<small> views</small></span><span className={s.reelText}><strong>{r.title}</strong><span>{r.text}</span><small>{r.account} · {fmt(r.posted!)}</small></span><span aria-hidden="true">↗</span></a></li>)}</ol>
        <p className={s.more}><Link href="/videos">Full talks and lessons on video →</Link></p>
      </section>

      <section className={s.section} id="built" aria-labelledby="built-title">
        <h2 id="built-title">AI we have built</h2>
        <p className={s.intro}>110+ AI solutions and automations for 60+ organisations across 20+ industries, plus our own products.</p>
        <div className={s.grid}><Card item={launch} cta="See the launch post" /></div>
        <ul className={s.solutions}>{solutions.map(x => <li key={x.href}><Link href={x.href}><strong>{x.title}</strong><span>{x.text}</span></Link></li>)}</ul>
        <h3 className={s.sub}>Case studies</h3>
        <ul className={s.cases}>{caseStudyPicks.map(c => <li key={c.href}><Link href={c.href}><strong>{c.title}</strong><span>{c.industry}</span></Link></li>)}</ul>
        <p className={s.more}><Link href="/case-studies">All 18 case studies →</Link></p>
      </section>

      <section className={s.section} id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Questions</h2>
        <div className={s.faq}>{faqs.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </section>

      <section className={s.final} aria-labelledby="final-title">
        <h2 id="final-title">Want this for your team or your business?</h2>
        <div className={s.ctas}>
          <Link className={s.primary} href={TRAINING}>Corporate training enquiry</Link>
          <Link className={s.secondary} href={SOLUTIONS}>AI solutions enquiry</Link>
        </div>
        <p className={s.contact}><a href={reviewUrl} rel="noopener" target="_blank">Review us on Google ↗</a></p>
        <p className={s.contact}>Or WhatsApp <a href="https://wa.me/918780671906" rel="noopener">+91 87806 71906</a> · <a href="mailto:info@bizgenix.ai">info@bizgenix.ai</a></p>
      </section>
    </main>
    <ContactSection homeHref="/" footerOnly />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  </div>;
}
