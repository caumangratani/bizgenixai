import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta, SITE_URL } from '../seo';
import Hero from './Hero';
import WhyCustomSolutions from './WhyCustomSolutions';
import ContactSection from '../ContactSection';
import Navigation from './Navigation';
import CapabilityReveal from './CapabilityReveal';
import ProductDifference from '../products/ProductDifference';
import styles from './page.module.css';

const title = 'Custom AI Solutions Company in India | Bizgenix AI';
const description = 'Bizgenix AI builds custom AI agents, CRM, ERP, dashboards and workflow automation for Indian businesses. 110+ AI solutions built for 60+ organisations.';

export const metadata: Metadata = pageMeta({ title, description, path: '/custom-solutions' });

const capabilities = [
  { title: 'Custom AI Applications', tag: 'INTELLIGENCE', build: 'AI-powered tools, assistants and decision systems', outcome: 'Faster work and smarter decisions', symbol: '✳' },
  { title: 'AI CRM', tag: 'CUSTOMER RELATIONSHIPS', build: 'Lead, follow-up, pipeline and customer management platforms', outcome: 'Better conversion and customer visibility', symbol: '◎' },
  { title: 'AI ERP', tag: 'BUSINESS OPERATIONS', build: 'Connected operations, finance, inventory and workflow systems', outcome: 'Process control and unified data', symbol: '▦' },
  { title: 'Enterprise Web Platforms', tag: 'DIGITAL WORKSPACES', build: 'Secure role-based portals and business applications', outcome: 'Scalable digital operations', symbol: '▤' },
  { title: 'Mobile Applications', tag: 'WORK FROM ANYWHERE', build: 'Customer, employee and field-force apps', outcome: 'Access and execution from anywhere', symbol: '▯' },
  { title: 'Business Intelligence', tag: 'DATA TO DECISIONS', build: 'Dashboards, analytics and automated reporting', outcome: 'Real-time management insights', symbol: '▥' },
  { title: 'System Integrations', tag: 'CONNECTED SYSTEMS', build: 'CRM, ERP, Tally, WhatsApp, APIs and internal tools', outcome: 'Connected workflows and reduced duplication', symbol: '⇄' },
  { title: 'Automation Solutions', tag: 'EVERYDAY EFFICIENCY', build: 'Workflow, approval, reminder and data-processing automation', outcome: 'Lower manual effort and faster execution', symbol: '↗' },
];

