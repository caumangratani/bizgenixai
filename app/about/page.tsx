import type { Metadata } from 'next';
import { pageMeta } from '../seo';
import Image from 'next/image';
import Link from '../InternalLink';
import Navigation from '../custom-solutions/Navigation';
import ContactSection from '../ContactSection';
import { directors, impact } from './content';
import JourneyTimeline from './JourneyTimeline';
import ScrollReveal from './ScrollReveal';
import styles from './page.module.css';

const title = 'About Bizgenix AI | AI Company in Ahmedabad, India';
const description = 'Meet Bizgenix AI, an AI implementation and business automation company building intelligent products, custom solutions and practical AI education for Indian businesses.';
export const metadata: Metadata = pageMeta({ title, description, path: '/about' });

const journey = [
  ['Before 2025', 'Business consulting foundations', 'Umang Ratani’s consulting work with owner-led businesses shaped the problems the team would later address with software.'],
  ['2023–2025', 'Clients ask for automation', 'Client requests led to work on WhatsApp agents, voice agents and operating dashboards. This is the founder’s journey before the company was established.'],
  ['2025', 'Bizgenix AI is founded', 'Bizgenix AI Solutions Pvt. Ltd. was founded in Ahmedabad in 2025.'],
  ['Today', 'Consulting, products and training', 'The company brings together custom AI solutions, its own products and practical AI education.'],
] as const;

