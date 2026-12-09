import type { Metadata } from 'next';
import { pageMeta, SITE_URL } from '../../seo';
import ServicePage, { type ServiceContent } from '../../services/ServicePage';
import Scorecard from './Scorecard';

// Free tool (Claude, release 11, 6 Dec 2026). Eight checks we apply before scoping an AI project. Runs in the browser;
// nothing is sent. No client results are claimed.

const title = 'AI Readiness Score: Is Your Business Ready for AI?';
const description = 'A free 5-minute AI readiness assessment for Indian business owners. Score eight checks from 0 to 2: problem, process, data, owner, team, rules, measurement and budget.';

export const metadata: Metadata = pageMeta({ title, description, path: '/tools/ai-readiness-score' });

const content: ServiceContent = {
  path: '/tools/ai-readiness-score',
  eyebrow: 'Free tool · AI readiness assessment',
  schemaType: 'none',
  serviceType: 'AI readiness assessment',
  contactHref: '/contact?intent=custom#contact-form',
  secondaryCta: { label: 'Try the 5-leak score', href: '/tools/five-leak-score' },
  h1: 'AI readiness score: is your business ready for AI?',
  lead: 'A business is ready for AI when it has one clear problem, a written process, data in one place and a person to own the project. This free AI readiness assessment, with no sign-up, checks those four and four more. Score each of the eight checks from 0 to 2. It takes about 5 minutes.',
  primaryCta: 'Talk to us about your score',
  tool: <Scorecard />,
  whatTitle: 'How to read your score.',
  whatIntro: 'Score what is true today, not what you plan to do.',
  items: [
    { title: '0 to 6: fix the basics', text: 'Do not buy AI software yet. Name one problem, write the process down and get the data into one place.' },
    { title: '7 to 11: run a pilot', text: 'Start with one workflow or a ready product, and close your weakest gap while the pilot runs.' },
    { title: '12 to 16: build', text: 'You have the problem, the data and the people. Scope the first project and agree how it will be tested.' },
    { title: 'Your lowest score matters most', text: 'A high total with a zero on data or ownership still fails. Close the lowest gap first.' },
    { title: 'Readiness is per workflow', text: 'Your accounts may be ready while sales is not. Take the score once for each workflow you are considering.' },
    { title: 'Retake it in 30 days', text: 'Most gaps here close with a decision, not a purchase. Check your score again after a month.' },
  ],
  processTitle: 'What to do after you score.',
  steps: [
    { title: 'Write down the lowest gap', text: 'The result shows which check to close first and what closing it looks like.' },
    { title: 'Give it an owner and a date', text: 'One person, one date. Most of these gaps can be closed in two to four weeks.' },
    { title: 'Then choose the route', text: 'A ready product for a common need, a custom build for a process that is specific to you, or training if the team is the gap.' },
  ],
  faqTitle: 'Questions about AI readiness',
  faqs: [
    { q: 'How do I know if my business is ready for AI?', a: 'You are ready when you can name one costly problem, the process for it is written down, the data is in one place, and one person will own the project. This score checks those four, plus team skills, data rules, measurement and budget.' },
    { q: 'What is an AI readiness assessment?', a: 'It is a short check of whether a business has what an AI project needs before money is spent: a clear problem, a process, usable data, an owner, a trained team, rules for data and approvals, a way to measure and a budget.' },
    { q: 'Is my score saved or sent anywhere?', a: 'No. The score is worked out in your browser. We do not store or send your answers.' },
    { q: 'What is a good score?', a: '12 or more out of 16 means you can scope a build. 7 to 11 means start with a pilot or a ready product. 6 or less means fix the basics first.' },
    { q: 'We scored low. Should we wait?', a: 'Do not wait, but do not buy software yet either. Most low scores come from an unclear problem or scattered data, and both can be fixed in a few weeks without any AI.' },
    { q: 'Who made this tool?', a: 'Bizgenix AI, an AI solutions company in Ahmedabad that has built 110+ AI solutions and automations for 60+ organisations across 20+ industries. The eight checks are the ones the team applies before scoping a project.' },
  ],
  related: [
    { label: 'The 5-leak score (free tool)', href: '/tools/five-leak-score' },
    { label: 'Where is my money stuck? (free calculator)', href: '/tools/where-is-my-money-stuck' },
    { label: 'AI consulting', href: '/ai-consulting' },
    { label: 'AI solutions company in India', href: '/ai-solutions-company-india' },
    { label: 'Corporate AI training', href: '/corporate-ai-training' },
    { label: 'how to choose an AI consultant in India', href: '/guides/how-to-choose-an-ai-consultant-india' },
  ],
  extraJsonLd: [
    {
      '@type': 'WebApplication',
      name: 'AI Readiness Score',
      url: `${SITE_URL}/tools/ai-readiness-score`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any (web browser)',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR' },
      description,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

export default function AiReadinessScorePage() {
  return <ServicePage content={content} />;
}
