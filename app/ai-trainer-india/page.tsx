import type { Metadata } from 'next';
import { pageMeta, SITE_URL } from '../seo';
import ServicePage, { type ServiceContent } from '../services/ServicePage';

// Owned by Claude (see seo-audit-nov-2026/COORDINATION.md). Built 30 Nov 2026 as the national trainer page
// (PLAN.md P01; copy from Grok Bot's draft drafts/ai-trainer-india-2026-11-29.md, cut to FACTS.md v1.3).
// Rules: national brand, no city in the title or H1 (House Rules 26). No "best", "top" or "number 1".
// Only engagements listed in FACTS.md are named. No client quotes until Umang supplies permitted ones.

const title = 'Corporate AI Trainer in India: Dr. CA Umang Ratani | Bizgenix AI';
const description = 'Dr. CA Umang Ratani has trained 2,100+ people on AI physically in the last two years. Hands-on AI training for owners and teams across India.';

export const metadata: Metadata = pageMeta({ title, description, path: '/ai-trainer-india' });

const content: ServiceContent = {
  path: '/ai-trainer-india',
  eyebrow: 'AI Trainer in India',
  serviceType: 'AI training for business owners and company teams',
  h1: 'Corporate AI trainer in India for business owners and company teams.',
  lead: 'Dr. CA Umang Ratani is a corporate AI trainer in India and the founder and CEO of Bizgenix AI, the AI company that builds the systems he teaches. He has trained 2,100+ people on AI physically in the last two years, in company training rooms, at industry associations and through the Scale With AI workshops. Sessions are hands-on, built on the participants’ own work, and run in English, Hindi or Gujarati.',
  note: <a href="https://www.umangratani.com/" style={{ color: '#1E6138', display: 'inline-flex', alignItems: 'center', minHeight: 44 }}>Dr. CA Umang Ratani, AI trainer and speaker</a>,
  primaryCta: 'Plan training for your team',
  contactHref: '/contact?intent=training#contact-form',
  secondaryCta: { label: 'Watch him teach', href: '/videos' },
  photo: { src: '/people/umang-ratani-corporate-ai-training-session.jpg', alt: 'Dr. CA Umang Ratani teaching a company team in a corporate training room', caption: 'A corporate AI training session led by Dr. CA Umang Ratani.', width: 1500, height: 999 },
  whatTitle: 'Why owners and HR teams ask for him.',
  whatIntro: 'What shapes every session.',
  items: [
    { title: 'He builds what he teaches', text: 'His company, Bizgenix AI, builds AI agents, an AI CRM, voice AI and the Growth Intelligence product for Indian businesses. The examples in the room come from systems that are running.' },
    { title: 'He has sat in the owner’s chair', text: 'A chartered accountant with 13+ years advising businesses, he served as Virtual CEO to 350+ companies between 2019 and 2024. Training starts from business problems: follow-ups, collections, reporting and hiring.' },
    { title: 'People leave with something working', text: 'Laptops are open from the first hour. Each participant leaves with prompts for their own role and a plan for the next 30 days.' },
    { title: 'In the language of the room', text: 'Sessions move between English, Hindi and Gujarati as the audience needs.' },
    { title: '2,100+ people trained on AI physically', text: 'In the last two years, through company training and the Scale With AI workshops. Across his career he has trained 20,000+ people.' },
    { title: 'On stage for industry bodies', text: 'An AI session for 700+ apparel professionals at CMAI in Mumbai on 3 June 2026, the AI Summit in Gurugram on 7 September 2026, and a session for 300 business leaders at JITO. The first two were covered in the press. He is also a TEDx speaker.' },
  ],
  extra: {
    title: 'Formats.',
    intro: 'Pick the one that fits who is learning.',
    items: [
      { title: 'Corporate AI training at your office', text: 'A customised full day for leadership and department teams of 20 to 150 people. The fee is ₹1,40,000 plus GST for the group. Travel and stay are charged at actuals.' },
      { title: 'Multi-session programmes', text: 'Online or hybrid sessions for teams spread across cities. Scope and fee are agreed after a short call.' },
      { title: 'Scale With AI one-day workshops', text: 'Open workshops for business owners, held so far in Ahmedabad, Surat, Mumbai and Vadodara.' },
      { title: 'The recorded course', text: 'The same teaching in recorded lessons, at ₹15,000 plus GST with twelve months of access.' },
      { title: 'Sessions for associations and chapters', text: 'Keynotes and workshops for trade bodies and business communities, planned with the organisers.' },
      { title: 'Free lessons before you decide', text: 'The video library has his lessons on prompting, ChatGPT, Claude and Gemini, each with a written summary.' },
    ],
  },
  press: true,
  proofTitle: 'See the teaching before you book.',
  proofIntro: 'Recorded lessons, the corporate training details and his profile.',
  proof: [
    { label: 'Video library: lessons from live sessions', href: '/videos' },
    { label: 'Corporate AI training: agenda, formats and fee', href: '/corporate-ai-training' },
    { label: 'Scale With AI workshops and course', href: '/scale-with-ai' },
    { label: 'About Dr. CA Umang Ratani', href: '/about/umang-ratani' },
    { label: 'Free AI playbooks and prompts', href: '/playbooks' },
  ],
  processTitle: 'How a company training is arranged.',
  steps: [
    { title: 'A scoping call', text: 'Who is attending, what they do, which AI tools the company allows, and what should be different afterwards.' },
    { title: 'An agenda on your own work', text: 'Exercises are prepared from your team’s real tasks, with safe sample data, and sent with the quote.' },
    { title: 'The training day', text: 'Hands-on from the first hour: how to brief an AI assistant, where AI fits in each department, data safety, and when a task needs an automation or an AI agent.' },
    { title: 'Review', text: 'If agreed, a follow-up to see what the team is using and what needs a system instead of a prompt.' },
  ],
  faqTitle: 'Questions people ask about AI training in India',
  faqs: [
    { q: 'Who is Dr. CA Umang Ratani?', a: 'He is an AI trainer and business consultant who works with companies across India, and the founder and CEO of Bizgenix AI. He is a chartered accountant with 13+ years advising businesses, a TEDx speaker, and has trained 2,100+ people on AI physically in the last two years.' },
    { q: 'Does he train teams anywhere in India?', a: 'Yes. He trains company teams at their own offices across India and runs online sessions for teams in several cities. He has spoken on AI in Mumbai and Gurugram, and the Scale With AI workshops have been held in Ahmedabad, Surat, Mumbai and Vadodara.' },
    { q: 'What does corporate AI training cost?', a: 'A customised full day at your office is ₹1,40,000 plus GST for a group of 20 to 150 people. Travel and stay are charged at actuals.' },
    { q: 'Do participants need to know coding?', a: 'No. Sessions are built for owners, managers and staff who are not technical. Teams that want to go further can learn automation and AI agents.' },
    { q: 'Which languages are the sessions in?', a: 'English, Hindi and Gujarati, usually mixed as the room needs.' },
    { q: 'Which AI tools are covered?', a: 'The tools your company allows, usually ChatGPT, Claude and Gemini, with automation and AI agent tools where they fit.' },
    { q: 'Why is he called “Dr.”?', a: 'He was awarded an honorary PhD in 2022, which is why he uses the title Dr.' },
    { q: 'Can I watch him teach before booking?', a: 'Yes. The video library on this site has recorded lessons from live sessions, each with a written summary.' },
  ],
  guides: { links: [
    { label: 'AI training in India: how providers compare', href: '/guides/ai-training-providers-india' },
    { label: 'Corporate AI training: a buyer checklist', href: '/guides/evaluate-corporate-ai-training' },
    { label: 'One-day AI workshop for business owners', href: '/guides/one-day-ai-workshop-for-business-owners' },
    { label: 'Safe AI for teams: a data traffic light', href: '/guides/safe-ai-for-teams-dpdp' },
    { label: 'Free guide: ChatGPT, Claude and Gemini for owners', href: '/resources/complete-claude-ai-guide' },
  ] },
  related: [
    { label: 'Corporate AI training', href: '/corporate-ai-training' },
    { label: 'Scale With AI workshops and course', href: '/scale-with-ai' },
    { label: 'How to plan corporate AI training', href: '/guides/corporate-ai-training-plan' },
    { label: 'AI trainer in Ahmedabad', href: '/ai-trainer-ahmedabad' },
  ],
  extraJsonLd: [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/ai-trainer-india#page`,
      url: `${SITE_URL}/ai-trainer-india`,
      name: title,
      about: { '@id': `${SITE_URL}/#founder` },
      mainEntity: { '@id': `${SITE_URL}/#founder` },
      inLanguage: 'en-IN',
    },
  ],
};

export default function AiTrainerIndiaPage() {
  return <ServicePage content={content} />;
}
