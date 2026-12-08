import type { Metadata } from 'next';
import { pageMeta } from '../seo';
import Navigation from '../custom-solutions/Navigation';
import ContactSection from '../ContactSection';
import { functions } from './content';
import ProductShowcase from './ProductShowcase';
import ProductHero from './ProductHero';
import ProductFAQ from './ProductFAQ';
import ProductJourney from './ProductJourney';
import styles from './page.module.css';

const title = 'Bizgenix AI Products: CRM, Voice, WhatsApp, Tally Analytics';
const description = 'Five AI products from Bizgenix AI: Growth Intelligence for Tally, AI CRM, ScaleOS, Voice AI in English, Hindi and Gujarati, and BizChat on WhatsApp.';
export const metadata: Metadata = pageMeta({ title, description, path: '/products' });

export default function ProductsPage() {
  return <div className={styles.page} id="top">
    <a href="#main-content" className={styles.skipLink}>Skip to content</a>
    <Navigation activePath="/products" theme="light" />
    <main id="main-content">
      <ProductHero />
      <section className={`${styles.functionSection} ${styles.container}`} aria-labelledby="which-product-title">
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>WHICH PRODUCT FOR WHICH PROBLEM</p><h2 id="which-product-title">Five products, one line each.</h2></div></div>
        <div className={styles.tableWrapper}><table className={styles.functionTable}><caption className={styles.srOnly}>Which Bizgenix AI product fits which problem</caption><thead><tr><th scope="col">Product</th><th scope="col">The problem it takes on</th></tr></thead><tbody>
          <tr><th scope="row"><a href="/products/growth-intelligence">Growth Intelligence</a></th><td>Shows cash, receivables, payables and stock from Tally, with the next action for the owner.</td></tr>
          <tr><th scope="row"><a href="/products/ai-crm">AI CRM</a></th><td>Captures leads and keeps the pipeline and follow-ups in one place for the sales team.</td></tr>
          <tr><th scope="row"><a href="/products/scaleos">ScaleOS</a></th><td>Puts tasks, teams and the steps of a job into one operating system.</td></tr>
          <tr><th scope="row"><a href="/products/voice-ai">Voice AI</a></th><td>Handles inbound and outbound calls in English, Hindi and Gujarati.</td></tr>
          <tr><th scope="row"><a href="/products/bizchat">BizChat</a></th><td>Runs WhatsApp replies, follow-ups and reminders on the official WhatsApp Cloud API.</td></tr>
        </tbody></table></div>
      </section>
      <section className={`${styles.suite} ${styles.container}`} id="product-suite" aria-label="Bizgenix AI product details">
        <ProductShowcase />
      </section>
      <section className={`${styles.functionSection} ${styles.container}`} aria-labelledby="function-title">
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>02 / FIND YOUR STARTING POINT</p><h2 id="function-title">Start with the problem.<br /><em>Find your product.</em></h2></div><p>Choose a focused business function, then connect more workflows as your needs grow.</p></div>
        <div className={styles.tableWrapper}><table className={styles.functionTable}><caption className={styles.srOnly}>Recommended products by business function</caption><thead><tr><th scope="col">Business function</th><th scope="col">Recommended product</th><th scope="col">The outcome</th></tr></thead><tbody>{functions.map(([name, product, outcome, id]) => <tr key={name}><th scope="row">{name}</th><td><a href={id === 'custom-solutions' ? '/custom-solutions' : `#${id}`}>{product} <span aria-hidden="true">↗</span></a></td><td>{outcome}</td></tr>)}</tbody></table></div>
      </section>
      <ProductJourney />
      <ProductFAQ />
      <section className={styles.finalCta} id="contact" aria-labelledby="contact-title"><div className={styles.container}><p className={styles.eyebrow}>YOUR NEXT CHAPTER STARTS HERE</p><h2 id="contact-title">Choose the right AI product<br /><em>for your business.</em></h2><p>Tell us where your business is losing time, leads, visibility or revenue. Our team will help you identify the most suitable Bizgenix AI product and implementation path.</p><div className={styles.actions}><a className={styles.exploreLink} href="/contact?intent=product#contact-form">Send Your Requirement</a></div></div></section>
      <ContactSection homeHref="/" footerOnly />
    </main>
  </div>;
}
