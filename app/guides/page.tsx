import type { Metadata } from 'next';
import Link from '../InternalLink';
import Navigation from '../custom-solutions/Navigation';
import ContactSection from '../ContactSection';
import { pageMeta, SITE_URL } from '../seo';
import styles from '../blog/page.module.css';
import { guides } from './content';
import { playbooks } from '../playbooks/content';

const aiHubPool = [
  ...guides.filter(guide => guide.byline === 'founder-team').map(guide => ({ href: `/guides/${guide.slug}`, title: guide.h1, text: guide.answer, meta: `${guide.minutes} min read` })),
  ...playbooks.filter(item => item.fromReel === false).map(item => ({ href: `/playbooks/${item.slug}`, title: item.h1 || item.title, text: item.answer, meta: `${item.minutes} min read` })),
  { href: '/resources/complete-claude-ai-guide', title: 'How business owners use ChatGPT, Claude and Gemini', text: 'One setup and a set of prompts for each tool, a which-to-use table, and the free 25-page Claude PDF on the same page.', meta: 'Guide + PDF' },
];
const aiHubOrder = [
  '/playbooks/chatgpt-photo-editing-prompts',
  '/guides/how-to-make-ai-videos-for-business',
  '/resources/complete-claude-ai-guide',
  '/guides/claude-vs-chatgpt-vs-gemini-for-business',
  '/guides/ai-for-excel',
  '/guides/ai-for-chartered-accountants',
  '/guides/notebooklm-for-business',
  '/guides/context-engineering-business-context-file',
  '/playbooks/ai-power-moves',
  '/guides/claude-skills-for-business',
  '/guides/safe-ai-for-teams-dpdp',
  '/guides/ai-for-retail',
  '/guides/ai-for-apparel-businesses',
];
const aiHub = aiHubOrder.map(href => aiHubPool.find(item => item.href === href)).filter((item): item is NonNullable<typeof item> => Boolean(item));

const title = 'Business Guides: Tally, Finance, AI Automation and Training | Bizgenix AI';
const description = 'Plain, answer-first guides for Indian business owners on MIS reporting in Tally, the Chief Value Officer role, WhatsApp automation and putting AI to work.';
export const metadata: Metadata = pageMeta({ title, description, path: '/guides' });

export default function GuidesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', name: 'Bizgenix AI guides', url: `${SITE_URL}/guides`, description, hasPart: guides.map(guide => ({ '@type': 'Article', headline: guide.h1, url: `${SITE_URL}/guides/${guide.slug}` })) },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` }, { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` }] },
    ],
  };
  return <div className={styles.page} id="top">
    <a className={styles.skipLink} href="#main-content">Skip to content</a>
    <Navigation activePath="/blog" theme="light" />
    <main id="main-content">
      <div className={`${styles.container} ${styles.previewLayout}`}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Guides</span></nav>
        <div className={styles.previewArticle}>
          <p className={styles.eyebrow}>BIZGENIX AI GUIDES</p>
          <h1>Straight answers for business owners</h1>
          <p className={styles.byline}>Each guide starts with the answer, then shows the steps. Written by the Bizgenix AI team.</p>
          <p className={styles.byline}><Link href="/tally">Tally, finance and AI library ↗</Link> <Link href="/tools">Free tools for Tally, GST and working capital ↗</Link></p>
        </div>
      </div>
      <section className={`${styles.container} ${styles.section}`} id="ai-for-business" aria-labelledby="ai-for-business-title">
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>AI FOR BUSINESS</p><h2 id="ai-for-business-title">AI for <em>business.</em></h2></div></div>
        <p className={styles.byline} style={{ maxWidth: 720, marginTop: 0 }}>Prompt playbooks and plain-language guides: photos, video and the three assistants, then NotebookLM, the Business Context File, skills, a data traffic light, and retail and apparel. Each one opens with the answer.</p>
        <div className={styles.articleGrid}>{aiHub.map(item => <article className={styles.articleCard} key={item.href}>
          <div className={styles.cardContent}>
            <div className={styles.cardMeta}><span>AI for business</span><span>{item.meta}</span></div>
            <h3 style={{ fontSize: 22, lineHeight: 1.3, margin: '0 0 12px', fontWeight: 500 }}><Link href={item.href}>{item.title}</Link></h3>
            <p>{item.text}</p>
            <Link className={styles.textLink} href={item.href}>Open ↗</Link>
          </div>
        </article>)}</div>
      </section>
      <section className={`${styles.container} ${styles.section}`} aria-label="All guides">
        <div className={styles.articleGrid}>{guides.map(guide => <article className={styles.articleCard} key={guide.slug}>
          <div className={styles.cardContent}>
            <div className={styles.cardMeta}><span>{guide.tags[0]}</span><span>{guide.minutes} min read</span></div>
            <h2 style={{ fontSize: 22, lineHeight: 1.3, margin: '0 0 12px', fontWeight: 500 }}><Link href={`/guides/${guide.slug}`}>{guide.title}</Link></h2>
            <p>{guide.answer}</p>
            <Link className={styles.textLink} href={`/guides/${guide.slug}`}>Read guide ↗</Link>
          </div>
        </article>)}</div>
        <div className={styles.contextLinks} style={{ marginTop: 40 }}><Link href="/tools">Free tools ↗</Link><Link href="/blog">Articles by Dr. CA Umang Ratani ↗</Link><Link href="/products">AI products ↗</Link><Link href="/case-studies">Case studies ↗</Link><Link href="/ai-consulting" style={{ fontSize: 16, lineHeight: 1.4, minHeight: 44, display: 'inline-flex', alignItems: 'center', color: '#1E6138' }}>AI consulting for Indian SMEs</Link><Link href="/ai-automation" style={{ fontSize: 16, lineHeight: 1.4, minHeight: 44, display: 'inline-flex', alignItems: 'center', color: '#1E6138' }}>AI automation agency in India</Link><Link href="/corporate-ai-training" style={{ fontSize: 16, lineHeight: 1.4, minHeight: 44, display: 'inline-flex', alignItems: 'center', color: '#1E6138' }}>Corporate AI training in India</Link><Link href="/ai-consultant-ahmedabad" style={{ fontSize: 16, lineHeight: 1.4, minHeight: 44, display: 'inline-flex', alignItems: 'center', color: '#1E6138' }}>AI consultant in Ahmedabad</Link></div>
      </section>
    </main>
    <ContactSection homeHref="/" footerOnly />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  </div>;
}