export default function AboutPage() {
  return <div className={styles.page} id="top">
    <a className={styles.skipLink} href="#main-content">Skip to content</a>
    <Navigation activePath="/about" theme="light" />
    <main id="main-content">
      <section className={`${styles.container} ${styles.intro}`} aria-labelledby="intro-title"><div><h1 id="intro-title">Business understanding first.<br /><em>Technology with purpose.</em></h1><div className={styles.introCopy}><p>Businesses generate more data than ever, yet many still depend on manual operations, disconnected software and delayed decisions.</p><p>We work closely with every client to understand their processes, identify bottlenecks and build systems that improve efficiency, visibility and growth.</p><p>Bizgenix AI has built 110+ AI solutions for 60+ organisations across 20+ industries. Founder Umang Ratani has trained 2,100+ people on AI in the last two years, and has worked with 350+ companies over 13+ years as a business consultant and Virtual CEO, handling a client portfolio of ₹1,000+ Cr.</p><p>Read the <Link href="/resources/bizgenix-ai-company-profile" style={{ color: '#1E6138', display: 'inline-flex', alignItems: 'center', minHeight: 44 }}>Bizgenix AI company profile (PDF)</Link>, <Link href="/ai-consulting" style={{ color: '#1E6138', display: 'inline-flex', alignItems: 'center', minHeight: 44 }}>AI consulting for Indian SMEs</Link>, <Link href="/corporate-ai-training" style={{ color: '#1E6138', display: 'inline-flex', alignItems: 'center', minHeight: 44 }}>Corporate AI training</Link> and <Link href="/products/growth-intelligence" style={{ color: '#1E6138', display: 'inline-flex', alignItems: 'center', minHeight: 44 }}>Growth Intelligence</Link>. <a href="https://www.umangratani.com/" style={{ color: '#1E6138', display: 'inline-flex', alignItems: 'center', minHeight: 44 }}>Dr. CA Umang Ratani (umangratani.com)</a></p></div></div></section>

      <section className={styles.purpose} aria-label="Our vision and mission"><ScrollReveal className={`${styles.container} ${styles.purposeGrid}`}><article><span>01</span><div><p className={styles.eyebrow}>VISION</p><h2>Make the future of business <em>more intelligent.</em></h2><p>To become India’s most trusted AI implementation partner by delivering scalable, secure solutions that create lasting business value.</p></div></article><article><span>02</span><div><p className={styles.eyebrow}>MISSION</p><h2>Make AI practical.<br /><em>Make progress measurable.</em></h2><p>To make artificial intelligence accessible and useful—automating routine work, empowering people and supporting sustainable growth.</p></div></article></ScrollReveal></section>

      <section className={`${styles.container} ${styles.journey}`} aria-labelledby="journey-title"><header><p className={styles.eyebrow}>OUR JOURNEY</p><h2 id="journey-title">Built through action.<br /><em>Growing with purpose.</em></h2></header><JourneyTimeline items={journey} /></section>

      <section className={`${styles.container} ${styles.founder}`} id="leadership" aria-labelledby="founder-title"><div className={styles.founderImage}><Image src="/founder-umang-ratani.webp" alt="Dr. CA Umang Ratani" fill sizes="(max-width: 900px) 90vw, 40vw" /></div><div className={styles.founderCopy}><p className={styles.eyebrow}>FOUNDER &amp; LEADER</p><h2 id="founder-title">Dr. CA<br /><em>Umang Ratani</em></h2><h3>Helping Indian businesses adopt AI in a practical and results-driven way.</h3><p>By combining business strategy, financial expertise and technology, Dr. CA Umang Ratani has guided organizations toward smarter operations and sustainable growth.</p><p><Link className={styles.secondary} href="/about/umang-ratani">Explore Umang Ratani’s profile →</Link></p><ScrollReveal className={styles.founderTags}><span>Business strategy</span><span>Financial expertise</span><span>Technology</span></ScrollReveal></div></section>

      <section className={styles.directors} id="directors" aria-labelledby="directors-title"><div className={styles.container}><header><p className={styles.eyebrow}>OUR DIRECTORS</p><h2 id="directors-title">The people helping shape<br /><em>our direction.</em></h2></header><ScrollReveal className={styles.directorGrid}>{directors.map((director, index) => <article key={director.id}><div className={styles.directorPhoto}><Image src={director.image} alt={director.imageAlt} fill sizes="(max-width: 760px) 86vw, 36vw" style={{ objectPosition: director.imagePosition }} /></div><div className={styles.directorInfo}><span>0{index + 1} / DIRECTOR</span><h3>{director.name}</h3><p className={styles.directorFocus}>{director.focus}</p><p>{director.paragraphs[0]}</p><ul>{director.expertise.map(item => <li key={item}>{item}</li>)}</ul></div></article>)}</ScrollReveal></div></section>

      <section className={`${styles.container} ${styles.results}`} aria-labelledby="results-title"><header><p className={styles.eyebrow}>WHAT WE CREATE</p><h2 id="results-title">All that matters is<br /><em>real business impact.</em></h2></header><div>{impact.slice(0, 4).map(([name, copy], index) => <article key={name}><span>0{index + 1}</span><h3>{name}</h3><p>{copy}</p></article>)}</div></section>

      <section className={styles.team} aria-labelledby="team-title"><div className={styles.container}><header><p className={styles.eyebrow}>ABOUT BIZGENIX AI</p><h2 id="team-title">The people behind<br /><em>practical AI.</em></h2></header><Image className={styles.teamPortrait} src="/bizgenix-team.png" alt="The Bizgenix AI team together at a company event" width={1410} height={899} sizes="(max-width: 700px) calc(100vw - 36px), (max-width: 1200px) 84vw, 1100px" /><p className={styles.teamCopy}>We are strategists, builders and educators working together to turn emerging technology into systems businesses can actually use.</p></div></section>

      <section className={styles.cta} aria-labelledby="cta-title"><div className={styles.container}><p className={styles.eyebrow}>LET’S BUILD WHAT COMES NEXT</p><h2 id="cta-title">Bring us the challenge.<br /><em>We’ll build the intelligent way forward.</em></h2><div><Link className={styles.secondary} href="/contact#contact-form">Contact our team</Link> <Link className={styles.secondary} href="/proof">See our proof of work</Link></div></div></section>
    </main>
    <ContactSection homeHref="/" footerOnly />
  </div>;
}
