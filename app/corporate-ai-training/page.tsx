import type { Metadata } from 'next';
import { pageMeta, SITE_URL } from '../seo';
import ServicePage, { type ServiceContent } from '../services/ServicePage';

// Owned by Claude (see seo-audit-nov-2026/COORDINATION.md). Facts only from: bizgenix.ai/courses (corporate topics,
// formats, sessions gallery), course.bizgenix.ai and event.bizgenix.ai (22 Nov 2026), and the canonical numbers sheet
// and Team-Brochure-Kit 03-Facts-Numbers-and-Rules (20 Nov 2026) and FACTS.md v1.6 (2 Dec 2026): 2,100+ people trained on AI physically, 20,000+ professionals
// across his career, CMAI 700+ (June 2026, matches the press), JITO 300, Kalamandir 150; full day ₹1,40,000 + GST (ruled). Half-day and
// workshop-plus-review fees are NOT ruled: do not publish them.
// No training prices are published. No client results are claimed.

const title = 'Corporate AI Training in India for Company Teams | Bizgenix AI';
const description = 'Hands-on corporate AI training for mid-size Indian companies, led by Dr. CA Umang Ratani: 2,100+ people trained in two years. Full day ₹1,40,000 + GST.';

export const metadata: Metadata = pageMeta({ title, description, path: '/corporate-ai-training' });

