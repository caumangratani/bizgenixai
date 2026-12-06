import type { Metadata } from 'next';
import { pageMeta, SITE_URL } from '../../seo';
import ServicePage, { type ServiceContent } from '../../services/ServicePage';
import Scorecard from './Scorecard';

// Free tool (owned by Claude). The five leaks, the 0-2 scale, the three result bands and the prompt are from
// Dr. CA Umang Ratani's newsletter "The 4 PM AI Owner", edition 1, 29 Nov 2026. Runs in the browser; nothing is sent.

const title = 'The 5-Leak Score: Where Is Your Business Leaking Time and Money?';
const description = 'A free 10-minute scorecard for business owners. Score five leaks from 0 to 2: after-hours enquiries, follow-ups, cash collection, visibility of numbers and owner approvals. See which one to fix first.';

export const metadata: Metadata = pageMeta({ title, description, path: '/tools/five-leak-score' });

const content: ServiceContent = {
  path: '/tools/five-leak-score',
  eyebrow: 'Free tool · The 4 PM AI Owner',
  schemaType: 'none',
  serviceType: 'Business leak scorecard',
  contactHref: '/contact?intent=custom#contact-form',
  secondaryCta: { label: 'Read the newsletter', href: 'https://www.linkedin.com/newsletters/the-4-pm-ai-owner-7532683253367894016/' },
  h1: 'The 5-leak score: find where your business leaks time and money.',
  lead: 'Most owner-run businesses do not have an AI problem. They leak in five places: enquiries after hours, follow-ups, cash collection, visibility of numbers and approvals that wait for the owner. Score each leak from 0 to 2 below. It takes about 10 minutes, and your total out of 10 tells you which one to fix first.',
  primaryCta: 'Talk to us about your lowest score',
  tool: <Scorecard />,
  whatTitle: 'How to read your score.',
  whatIntro: 'Score honestly. A 1 that depends on you is not a 2.',
  items: [
    { title: '0 to 4', text: 'You are the operating system. The business moves only when you do. Start with the cash leak, because it pays for everything else.' },
    { title: '5 to 7', text: 'The basics exist. Fix the leak with the lowest score first, and do not start a second one until the first runs without you.' },
    { title: '8 to 10', text: 'You are ahead of most businesses. Now use AI to grow, not just to plug holes.' },
    { title: 'Fix the process before the tool', text: 'For each leak, write down what good looks like first. AI makes a clear process faster. It does not repair an unclear one.' },
    { title: 'Keep a person in the loop', text: 'Anything that quotes a price, reaches a customer, a bank or your accounts gets a human approval.' },
    { title: 'One leak at a time', text: 'Owners who try to fix all five together finish none. Pick one, measure it for a month, then move on.' },
  ],
  processTitle: 'Want a second opinion? Ask an AI assistant.',
  steps: [
    { title: 'Copy this prompt', text: 'I run a [type of business] in [city] with [number] employees. We use [Tally / Excel / WhatsApp / CRM]. Here is how we handle enquiries, quotations, payment collection, monthly reporting and approvals: [describe each in 2 to 3 lines].' },
    { title: 'Ask for the score', text: 'Score my business from 0 to 2 on each of these five leaks: after-hours enquiries, follow-ups, cash collection, visibility of key numbers, and owner approvals.' },
    { title: 'Ask for the plan', text: 'For the lowest-scoring leak, give me a 30-day plan to fix the process first, then show where AI can help. Keep it practical for a non-technical owner.' },
    { title: 'Check the numbers yourself', text: 'An assistant works from what you tell it. Run the test under each leak on your own records before you act on its plan.' },
  ],
  faqTitle: 'Questions about the 5-leak score',
  faqs: [
    { q: 'What is the 5-leak score?', a: 'It is a 10-minute self-check for business owners. You score five common leaks from 0 to 2: after-hours enquiries, follow-ups, cash collection, visibility of key numbers and owner approvals. The total out of 10 shows how much the business depends on you and which leak to fix first.' },
    { q: 'Where does it come from?', a: 'From The 4 PM AI Owner, a weekly newsletter by Dr. CA Umang Ratani, founder of Bizgenix AI, for Indian business owners. He has worked inside 350+ owner-run companies as a Virtual CEO.' },
    { q: 'Is my score saved or sent anywhere?', a: 'No. The scorecard runs in your browser. Nothing you choose leaves your device.' },
    { q: 'Which leak should I fix first?', a: 'If your total is 4 or less, start with the cash leak. Otherwise start with your lowest score. Fix one leak at a time.' },
    { q: 'Do I need AI to fix a leak?', a: 'Not at first. Write down the process and the rule, and make one person the owner of it. AI then takes over the repeat work, such as first replies, reminders and checks against the rule.' },
  ],
  related: [
    { label: 'AI readiness score (free tool)', href: '/tools/ai-readiness-score' },
    { label: 'Where is my money stuck? (free calculator)', href: '/tools/where-is-my-money-stuck' },
    { label: 'AI automation', href: '/ai-automation' },
    { label: 'Growth Intelligence for Tally', href: '/products/growth-intelligence' },
    { label: 'Case study: Bhaskar Silk Mills', href: '/case-studies/bhaskar-silk-mills' },
    { label: 'About Dr. CA Umang Ratani', href: '/about/umang-ratani' },
  ],
  extraJsonLd: [
    {
      '@type': 'WebApplication',
      name: 'The 5-Leak Score',
      url: `${SITE_URL}/tools/five-leak-score`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any (web browser)',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR' },
      description,
      author: { '@id': `${SITE_URL}/#founder` },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

export default function FiveLeakScorePage() {
  return <ServicePage content={content} />;
}
