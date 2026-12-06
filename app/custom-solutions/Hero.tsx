import Link from 'next/link';
import HeroAnimation from './HeroAnimation';
import styles from './Hero.module.css';

export default function Hero() {
  return <section className={styles.hero} aria-labelledby="custom-title">
    <div className={styles.layout}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}><span aria-hidden="true" />Your business. Your blueprint.</p>
        <h1 id="custom-title"><span>Custom AI Solutions Company in India, </span><span>Built Around </span><em>Your Business.</em></h1>
        <p className={styles.lead}>Bizgenix AI is a custom AI solutions company in India that builds AI agents, CRM, dashboards and workflow automation around your own processes.</p>
        <p className={styles.description}>The team has built 110+ AI solutions for 60+ organisations in 20+ industries, from textile and manufacturing to real estate and distribution. Your business is unique, so your technology should not force you into a generic workflow.</p>
        <Link href="/resources/custom-ai-solutions-brochure" style={{display: 'inline-flex', padding: '0.8rem 1.1rem', border: '1px solid #2e7d4e', borderRadius: '0.5rem', color: '#25663f', fontWeight: 600, marginTop: '1rem'}}>Download the brochure ↓</Link>
        <dl className={styles.metrics} aria-label="Custom solution approach">
          <div><dt>Project Scope</dt><dd>Tailored</dd></div>
          <div><dt>Workflow Design</dt><dd>Business-led</dd></div>
          <div><dt>Success Criteria</dt><dd>Agreed</dd></div>
        </dl>
      </div>
      <div className={styles.visual}>
        <HeroAnimation />
      </div>
    </div>
  </section>;
}
