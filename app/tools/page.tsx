import type { Metadata } from 'next';
import Link from '../InternalLink';
import Navigation from '../custom-solutions/Navigation';
import ContactSection from '../ContactSection';
import PageEnquiry from '../PageEnquiry';
import { pageMeta, SITE_URL } from '../seo';
import styles from '../services/service.module.css';
import { toolGroups } from './catalog';

// Index of the free tools. /tools returned 404 (toolkit review, 6 Dec 2026) while the tool pages sit under it.
// Add a tool here when its page ships.
const path = '/tools';
const title = 'Free Business Tools for Owners: Scorecards and Calculators | Bizgenix AI';
const description = 'Free tools for business owners from Bizgenix AI: the 4 PM AI Owner Toolkit, the 5-Leak Score and a working capital calculator. No sign-up. We do not store your answers.';

export const metadata: Metadata = pageMeta({ title, description, path });

// The toolkit stays on its own subdomain (Umang, 6 Dec 2026). Its tools will also be rebuilt under /tools in a follow-up PR.
const toolkit = { name: 'The 4 PM AI Owner Toolkit', text: 'Free tools and ready AI jobs for the work that eats an owner\'s week: payment follow-ups, customer replies, SOPs and hiring. No sign-up. Each result shows what a person still needs to check.', href: 'https://4pmaiowner.bizgenix.ai/' };


const tools = toolGroups.flatMap(group => group.tools);

// Mirrors the toolkit's "connect" cards (toolkit review, 6 Dec 2026). Links go to our own pages. No prices here.
const byProblem = [
  { problem: 'Overdue payments and cash you cannot see', answer: 'Growth Intelligence', href: '/products/growth-intelligence' },
  { problem: 'WhatsApp replies and reminders taking your day', answer: 'BizChat', href: '/products/bizchat' },
  { problem: 'Enquiries answered late or not at all', answer: 'Bizgenix AI CRM and the AI Voice Agent', href: '/products/ai-crm' },
  { problem: 'A process only you know how to run', answer: 'ScaleOS', href: '/products/scaleos' },
  { problem: 'A job no ready tool fits', answer: 'Custom AI solutions', href: '/custom-solutions' },
  { problem: 'A team that is not using AI well yet', answer: 'Corporate AI training', href: '/corporate-ai-training' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: title, description, url: `${SITE_URL}${path}`, about: { '@id': `${SITE_URL}/#organization` } },
    { '@type': 'ItemList', itemListElement: [toolkit, ...tools].map((tool, index) => ({ '@type': 'ListItem', position: index + 1, name: tool.name, url: tool.href.startsWith('http') ? tool.href : `${SITE_URL}${tool.href}` })) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Free tools', item: `${SITE_URL}${path}` },
    ] },
  ],
};

export default function ToolsPage() {
  return <div className={`${styles.page} ${styles.toolPage}`} id="top">
    <a className={styles.skipLink} href="#main-content">Skip to content</a>
    <Navigation activePath={path} theme="light" />
    <main id="main-content">
      <header className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Free tools</p>
          <h1>Free tools for business owners.</h1>
          <p className={styles.lead}>Short scorecards and calculators from Bizgenix AI that show where time and money are stuck in your business. They are free, need no sign-up, and run in your browser. We do not store or send your answers.</p>
          <p className={styles.byline}>Built by <a href="https://www.umangratani.com">Dr. CA Umang Ratani</a>, Founder, Bizgenix AI</p>
        </div>
      </header>
      <section className={styles.section} aria-label="Tools">
        <div className={styles.container}>
          <article className={styles.card} style={{ marginBottom: 22 }}>
            <span className={styles.cardIndex}>The full toolkit</span>
            <h2 style={{ fontSize: 26, lineHeight: 1.2, marginBottom: 12 }}>{toolkit.name}</h2>
            <p style={{ maxWidth: 720 }}>{toolkit.text}</p>
            <p style={{ marginTop: 16 }}><a href={toolkit.href} style={{ fontWeight: 600, textDecoration: 'underline' }}>Open the toolkit <span aria-hidden="true">→</span></a></p>
          </article>
          {toolGroups.map(group => <div key={group.id} id={group.id} style={{ marginBottom: 44, scrollMarginTop: 100 }}>
            <h2 style={{ fontSize: 28, lineHeight: 1.15, marginBottom: 18 }}>{group.title}</h2>
            <div className={styles.grid}>{group.tools.map(tool => <article className={styles.card} key={tool.href}>
              <span className={styles.cardIndex}>{tool.time}</span>
              <h3>{tool.name}</h3>
              <p>{tool.text}</p>
              <p style={{ marginTop: 16 }}><Link href={tool.href} style={{ fontWeight: 600, textDecoration: 'underline' }}>Open the tool <span aria-hidden="true">→</span></Link></p>
            </article>)}</div>
          </div>)}
        </div>
      </section>
      <section className={`${styles.section} ${styles.ruled}`} aria-labelledby="problem-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}><h2 id="problem-title">Want it to run by itself? Pick by problem.</h2><p>The free tools show you the leak. These are what we build and run to close it.</p></div>
          <ul className={styles.proofList}>{byProblem.map(item => <li key={item.href + item.problem}>
            <Link href={item.href}><span><strong>{item.problem}</strong><br />{item.answer}</span><span aria-hidden="true">↗</span></Link>
          </li>)}</ul>
        </div>
      </section>
      <section className={styles.section} aria-label="Related pages">
        <div className={`${styles.container} ${styles.related}`}>
          <Link href="/resources">Free downloads: guides and templates <span aria-hidden="true">↗</span></Link>
          <Link href="/playbooks">AI playbooks <span aria-hidden="true">↗</span></Link>
          <Link href="/ai-consulting">AI consulting <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <div className={styles.container}><PageEnquiry pageName="Free business tools" path="/tools" /></div>
      <ContactSection homeHref="/" surface="tool" />
    </main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  </div>;
}
