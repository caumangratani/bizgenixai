import type { Metadata } from 'next';
import { pageMeta } from '../seo';
import Image from 'next/image';
import Link from 'next/link';
import Navigation from '../custom-solutions/Navigation';
import ContactSection from '../ContactSection';
import ScaleWithAI from '../ScaleWithAI';
import CourseProgramSection from './CourseProgramSection';
import LearningMap from './LearningMap';
import LearningPageAnimator from './LearningPageAnimator';
import { communityUrl, corporateUrl, corporateTopics, courseFaqs, enquire } from './content';
import styles from './page.module.css';

const title = 'Corporate AI Training & AI Workshops in India | Bizgenix AI';
const description = 'Corporate AI training and Scale With AI workshops: 2,100+ people trained on AI in person in two years, in English, Hindi or Gujarati, on site or online.';
export const metadata: Metadata = pageMeta({ title, description, path: '/courses' });

const corporateTrainingGallery = [
  { file: 'sj-sangath-gift-city.jpeg', title: 'Corporate AI Enablement', location: 'GIFT City', format: 'Team workshop' },
  { file: 'cmai.png', title: 'AI Leadership Session', location: 'CMAI', format: 'Industry workshop' },
  { file: 'amog-group.png', title: 'AI Business Summit', location: 'Gurugram', format: 'Leadership forum' },
  { file: 'lialac-insight-group.png', title: 'Applied AI at Work', location: 'Lilac Insights', format: 'Team training' },
];

