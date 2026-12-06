import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '../../InternalLink';
import Navigation from '../../custom-solutions/Navigation';
import ContactSection from '../../ContactSection';
import { pageMeta, SITE_URL } from '../../seo';
import p from '../_ui/proof.module.css';
import LiteYouTube from '../_ui/LiteYouTube';
import { SectionNav, StickyCta, PrintButton } from '../_ui/Chrome';
import { events, corporate, associations, professionalBodies, voiceVideos, voiceReels, clientNames, cities, type Session } from './content';

// Sub-page of the /proof hub (Umang, 6 Dec 2026): the training side of our proof, to send for corporate training
// enquiries. Design follows the SEO desk's brief of 6 Dec 2026: a real room first, names second, video on tap.

const path = '/proof/training';
const title = 'AI Training Proof: Workshops, Events and Testimonials | Bizgenix AI';
const description = 'AI workshops Bizgenix AI has delivered, with the video from each room: Scale With AI in four cities, corporate training, industry bodies and participant testimonials.';

export const metadata: Metadata = pageMeta({ title, description, path });

const faqs = [
  { q: 'How many people has Bizgenix AI trained on AI?', a: 'Our founder, Dr. CA Umang Ratani, has trained 2,100+ people on AI physically in the last two years, in corporate sessions, industry forums and our own Scale With AI events.' },
  { q: 'Which companies and associations has Bizgenix AI trained?', a: 'Corporate sessions include SJ Sangath Group at GIFT City, Lialac Insight in Navi Mumbai, Precihole Group and Kalamandir Jewellers in Surat. Association sessions include CMAI in Mumbai for 600+ apparel professionals, the ReTechCon 2026 masterclass with the Retailers Association of India and CMAI, the AI Summit in Gurugram, JITO Pune and BNI Ahmedabad.' },
  { q: 'Where have the Scale With AI events been held?', a: 'In Ahmedabad (10 January and 31 October 2026), Surat (28 February 2026), Mumbai (2 May 2026) and Vadodara (22 August 2026).' },
  { q: 'Can I see what participants said?', a: 'Yes. The page has videos of participants speaking on camera after the workshops in Ahmedabad, Surat, Mumbai and Vadodara.' },
  { q: 'Can the training be run at our office?', a: 'Yes. Corporate workshops are run at your office, on your team\'s own work, in English, Hindi or Gujarati.' },
];

const numbers = [
  { value: '2,100+', label: 'people trained on AI in person, in two years' },
  { value: '5', label: 'Scale With AI editions in 2026' },
  { value: '8', label: 'cities' },
  { value: '600+', label: 'in one room, at CMAI Mumbai' },
];

const sections = [
  { id: 'events', label: 'Events' },
  { id: 'corporate', label: 'Corporate training' },
  { id: 'associations', label: 'Associations' },
  { id: 'voices', label: 'What participants say' },
  { id: 'professional-bodies', label: 'Professional bodies' },
  { id: 'faq', label: 'FAQ' },
];

const videos = [
  ...events.map(e => ({ id: e.youtube, name: e.videoTitle, description: `Scale With AI, ${[e.city, e.date, e.venue].filter(Boolean).join(", ")}. ${e.count}.` })),
  ...[...corporate, ...associations].filter(s => s.youtube).map(s => ({ id: s.youtube!, name: s.videoTitle!, description: `${s.org}. ${s.text}` })),
  ...voiceVideos.map(v => ({ id: v.youtube, name: `AI training testimonials: ${v.title}`, description: `Participants on camera after a Bizgenix AI workshop. ${v.place}.` })),
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: title, description, url: `${SITE_URL}${path}`, about: { '@id': `${SITE_URL}/#organization` }, isPartOf: { '@type': 'WebPage', url: `${SITE_URL}/proof` } },
    // uploadDate is left out on purpose: we do not guess dates.
    ...videos.map(v => ({ '@type': 'VideoObject', name: v.name, description: v.description, thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`, contentUrl: `https://www.youtube.com/watch?v=${v.id}` })),
    { '@type': 'FAQPage', mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Proof of work', item: `${SITE_URL}/proof` },
      { '@type': 'ListItem', position: 3, name: 'Training', item: `${SITE_URL}${path}` },
    ] },
  ],
};

function SessionCard({ s }: { s: Session }) {
  return <article className={p.card}>
    {s.youtube ? <LiteYouTube id={s.youtube} title={s.videoTitle!} /> : s.photo ? <Image className={p.photo} src={s.photo.src} alt={s.photo.alt} width={640} height={360} sizes="(max-width: 900px) 90vw, 400px" style={{ objectPosition: s.photo.pos }} /> : null}
    <div className={p.cardBody}>
      <span className={p.tag}>{s.tag}</span>
      <h3>{s.org}</h3>
      <p>{s.text}</p>
      <p className={p.meta}>{s.place} · <a href={s.instagram} target="_blank" rel="noopener noreferrer">{s.youtube ? 'Also on Instagram' : 'See the post on Instagram'}</a></p>
    </div>
  </article>;
}