const content: ServiceContent = {
  path: '/corporate-ai-training',
  eyebrow: 'Corporate AI training',
  serviceType: 'Corporate AI training and AI workshops for teams',
  contactHref: '/contact?intent=training#contact-form',
  secondaryCta: { label: 'See the Scale With AI events', href: '/scale-with-ai' },
  h1: 'Corporate AI training for Indian companies, on your team’s own work.',
  lead: 'Corporate AI training by Bizgenix AI is role-based, hands-on training for company teams, taught in English, Hindi or Gujarati, on site, online or hybrid. Umang Ratani has trained 2,100+ people on AI in person in the last two years, including 700+ apparel professionals at a CMAI masterclass in Mumbai on 3 June 2026. A full-day workshop is ₹1,40,000 + GST.',
  note: <a href="https://www.umangratani.com/ai-services.html" style={{ color: '#1E6138', display: 'inline-flex', alignItems: 'center', minHeight: 44 }}>Dr. CA Umang Ratani: corporate AI training and talks</a>,
  primaryCta: 'Plan training for your team',
  photo: {
    src: '/training/corporate-room-orange-wall.jpg',
    alt: 'Dr. CA Umang Ratani leading a corporate AI training session in a company training room',
    caption: 'A corporate AI training session led by Dr. CA Umang Ratani.',
    width: 1600,
    height: 1066,
  },
  whatTitle: 'What a Bizgenix AI training programme covers.',
  whatIntro: 'Each programme is put together for one organisation, from the parts below.',
  items: [
    { title: 'AI awareness for leadership', text: 'What AI can and cannot do in your business today, where it pays back first, and the decisions leaders need to make on tools, data and policy.' },
    { title: 'Role-based workshops', text: 'Separate hands-on sessions for sales, marketing, HR, finance, operations and support, each using that team’s own tasks and documents.' },
    { title: 'Prompt libraries by department', text: 'Tested prompts and reusable instructions your people keep using after the session, organised by department and task.' },
    { title: 'Automation opportunities', text: 'Each team leaves with a short list of repetitive work that can be automated, ranked by time saved and effort to build.' },
    { title: 'Responsible AI, privacy and governance', text: 'What staff may put into which AI tool, how to handle client and employee data, and when a person must approve the output.' },
    { title: 'A 30-day plan for every participant', text: 'Each person leaves with ready-to-use prompts for their own role and a 30-day plan with three quick wins; each department head commits to theirs.' },
  ],
  // Named with Umang's approval (6 Dec 2026, via the SEO desk): RAI, Precihole, CMAI, Kalamandir Jewellers, Lilac, plus Amog Group,
  // SJ Sangath and GIFT City already on the site. Figures only from FACTS.md and the hub. Reel links: /seo-aeo/workshop-proof-links.md,
  // to be added once Umang confirms which link is which.
  workshops: {
    title: 'Workshops delivered.',
    intro: 'From company training rooms to industry forums. Dr. CA Umang Ratani has trained 2,100+ people on AI physically in the last two years, and 20,000+ professionals across his career.',
    items: [
      { org: 'CMAI (Clothing Manufacturers Association of India)', place: 'Mumbai', date: '3 June 2026', format: 'AI leadership session.', audience: 'More than 700 apparel professionals. Covered by four trade publications.', photo: { src: '/corporate-training/cmai.png', alt: 'Umang Ratani at the CMAI AI leadership session in Mumbai', width: 477, height: 574 } },
      { org: 'AI Summit with RAI and CMAI', place: 'Gurugram', date: '7 September 2026', format: 'Session on practical uses of AI.', audience: 'Traders and business owners. Covered by Dainik Jagran.', photo: { src: '/corporate-training/amog-group.png', alt: 'Umang Ratani speaking at the AI business summit in Gurugram', width: 645, height: 806 } },
      { org: 'SJ Sangath, GIFT City', place: 'GIFT City, Gujarat', format: 'Corporate AI enablement workshop.', audience: 'A company team, on putting AI to work inside its own processes.', photo: { src: '/corporate-training/sj-sangath-gift-city.jpeg', alt: 'Corporate AI enablement workshop at GIFT City', width: 1280, height: 1187 } },
      { org: 'Lilac Insights', format: 'Applied AI at work: team training.', audience: 'Teams across functions, on using AI in day-to-day work.', photo: { src: '/corporate-training/lialac-insight-group.png', alt: 'Applied AI at work team training at Lilac Insights', width: 481, height: 489 } },
      { org: 'Kalamandir Jewellers', place: 'Surat', format: 'Corporate AI day.', audience: '150 participants.' },
      { org: 'JITO', format: 'AI session.', audience: '300 business leaders.' },
    ],
  },
  press: true,
  proofTitle: 'See the training in practice.',
  proofIntro: 'Our public programme and what members built in it.',
  proof: [
    { label: 'Proof of work: named company and association sessions, with reels', href: '/proof' },
    { label: 'Scale With AI events and programme', href: '/scale-with-ai' },
    { label: 'Watch Umang teach: video library', href: '/videos' },
    { label: 'AI trainer in India: Dr. CA Umang Ratani', href: '/ai-trainer-india' },
    { label: 'AI trainer in Ahmedabad', href: '/ai-trainer-ahmedabad' },
    { label: 'All courses and learning paths', href: '/courses' },
    { label: 'Scale With AI recorded programme (course.bizgenix.ai)', href: 'https://course.bizgenix.ai/' },
    { label: 'Free AI prompt library (109 prompts)', href: '/resources/ai-prompt-library-for-business' },
    { label: 'Implementation case studies', href: '/case-studies' },
  ],
  processTitle: 'How a corporate programme is planned.',
  steps: [
    { title: 'Scoping call', text: 'We learn which teams will attend, what they work on, the AI tools your IT policy allows, and what you want people doing differently afterwards.' },
    { title: 'Programme design', text: 'You receive the agenda, formats (online, at your office or hybrid), session lengths and the examples we will use from your own work, with a quote.' },
    { title: 'Hands-on sessions', text: 'Participants work on laptops on their own tasks during the session. Every session ends with something they built and will keep using.' },
    { title: 'Roadmap and follow-up', text: 'We hand over the prompt libraries and a ranked list of automation opportunities, and agree what support, if any, you want next.' },
  ],
  faqTitle: 'Questions HR and L&D teams ask',
  faqs: [
    { q: 'Who leads the training?', a: 'Dr. CA Umang Ratani, Founder and CEO of Bizgenix AI. He is a chartered accountant and TEDx speaker with more than 13 years of advising Indian businesses, and his team builds AI systems for clients every week, so the training comes from implementation, not theory.' },
    { q: 'Do participants need technical knowledge?', a: 'No. Programmes are designed for non-technical staff and leaders. Teams that want to build can go further into AI agents, automation and building apps with AI coding tools.' },
    { q: 'Can the training be delivered online or outside India?', a: 'Yes. Sessions can be online, at your office or hybrid, in English, Hindi or Gujarati. Teams outside India are trained online across time zones, or on site with travel and stay at actuals.' },
    { q: 'Which AI tools do you train on?', a: 'The tools your organisation allows. Typically ChatGPT, Claude and Gemini, plus automation and AI-agent tools where relevant. Where company policy restricts cloud tools, we cover private and local AI options.' },
    { q: 'How much does corporate AI training cost?', a: 'A customised full-day on-site workshop is ₹1,40,000 + GST for the group, not per seat, for 20 to 150 people. 50% confirms the date and the balance is due on the day; travel and stay outside Ahmedabad are at actuals. Other formats are quoted after a scoping call.' },
    { q: 'How many people can attend and what languages do you train in?', a: 'A full-day on-site corporate workshop accommodates 20 to 150 participants at one flat group fee (₹1,40,000 + GST). Sessions run in English, Hindi or Gujarati, or a mix that suits the room.' },
    { q: 'What does each participant leave with after the session?', a: 'Every participant leaves with tested prompts for their own role, a 30-day action plan with three quick wins, and each department leaves with a ranked list of workflows ready to automate.' },
    { q: 'What happens after the training?', a: 'Each team keeps its prompt library and a ranked list of automation opportunities. If you want those built, Bizgenix AI can scope and build them as a separate project.' },
  ],
  guides: { links: [
    { label: 'Safe AI for teams: a data traffic light', href: '/guides/safe-ai-for-teams-dpdp' },
    { label: 'Free guide: ChatGPT, Claude and Gemini for owners', href: '/resources/complete-claude-ai-guide' },
  ] },
  related: [
    { label: 'Corporate AI training in Gujarat', href: '/corporate-ai-training-gujarat' },
    { label: 'Scale With AI events and programme', href: '/scale-with-ai' },
    { label: 'How to plan corporate AI training', href: '/guides/corporate-ai-training-plan' },
    { label: 'One-day AI workshop for business owners', href: '/guides/one-day-ai-workshop-for-business-owners' },
    { label: 'Choosing an AI course in India', href: '/guides/how-to-choose-an-ai-course-india' },
    { label: 'Corporate AI training buyer checklist', href: '/guides/evaluate-corporate-ai-training' },
    { label: 'AI consulting', href: '/ai-consulting' },
    { label: 'Courses', href: '/courses' },
  ],
  extraJsonLd: [
    {
      '@type': 'EducationalOccupationalProgram',
      name: 'Corporate AI training by Bizgenix AI',
      description,
      url: `${SITE_URL}/corporate-ai-training`,
      provider: { '@id': `${SITE_URL}/#organization` },
      instructor: { '@id': `${SITE_URL}/#founder` },
      educationalProgramMode: ['online', 'onsite', 'blended'],
      inLanguage: ['en', 'hi', 'gu'],
      audience: { '@type': 'BusinessAudience', name: 'Leadership teams, managers and departments' },
    },
  ],
};

export default function CorporateAITrainingPage() {
  return <ServicePage content={content} />;
}