export default function CoursesPage() {
  return <div className={styles.page} id="top">
    <a className={styles.skipLink} href="#courses-main">Skip to content</a>
    <Navigation activePath="/courses" theme="light" />
    <main id="courses-main">
      <LearningPageAnimator />
      <section className={styles.hero} aria-labelledby="courses-title"><div className={`${styles.container} ${styles.heroLayout}`} data-learning-reveal>
        <div className={styles.heroCopy}><h1 id="courses-title">Learn AI that solves <em>real business problems.</em></h1><p className={styles.heroLead}><Link href="/proof/training">2,100+ people trained in person in the last two years.</Link></p><p className={styles.description}>Build practical AI, automation and business transformation skills through hands-on courses designed for business owners, professionals, students and corporate teams.</p></div>
        <LearningMap />
      </div></section>
      <section className={styles.proof} aria-label="Training options"><dl className={styles.container} data-learning-reveal><div><dt>For businesses</dt><dd>Team workshops</dd></div><div><dt>For professionals</dt><dd>Applied learning</dd></div><div><dt>Delivery options</dt><dd>Online or on-site</dd></div><div><dt>Start with</dt><dd>Your workflow</dd></div></dl></section>
      <ScaleWithAI overviewHref="/scale-with-ai" />
      <section className={`${styles.section} ${styles.container}`} id="corporate-training" aria-labelledby="corporate-title"><h2 className={styles.majorSectionTitle} id="corporate-title" data-learning-reveal>Corporate Training</h2><div className={styles.corporatePanel} data-learning-reveal><div className={styles.splitHeading}><p className={styles.eyebrow}>CORPORATE AI TRAINING</p><h3>Which decisions should<br /><em>stay with your team?</em></h3>
          <p>Bring one task your team handles every week. A sales team could practise answering a late delivery complaint, checking the dispatch record and deciding who can approve a refund.</p>
          <p>Try the <Link href="/blog/will-ai-replace-my-team">customer email exercise</Link> before you book. For a workshop with Bizgenix AI, tell us the roles attending, the tools they can use and who checks the final answer.</p>
          <p>Meet <Link href="/about/umang-ratani">Dr. CA Umang Ratani, founder of Bizgenix AI</Link>.</p>
          <div className={styles.formatTags}><span>Online</span><span>At your office</span><span>Hybrid</span></div><a className={styles.primary} href={corporateUrl}>Discuss your team’s training <span aria-hidden="true">→</span></a><p><Link className={styles.textLink} href="/corporate-ai-training">Explore corporate AI training programmes →</Link></p></div><div className={styles.corporateTopics}><p>BUILT AROUND YOUR BUSINESS</p><ul className={styles.checkList}>{corporateTopics.map(point => <li key={point}><span aria-hidden="true">✓</span>{point}</li>)}</ul></div></div></section>
      <section className={styles.corporateGallerySection} aria-labelledby="training-gallery-title"><div className={`${styles.galleryIntro} ${styles.container}`} data-learning-reveal><div><p className={styles.eyebrow}>TRAINING IN ACTION</p><h2 id="training-gallery-title">Real teams. Real rooms.<br /><em>Practical AI learning.</em></h2></div><p>From focused team sessions to large professional forums, our programs turn AI awareness into confident, practical application.</p></div><div className={styles.galleryViewport}><div className={styles.corporateGallery}>{[false, true].map(clone => <div className={styles.galleryGroup} aria-hidden={clone || undefined} key={clone ? 'duplicate' : 'original'}>{corporateTrainingGallery.map(item => <figure className={styles.trainingCard} key={`${clone ? 'duplicate-' : ''}${item.file}`}><Image src={`/corporate-training/${item.file}`} alt={clone ? '' : `${item.title} corporate AI training session in ${item.location}`} width={900} height={1200} sizes="(max-width: 600px) 75vw, (max-width: 900px) 42vw, 22vw" /><figcaption><span>{item.format}</span><div><strong>{item.title}</strong><small>{item.location}</small></div></figcaption></figure>)}</div>)}</div></div></section>
      <section className={`${styles.section} ${styles.container}`} aria-labelledby="training-evaluation"><h2 id="training-evaluation">Choose training around a real workflow.</h2><p>Share the roles attending, their current tools and one task they need to improve. Agree the exercises, data-handling rules and a practical assessment before booking. Founder Umang Ratani and the Bizgenix AI team connect business priorities with training and implementation planning.</p><ul><li>Before: record how the task is currently completed and choose an anonymised example.</li><li>During: practise the workflow, check AI outputs and identify where human review is required.</li><li>After: review a completed work sample and agree who owns adoption.</li></ul><p><Link href="/guides/evaluate-corporate-ai-training">Read the corporate AI training buyer checklist →</Link></p></section>
      <CourseProgramSection />
      <section className={`${styles.section} ${styles.container}`} aria-labelledby="free-learning-resources"><h2 id="free-learning-resources">Keep learning with practical AI guides.</h2><p>Explore the AI dictionary, prompt library and business-user guides, or learn about the Scale With AI programme.</p><div className={styles.actions}><Link className={styles.textLink} href="/resources">Browse free AI guides →</Link><Link className={styles.textLink} href="/scale-with-ai">Explore Scale With AI →</Link></div></section>
      <section className={`${styles.section} ${styles.container}`} aria-labelledby="guides-title"><h2 id="guides-title">Read before you decide</h2><ul style={{ listStyle: 'none', margin: '18px 0 0', padding: 0, display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>{[['AI training in India: how providers compare', '/guides/ai-training-providers-india'], ['Safe AI for teams: a data traffic light', '/guides/safe-ai-for-teams-dpdp']].map(([label, href]) => <li key={href}><Link href={href} style={{ display: 'flex', alignItems: 'center', minHeight: 44, padding: '10px 16px', border: '1px solid #1E6138', borderRadius: 12, color: '#1E6138', fontWeight: 600, fontSize: 16, lineHeight: 1.4 }}>{label}</Link></li>)}</ul></section>
      <section className={styles.softSection} id="course-faqs" aria-labelledby="faq-title"><div className={`${styles.section} ${styles.container} ${styles.faqLayout}`} data-learning-reveal><div className={styles.splitHeading}><p className={styles.eyebrow}>A FEW THINGS YOU MAY BE WONDERING</p><h2 id="faq-title">Good questions.<br /><em>Clear answers.</em></h2><p>Need help choosing a course or planning training for your team?</p><a className={styles.primary} href={enquire}>Talk to our team <span aria-hidden="true">→</span></a></div><div className={styles.faqList}>{courseFaqs.map(([question, answer], index) => <details key={question} name="course-questions" open={index === 0}><summary><span className={styles.faqNumber}>0{index + 1}</span>{question}<span className={styles.faqToggle} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></div></section>
      <section className={styles.finalCta} id="contact" aria-labelledby="course-contact-title"><div className={styles.container} data-learning-reveal><p className={styles.eyebrow}>YOUR NEXT CHAPTER STARTS HERE</p><h2 id="course-contact-title">Start your<br /><em>practical AI journey.</em></h2><p>Whether you want to automate your business, improve professional productivity, prepare for the future or train your team, Bizgenix AI has a practical learning path for you.</p><div className={styles.actions}><a className={styles.secondary} href={communityUrl}>Join the AI Community <span aria-hidden="true">→</span></a><a className={styles.textLink} href={corporateUrl}>Book Corporate Training <span aria-hidden="true">→</span></a></div></div></section>
    </main><ContactSection homeHref="/" footerOnly />
  </div>;
}
