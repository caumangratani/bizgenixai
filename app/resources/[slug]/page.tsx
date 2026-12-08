import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from '../../InternalLink';
import Navigation from '../../custom-solutions/Navigation';
import ContactSection from '../../ContactSection';
import PageEnquiry from '../../PageEnquiry';
import { pageMeta, SITE_URL, withBrand } from '../../seo';
import styles from '../resources.module.css';
import DownloadForm from '../DownloadForm';
import HtmlWithCopy from '../../HtmlWithCopy';
import GuideByline, { PrintCover } from '../../GuideByline';
import GatedDownload from '../../GatedDownload';
import ClusterFrame from '../../guides/ClusterFrame';
import WaveVisuals from '../../guides/WaveVisuals';
import { formatPublishDate } from '../../blog/newsletter';
import { resources, resourceBySlug } from '../content';

export function generateStaticParams() {
  return resources.map(r => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const r = resourceBySlug((await params).slug);
  if (!r) return {};
  return pageMeta({ title: withBrand(r.title), description: r.description, path: `/resources/${r.slug}` });
}

export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const r = resourceBySlug((await params).slug);
  if (!r) notFound();
  const url = `${SITE_URL}/resources/${r.slug}`;
  const excel = r.format === 'Excel';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'DigitalDocument', name: r.h1, description: r.description, url, ...(excel ? { encodingFormat: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' } : { encodingFormat: 'application/pdf', numberOfPages: r.pages }), inLanguage: 'en-IN',
        isAccessibleForFree: true, author: { '@id': `${SITE_URL}/#organization` }, publisher: { '@id': `${SITE_URL}/#organization` } },
      ...(r.article ? [{
        '@type': 'Article',
        headline: r.h1,
        description: r.description,
        datePublished: `${r.checked || '2026-12-08'}T09:00:00+05:30`,
        dateModified: `${r.checked || '2026-12-08'}T09:00:00+05:30`,
        author: { '@id': `${SITE_URL}/#founder` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntityOfPage: url,
        inLanguage: 'en-IN',
      }] : []),
      ...(r.faqs ? [{ '@type': 'FAQPage', mainEntity: r.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : []),
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Resources', item: `${SITE_URL}/resources` },
        { '@type': 'ListItem', position: 3, name: r.h1, item: url },
      ] },
    ],
  };
  return <div className={styles.page} id="top">
    <a className={styles.skipLink} href="#main-content">Skip to content</a>
    <Navigation activePath="/resources" theme="light" />
    <main id="main-content">
      <header className={styles.hero}><div className={styles.container}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/resources">Resources</Link><span aria-hidden="true">/</span><span aria-current="page">{r.kind}</span></nav>
        {r.article ? <ClusterFrame><div data-cluster="true">
          <PrintCover title={r.h1} />
          <p className={styles.eyebrow}>{r.kind} · {r.pages} pages · PDF</p>
          <h1>{r.h1}</h1>
          <GuideByline />
          {r.checked && <p className={styles.byline}>Checked <time dateTime={r.checked}>{formatPublishDate(r.checked)}</time></p>}
          <p className={styles.lead}>{r.summary}</p>
          <WaveVisuals slug={r.slug} part="flow" />
        </div></ClusterFrame> : <>
          <p className={styles.eyebrow}>{r.kind} · {r.pages} {excel ? 'sheets' : 'pages'} · {excel ? 'Excel' : 'PDF'}, {r.sizeMb < 1 ? 'under 1' : `about ${Math.round(r.sizeMb)}`} MB</p>
          <h1>{r.h1}</h1>
          {r.checked && <p className={styles.byline}>By Dr. CA Umang Ratani and the Bizgenix AI team · Checked <time dateTime={r.checked}>{formatPublishDate(r.checked)}</time></p>}
          <p className={styles.lead}>{r.summary}</p>
        </>}
      </div></header>
      <section className={styles.section} data-cluster={r.article ? 'true' : undefined}><div className={`${styles.container} ${styles.detail}`}>
        <div>
          {r.body && <HtmlWithCopy className={styles.guideBody} html={r.body} />}
          <h2>What is inside</h2>
          <ul>{r.inside.map(item => <li key={item}>{item}</li>)}</ul>
          {r.toc && <><h2>{excel ? 'The sheets' : 'Contents'}</h2><ol>{r.toc.map(item => <li key={item}>{item}</li>)}</ol></>}
          {r.sample && <><h2>A few entries from inside</h2><ul>{r.sample.map(s => <li key={s.title}><strong>{s.title}.</strong> {s.text}</li>)}</ul></>}
          <h2>Who it is for</h2>
          <p>{r.forWho}</p>
          {r.faqs && <><h2>Questions</h2>{r.faqs.map(([q, a]) => <div key={q}><h3 className={styles.faqQ}>{q}</h3><p>{a}</p></div>)}</>}
          <h2>Related</h2>
          <div className={styles.related}>{r.related.map(l => <Link key={l.href} href={l.href}>{l.label} ↗</Link>)}<Link href="/resources">All free resources ↗</Link></div>
        </div>
        {r.article && r.pdf ? <GatedDownload slug={r.slug} title={r.h1} file={r.pdf} /> : null}
        {r.article ? <DownloadForm title={r.h1} file={r.file} labels={{ heading: 'Get the 25-page Claude PDF', intro: 'The longer Claude handbook, separate from the page PDF above.', button: 'Download the handbook', done: 'Download the handbook' }} /> : <DownloadForm title={r.h1} file={r.file} labels={excel ? { heading: 'Get the free Excel template', button: 'Download free template', done: 'Download the Excel file' } : undefined} />}
      </div></section>
      <div className={styles.container}><PageEnquiry pageName={r.h1} path={`/resources/${r.slug}`} /></div>
      <ContactSection homeHref="/" />
    </main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  </div>;
}