export default function ProofTrainingPage() {
  return <div className={p.wrap} id="top">
    <div className={p.noPrint}><Navigation activePath={path} theme="light" /></div>
    <main id="main-content">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={`${p.container} ${p.printOnly}`} src="/bizgenixlogo.webp" alt="Bizgenix AI" style={{ width: 150, margin: '0 0 12px' }} loading="lazy" />
      <header className={p.hero} id="proof-hero">
        <Image src="/training/hall-crowd-mumbai.jpg" alt="A full hall of business owners at a Bizgenix AI training event in Mumbai" width={1600} height={1066} sizes="100vw" priority />
        <div className={`${p.container} ${p.heroInner}`}>
          <p className={p.crumb}><Link href="/proof">Proof of work</Link> · Training</p>
          <h1>Real rooms. Named teams. Every session on video.</h1>
          <p className={p.sub}>2,100+ people trained on AI in person in two years, led by Dr. CA Umang Ratani, founder of Bizgenix AI.</p>
          <div className={p.actions}>
            <Link className={p.btn} href="/contact?intent=training#contact-form">Plan training for your team <span aria-hidden="true">→</span></Link>
            <a className={p.btnGhost} href="https://wa.me/918780671906" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            <PrintButton className={p.btnGhost} />
          </div>
        </div>
      </header>

      <div className={p.container}>
        <div className={p.numbers}>{numbers.map(n => <div className={p.number} key={n.label}><strong>{n.value}</strong><span>{n.label}</span></div>)}</div>
        <section className={p.names} aria-labelledby="names-title">
          <h2 className={p.label} id="names-title">Rooms we have trained in</h2>
          <ul className={p.chips}>{clientNames.map(n => <li key={n}>{n}</li>)}</ul>
          <p className={p.cities}>{cities}</p>
        </section>
      </div>

      <SectionNav items={sections} />

      <section className={p.section} id="events" aria-labelledby="events-title">
        <div className={p.container}>
          <div className={p.head}><h2 id="events-title">Scale With AI: our own events for business owners.</h2><p>One-day, in-person AI workshops, run by Bizgenix AI. Five editions in four cities in 2026.</p></div>
          <ol className={p.timeline}>{events.map(e => <li className={p.event} key={e.date}>
            <div>
              <span className={p.badge}>{e.date}</span>
              <h3>{e.city}</h3>
              {e.venue ? <p className={p.venue}>{e.venue}</p> : null}
              <p className={p.count}>{e.count}</p>
              <div className={p.links}>
                {e.page ? <Link href={e.page}>Event page</Link> : null}
                <a href={`https://www.youtube.com/watch?v=${e.youtube}`} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
              </div>
              <p className={p.meta}>Source: <a href={e.instagram} target="_blank" rel="noopener noreferrer">the post on Instagram @umangratani.ai</a></p>
            </div>
            <LiteYouTube id={e.youtube} title={e.videoTitle} />
          </li>)}</ol>
        </div>
      </section>

      <section className={`${p.section} ${p.alt}`} id="corporate" aria-labelledby="corporate-title">
        <div className={p.container}>
          <div className={p.head}><h2 id="corporate-title">Corporate AI training delivered.</h2><p>In-house sessions for company teams, on their own work.</p></div>
          <div className={`${p.cards} ${p.cards2}`}>{corporate.map(s => <SessionCard s={s} key={s.org} />)}</div>
        </div>
      </section>

      <section className={p.section} id="associations" aria-labelledby="associations-title">
        <div className={p.container}>
          <div className={p.head}><h2 id="associations-title">Associations and business networks.</h2><p>Sessions for industry bodies and business communities.</p></div>
          <div className={p.cards}>{associations.map(s => <SessionCard s={s} key={s.org} />)}</div>
        </div>
      </section>

      <section className={`${p.section} ${p.dark}`} id="voices" aria-labelledby="voices-title">
        <div className={p.container}>
          <div className={p.head}><h2 id="voices-title">What participants say.</h2><p>Participants on camera, at the end of the day.</p></div>
          <div className={`${p.cards} ${p.cards2}`}>{voiceVideos.map(v => <article className={p.card} key={v.youtube}>
            <LiteYouTube id={v.youtube} title={v.title} />
            <div className={p.cardBody}><h3>{v.title}</h3><p className={p.meta}>{v.place}</p></div>
          </article>)}</div>
          <div className={p.swipe} style={{ marginTop: 22, gridTemplateColumns: 'repeat(4,minmax(0,1fr))' }}>{voiceReels.map(r => <a className={p.reel} href={r.href} target="_blank" rel="noopener noreferrer" key={r.title}>
            <span><strong>{r.title}</strong><span>{r.place} · Watch on Instagram ↗</span></span>
          </a>)}</div>
        </div>
      </section>

      <section className={p.section} id="professional-bodies" aria-labelledby="bodies-title">
        <div className={p.container}>
          <div className={p.head}><h2 id="bodies-title">Professional bodies.</h2><p>Full-day AI workshops delivered for members in 2026.</p></div>
          <ul className={p.plain}>{professionalBodies.map(b => <li key={b.place}><strong>{b.place}</strong><span>{b.text} <a href={b.href} target="_blank" rel="noopener noreferrer" className={p.noPrint} style={{ textDecoration: 'underline' }}>See the post</a></span></li>)}</ul>
        </div>
      </section>

      <section className={`${p.section} ${p.alt} ${p.noPrint}`} id="faq" aria-labelledby="faq-title">
        <div className={p.container}>
          <div className={p.head}><h2 id="faq-title">Questions people ask</h2></div>
          <div className={p.faq}>{faqs.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
          <div className={p.related}>
            <Link href="/proof">All proof of work</Link>
            <Link href="/proof/solutions">AI solutions we have built</Link>
            <Link href="/corporate-ai-training">Corporate AI training</Link>
            <Link href="/scale-with-ai">Scale With AI events</Link>
          </div>
        </div>
      </section>

      <div className={`${p.container} ${p.printOnly} ${p.printContact}`}>
        <strong>Bizgenix AI</strong> · bizgenix.ai/proof/training<br />
        Phone and WhatsApp: +91 87806 71906 · Email: info@bizgenix.ai<br />
        G-13, Silver Radiance-2, Science City Road, Sola, Ahmedabad, Gujarat 380060
      </div>

      <div className={p.noPrint}><ContactSection homeHref="/" /></div>
    </main>
    <StickyCta />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  </div>;
}
