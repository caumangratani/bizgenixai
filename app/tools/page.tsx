import type { Metadata } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import Link from '../InternalLink';
import Navigation from '../custom-solutions/Navigation';
import ContactSection from '../ContactSection';
import PageEnquiry from '../PageEnquiry';
import { pageMeta, SITE_URL } from '../seo';
import { toolGroups } from './catalog';
import styles from './hub.module.css';

const display = Fraunces({ subsets: ['latin'], weight: '600', display: 'swap', variable: '--hub-display' });
const sans = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], display: 'swap', variable: '--hub-sans' });

const path = '/tools';
const title = 'Free AI and Business Tools for Indian Owners';
const description = 'Free AI and business tools for Indian owners: AI readiness check, WhatsApp link generator, monthly MIS builder, finance analysis, GST and TDS calculators.';

export const metadata: Metadata = pageMeta({ title, description, path });

const tools = toolGroups.flatMap(group => group.tools);

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: title, description, url: `${SITE_URL}${path}`, inLanguage: 'en-IN', isAccessibleForFree: true, about: { '@id': `${SITE_URL}/#organization` } },
    { '@type': 'ItemList', itemListElement: tools.map((tool, index) => ({ '@type': 'ListItem', position: index + 1, name: tool.name, url: `${SITE_URL}${tool.href}` })) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Free tools', item: `${SITE_URL}${path}` },
    ] },
  ],
};

export default function ToolsPage() {
  return <div className={`${styles.page} ${display.variable} ${sans.variable}`} id="top">
    <a className={styles.skipLink} href="#main-content">Skip to content</a>
    <Navigation activePath={path} theme="light" />
    <main id="main-content">
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>Free tools</p>
          <h1>Free AI and business tools for Indian owners.</h1>
          <p className={styles.lead}>AI checks, a WhatsApp link generator, a monthly MIS builder, finance analysis, and GST and TDS calculators. Each one runs in your browser. Nothing you type is uploaded.</p>
          <p className={styles.freeLine}>Free, no sign-up.</p>
          <p className={styles.byline}>Built by <a href="https://www.umangratani.com">Dr. CA Umang Ratani</a>, Founder, Bizgenix AI</p>
        </div>
      </header>
      <div className={styles.wrap}>
        {toolGroups.map(group => <section className={styles.group} key={group.id} id={group.id} aria-labelledby={`${group.id}-title`}>
          <h2 id={`${group.id}-title`}>{group.title}</h2>
          <div className={styles.grid}>{group.tools.map(tool => <article className={styles.card} key={tool.href}>
            <span className={styles.tag}>Free</span>
            <h3>{tool.name}</h3>
            <p>{tool.text}</p>
            <p className={styles.links}>
              <Link href={tool.href}>Open {tool.name}</Link>
              {tool.guide && <Link href={tool.guide}>Read the guide</Link>}
            </p>
          </article>)}</div>
        </section>)}
        <nav className={styles.related} aria-label="Related pages">
          <Link href="/guides">Business guides</Link>
          <Link href="/resources">Free downloads</Link>
          <Link href="/playbooks">AI playbooks</Link>
          <a href="https://4pmaiowner.bizgenix.ai/">4 PM AI Owner Toolkit</a>
        </nav>
        <PageEnquiry pageName="Free business tools" path="/tools" />
      </div>
      <ContactSection homeHref="/" surface="tool" />
    </main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  </div>;
}