const faqs = [
  { q: 'How much does a custom AI solution cost?', a: 'Every custom build is quoted after a scoping call, because cost depends on the workflows, the systems we connect to and the number of users. The proposal separates the build from recurring usage costs such as AI model or WhatsApp charges, and from maintenance.' },
  { q: 'How long does it take to see something working?', a: 'A working prototype is usually ready in 7 to 10 working days once the workflow, data and access are agreed. The full rollout is planned in the written scope.' },
  { q: 'Do you work with businesses outside Ahmedabad?', a: 'Yes. Our office is in Ahmedabad and we work with businesses across India, and with overseas clients remotely.' },
  { q: 'What kinds of businesses do you build for?', a: 'Bizgenix AI has built 110+ AI solutions for 60+ organisations across 20+ industries, including textile, manufacturing, real estate and construction, distribution and professional services.' },
  { q: 'Should we buy a ready-made product or build custom?', a: 'Start with a product when your process matches it. Build custom when your process is your edge, or when several systems must work together. Bizgenix AI offers both, so we can tell you which fits.' },
  { q: 'What should we bring to the first call?', a: 'The one process that costs you the most time or money today, who does it, the software it touches, and anonymised examples of the inputs and expected outputs.' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/custom-solutions#service`,
      name: 'Custom AI solutions',
      serviceType: 'Custom AI development',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: { '@type': 'Country', name: 'India' },
      url: `${SITE_URL}/custom-solutions`,
      description: description,
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/custom-solutions#faq`,
      mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
};

export default function CustomSolutionsPage() {
  return <div className={styles.page} id="top">
    <a className={styles.skipLink} href="#main-content">Skip to content</a>
    <Navigation theme="light" />
    <main id="main-content">
      <Hero />
      <div className={styles.overview}><div className={styles.container}><div className={styles.heroBottom}><span>FROM COMPLEXITY<br /><b>TO POSSIBILITY.</b></span><p>From AI-powered CRM and ERP platforms to intelligent agents, analytics systems, workflow automation and integrated web applications, we turn complex business challenges into practical, scalable solutions.</p><a href="#capabilities" aria-label="Explore our custom solution capabilities">↓</a></div></div></div>

      <WhyCustomSolutions />

      <section className={styles.capabilities} id="capabilities" aria-labelledby="capabilities-title">
        <div className={styles.container}>
          <div className={styles.capabilitiesHeader}><div><p className={styles.eyebrow}>02 / OUR CUSTOM SOLUTION CAPABILITIES</p><h2 id="capabilities-title">What your business needs.<br /><em>What we build.</em></h2></div><p>From a single workflow to an integrated enterprise platform, built around the outcomes that matter to you.</p></div>
          <CapabilityReveal className={styles.capabilityGrid}>{capabilities.map((capability, index) => <article className={styles.capability} key={capability.title}><div className={styles.capabilityTop}><span className={styles.capabilityIcon} aria-hidden="true">{capability.symbol}</span><span>{capability.tag}</span><small>0{index + 1}</small></div><h3>{capability.title}</h3><p className={styles.build}>{capability.build}</p><div className={styles.outcome}><div><small>THE BUSINESS OUTCOME</small><p>{capability.outcome}</p></div></div></article>)}</CapabilityReveal>
          <div className={styles.capabilityCta}><p>Have a requirement that doesn’t fit a category?<br /><b>That’s exactly where custom starts.</b></p><a className={styles.primary} href="/contact?intent=custom#contact-form">Discuss Your Requirement <span aria-hidden="true">↗</span></a></div>
        </div>
      </section>
      <section className={styles.capabilities} aria-labelledby="scope-title">
        <div className={styles.container}>
          <div className={styles.capabilitiesHeader}><div><p className={styles.eyebrow}>PLAN YOUR FIRST WORKFLOW</p><h2 id="scope-title">Is a custom AI solution<br /><em>right for your business?</em></h2></div><p>Bizgenix AI builds around a defined business process. Start with the task, the people responsible and the data available; choose the technology after agreeing what success means.</p></div>
          <div className={styles.capabilityGrid}>
            <article className={styles.capability}><h3>When custom makes sense</h3><p className={styles.build}>Consider a custom build when your workflow, approval rules or integrations cannot be supported adequately by an existing product. Compare configuration and integration options before commissioning new software.</p><Link href="/blog/custom-ai-vs-ready-made-software">Compare buying and building →</Link></article>
            <article className={styles.capability}><h3>What to bring to a discovery call</h3><p className={styles.build}>Bring one workflow, the tools involved, user roles, a target timeline and anonymised examples of inputs and expected outputs. Agree access and handling requirements before sharing confidential data.</p><Link href="/ai-consulting">Explore an AI assessment →</Link></article>
            <article className={styles.capability}><h3>What determines cost and timing?</h3><p className={styles.build}>Data preparation, integrations, user permissions, testing, deployment and ongoing support affect scope. Request a proposal that separates implementation from recurring usage and maintenance costs.</p><Link href="/contact?intent=custom#contact-form">Discuss your requirements →</Link></article>
            <article className={styles.capability}><h3>How should a pilot be evaluated?</h3><p className={styles.build}>Agree a baseline, representative test cases and an owner who accepts the result. Check errors and exceptions as well as time saved. Keep consequential actions under human review until the agreed controls are demonstrated.</p><Link href="/case-studies">Review published client work →</Link></article>
          </div>
        </div>
      </section>
      <section className={styles.capabilities} id="faq" aria-labelledby="custom-faq-title">
        <div className={styles.container}>
          <div className={styles.capabilitiesHeader}><div><p className={styles.eyebrow}>QUESTIONS OWNERS ASK</p><h2 id="custom-faq-title">Custom AI solutions:<br /><em>common questions.</em></h2></div></div>
          <div className={styles.capabilityGrid}>
            {faqs.map(({ q, a }) => <article className={styles.capability} key={q}><h3>{q}</h3><p className={styles.build}>{a}</p></article>)}
          </div>
        </div>
      </section>
      <section className={styles.capabilities} aria-labelledby="guides-title">
        <div className={styles.container}>
          <h2 id="guides-title">Read before you decide</h2>
          <ul style={{ listStyle: 'none', margin: '18px 0 0', padding: 0, display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            {[
              ['How to choose an AI consultant in India', '/guides/how-to-choose-an-ai-consultant-india'],
              ['Hiring an AI development company in India', '/guides/hire-ai-development-company-india'],
              ['What drives the cost of an AI automation or agent', '/guides/cost-to-build-ai-automation-or-agent'],
              ['How to evaluate an AI automation pilot', '/guides/evaluate-ai-automation-pilot'],
              ['Tally, finance and AI guides (custom MIS and dashboards)', '/tally'],
            ].map(([label, href]) => <li key={href}><Link href={href} style={{ display: 'flex', alignItems: 'center', minHeight: 44, padding: '10px 16px', border: '1px solid #1E6138', borderRadius: 12, color: '#1E6138', fontWeight: 600, fontSize: 16, lineHeight: 1.4 }}>{label}</Link></li>)}
          </ul>
        </div>
      </section>
      <ProductDifference />
      <ContactSection homeHref="/" />
    </main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  </div>;
}
