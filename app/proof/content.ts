// Proof hub data for /proof (shareable "proof of work" page). Add new items to the arrays below; the page renders them in order.
// Source of every fact: Grok/SEO-AEO/PROOF-LIBRARY.md (Instagram metadata read 6 Dec 2026) and the live site.
// Rules: attendance only when a caption, press clip or the live site states it, with its source; "per Umang" only where he
// stated it and no caption contradicts it. `posted` is the Instagram post date (IST), not always the event day.
// No review stars, no superlatives, no prices, no CA framing. Lead with "Umang Ratani".

export type ProofLink = { label: string; href: string };
export type ProofItem = {
  id: string;
  title: string;
  /** Short place / date line shown above the title. */
  meta: string;
  text: string;
  /** Attendance with its source, e.g. { value: '210+ business owners', source: 'Instagram caption' }. */
  attendance?: { value: string; source: string };
  image?: { src: string; alt: string };
  /** Primary outbound link (Instagram post or reel). */
  href?: string;
  kind?: 'Reel' | 'Post';
  account?: '@umangratani' | '@umangratani.ai';
  /** Instagram post date, ISO. */
  posted?: string;
  more?: ProofLink[];
};

export type ProofEvent = ProofItem & {
  name: string;
  /** Event day, ISO. Only when a caption, the live Scale With AI page or the promo reel names it. */
  date: string;
  city: string;
  venue?: string;
  page: string;
};

export const stats: [string, string][] = [
  ['2,100+', 'people trained on AI in person in the last two years'],
  ['110+', 'AI solutions and automations built'],
  ['60+', 'organisations'],
  ['20+', 'industries'],
];

const ig = (kind: 'reel' | 'p', id: string) => `https://www.instagram.com/${kind}/${id}/`;

export const events: ProofEvent[] = [
  {
    id: 'ahmedabad-oct-2026', name: 'Scale With AI, 5th edition, Ahmedabad', title: 'Scale With AI, Ahmedabad (5th edition)', city: 'Ahmedabad', venue: 'Hyatt Ahmedabad',
    date: '2026-10-31', meta: '31 Oct 2026 · Hyatt Ahmedabad', page: '/scale-with-ai/ahmedabad-october-2026',
    text: 'A full building day for business owners: AI agents, workflow automation, building tools by describing them, and a 90-day plan for each business.',
    attendance: { value: '300+ in the room', source: 'recap caption, 6 Nov 2026' },
    image: { src: '/proof/ahmedabad-oct-2026.webp', alt: 'Umang Ratani on stage at Scale With AI Ahmedabad, 31 October 2026' },
    href: ig('reel', 'DfZryzgoKhL'), kind: 'Reel', account: '@umangratani.ai', posted: '2026-11-06',
    more: [{ label: 'Invite reel (21 Oct 2026)', href: ig('reel', 'Dew7qj7IA1x') }],
  },
  {
    id: 'vadodara-aug-2026', name: 'Scale With AI, Vadodara', title: 'Scale With AI, Vadodara', city: 'Vadodara', venue: 'Hyatt Place Vadodara',
    date: '2026-08-22', meta: '22 Aug 2026 · Hyatt Place Vadodara', page: '/scale-with-ai/vadodara-august-2026',
    text: 'A one-day build session: participants worked table by table on their own laptops and left with tools they had built.',
    attendance: { value: 'Nearly 150 people', source: 'Instagram caption, 26 Aug 2026' },
    image: { src: '/proof/vadodara-aug-2026.webp', alt: 'Group photo at Scale With AI Vadodara, 22 August 2026' },
    href: ig('p', 'Dcf2U90E_Im'), kind: 'Post', account: '@umangratani', posted: '2026-08-26',
  },
  {
    id: 'mumbai-may-2026', name: 'Scale With AI, Mumbai', title: 'Scale With AI, Mumbai', city: 'Mumbai', venue: 'Radisson Mumbai Goregaon',
    date: '2026-05-02', meta: '2 May 2026 · Radisson Mumbai Goregaon', page: '/scale-with-ai/mumbai-may-2026',
    text: 'Prompting, context and a 21-prompt business library practised live, with demonstrations of AI answering calls and following up leads.',
    attendance: { value: '350+ business owners', source: 'Instagram caption, 10 May 2026' },
    image: { src: '/proof/mumbai-may-2026.webp', alt: 'Umang Ratani teaching business owners at Scale With AI Mumbai' },
    href: ig('reel', 'DYICllWonKz'), kind: 'Reel', account: '@umangratani', posted: '2026-05-10',
  },
  {
    id: 'surat-feb-2026', name: 'Scale With AI, Surat', title: 'Scale With AI, Surat', city: 'Surat',
    date: '2026-02-28', meta: '28 Feb 2026 · Surat', page: '/scale-with-ai/surat-february-2026',
    text: 'Planned for 160, registrations closed at 200. How AI works, prompt and context engineering, and AI systems for sales, operations and finance.',
    attendance: { value: '210+ business owners', source: 'Instagram caption, 2 Mar 2026' },
    image: { src: '/proof/surat-feb-2026.webp', alt: 'Participants with Umang Ratani at Scale With AI Surat' },
    href: ig('p', 'DVYQcR1D0EN'), kind: 'Post', account: '@umangratani', posted: '2026-03-02',
  },
  {
    id: 'ahmedabad-jan-2026', name: 'Scale With AI: AI in Business workshop, Ahmedabad', title: 'Scale With AI, Ahmedabad (first edition)', city: 'Ahmedabad', venue: 'Science City, Ahmedabad',
    date: '2026-01-10', meta: '10 Jan 2026 · Science City, Ahmedabad', page: '/scale-with-ai',
    text: 'Where the series started: a one-day AI in Business workshop for owners and their teams.',
    attendance: { value: 'More than 100 people', source: 'Scale With AI page' },
    image: { src: '/proof/ahmedabad-jan-2026.webp', alt: 'Umang Ratani speaking at the first Scale With AI workshop in Ahmedabad' },
    href: ig('p', 'DTa3g_XiBpr'), kind: 'Post', account: '@umangratani', posted: '2026-01-12',
  },
];

export const testimonials: ProofItem[] = [
  { id: 'voices-vadodara', title: 'Voices from Scale With AI Vadodara', meta: 'Vadodara · 22 Aug 2026', text: 'Participants on the tools, agents and automation they learned, and what they would do next.', image: { src: '/proof/voices-vadodara.webp', alt: 'A participant speaking after Scale With AI Vadodara' }, href: ig('reel', 'DdWVykmIHxg'), kind: 'Reel', account: '@umangratani.ai', posted: '2026-09-16' },
  { id: 'voices-mumbai-2', title: '“Honestly, I wasn’t expecting this…”', meta: 'Mumbai · 2 May 2026', text: 'What surprised participants, and what they planned to put to work straight away.', image: { src: '/proof/voices-mumbai-2.webp', alt: 'Still from participant feedback after Scale With AI Mumbai' }, href: ig('reel', 'DZ99ntZNiVT'), kind: 'Reel', account: '@umangratani.ai', posted: '2026-06-27' },
  { id: 'voices-mumbai-1', title: 'Reviews from Scale With AI Mumbai', meta: 'Mumbai · 2 May 2026', text: 'A short compilation of participant reviews from the Mumbai room.', image: { src: '/proof/voices-mumbai-1.webp', alt: 'A participant giving feedback at Scale With AI Mumbai' }, href: ig('reel', 'DYWNP3Goeea'), kind: 'Reel', account: '@umangratani', posted: '2026-05-15' },
  { id: 'voices-surat', title: 'The Surat room, in their own words', meta: 'Surat · 28 Feb 2026', text: 'Business owners on what they saw AI do for their own work. Many asked for a Level 2.', image: { src: '/proof/voices-surat.webp', alt: 'Participants with Umang Ratani after Scale With AI Surat' }, href: ig('reel', 'DWInXqiCDtN'), kind: 'Reel', account: '@umangratani', posted: '2026-03-21' },
  { id: 'voices-ahmedabad-jan', title: 'Feedback after the first Ahmedabad workshop', meta: 'Ahmedabad · 10 Jan 2026', text: 'Owners and teams on how AI fits sales, marketing, operations, HR and finance.', image: { src: '/proof/voices-ahmedabad-jan.webp', alt: 'A participant giving feedback after the first Scale With AI workshop' }, href: ig('reel', 'DT9_qntD97D'), kind: 'Reel', account: '@umangratani', posted: '2026-02-09' },
];

export const corporate: ProofItem[] = [
  { id: 'precihole', title: 'Precihole Group', meta: 'Full day · whole company', text: 'Company-wide AI training in one room: shop floor, sales, customer care, accounts and the in-house software team. Live problem-solving in the afternoon and a 30-day plan with leadership.', attendance: { value: '100+ people', source: 'Instagram caption' }, href: ig('reel', 'Den_74aN1S5'), kind: 'Reel', account: '@umangratani.ai', posted: '2026-10-18' },
  { id: 'kalamandir', title: 'Kalamandir Jewellers', meta: 'Surat · full day', text: 'One full day with people from every department, working on their own tasks.', attendance: { value: '150 people', source: 'Instagram caption' }, href: ig('p', 'DdeJ5YnFAu9'), kind: 'Post', account: '@umangratani.ai', posted: '2026-09-19' },
  { id: 'sj-sangath', title: 'SJ Sangath Group', meta: 'GIFT City office · on site', text: 'After attending Scale With AI in Ahmedabad, the company brought the training in-house: a Level 2 session for the MD and the whole team at its GIFT City office.', image: { src: '/proof/sj-sangath-team.webp', alt: 'SJ Sangath Group team with Umang Ratani after AI training at their GIFT City office' }, href: ig('reel', 'DU5bej9iIg_'), kind: 'Reel', account: '@umangratani', posted: '2026-02-18', more: [{ label: 'Case study: delayed-payment interest calculator', href: '/case-studies/sj-sangath-interest-calculator' }] },
  { id: 'lialac', title: 'Lilac Insights', meta: 'Navi Mumbai · management team', text: 'Executive and management training on using AI in day-to-day work.', image: { src: '/proof/lialac-insight.webp', alt: 'Umang Ratani with the Lilac Insights management team' }, href: ig('reel', 'DZAmbCuyyzV'), kind: 'Reel', account: '@umangratani.ai', posted: '2026-06-02' },
];

/** Named only, no new link yet. */
export const alsoTrained = ['Amog Group'];

export const associations: ProofItem[] = [
  { id: 'cmai', title: 'CMAI, Mumbai', meta: '3 Jun 2026 · Clothing Manufacturers Association of India', text: 'An AI session for apparel business owners, “Traditional business se AI-powered business tak”, reported by four trade publications.', attendance: { value: '600+ apparel professionals', source: 'press reports' }, image: { src: '/proof/cmai-mumbai.webp', alt: 'Umang Ratani speaking at the CMAI session in Mumbai, 3 June 2026' }, href: ig('reel', 'DZKTU_JNYzQ'), kind: 'Reel', account: '@umangratani.ai', posted: '2026-06-06', more: [{ label: 'Press coverage', href: '/about/umang-ratani#press' }] },
  { id: 'gurugram', title: 'AI Summit, Gurugram, with RAI and CMAI', meta: '7 Sep 2026 · Gurgaon Vyapar Mandal', text: 'Practical AI for saree merchants, jewellers, kirana owners and hoteliers. Reported by Dainik Jagran.', image: { src: '/proof/gurugram-summit.webp', alt: 'Umang Ratani speaking at the AI Summit in Gurugram, 7 September 2026' }, href: ig('p', 'DdeJ5YnFAu9'), kind: 'Post', account: '@umangratani.ai', posted: '2026-09-19' },
  { id: 'rai', title: 'RAI (Retailers Association of India), with CMAI', meta: 'Masterclass · AI for MSMEs', text: 'A session on practical AI for MSMEs and retailers: tools, automation, customer communication, marketing and operations.', image: { src: '/proof/rai-cmai.webp', alt: 'Umang Ratani at the RAI and CMAI masterclass on AI for MSMEs' }, href: ig('p', 'Ddx4gjpkzu3'), kind: 'Post', account: '@umangratani', posted: '2026-09-27' },
  { id: 'jito', title: 'JITO Pune, Skillthon', meta: 'Pune · 3-hour session', text: 'A three-hour AI session. At the mid-session break, the room asked to carry on.', image: { src: '/proof/jito-pune.webp', alt: 'Umang Ratani at the podium at JITO Pune Skillthon' }, href: ig('reel', 'DXl81oxCDp9'), kind: 'Reel', account: '@umangratani', posted: '2026-04-26' },
  { id: 'bni', title: 'BNI Ahmedabad, Vinci chapter', meta: 'Ahmedabad · business network', text: 'A talk for business owners on why AI is about the business, not the technology.', image: { src: '/proof/bni-ahmedabad.webp', alt: 'Umang Ratani presenting at BNI Ahmedabad' }, href: ig('reel', 'DVNXbtGCKtG'), kind: 'Reel', account: '@umangratani', posted: '2026-02-26' },
];

/** Professional bodies: plain text, dates and reel links only. No logos, badges or partner wording; past tense (Umang, 6 Dec 2026). */
export const professionalBodies: { id: string; title: string; text: string; href: string; account: '@umangratani' | '@umangratani.ai'; posted: string; note?: string }[] = [
  { id: 'icai-gandhinagar', title: 'Gandhinagar', text: 'Full-day AI workshop for an AICA Level 1 batch (batch 690).', note: '60+ participants, from the caption', href: ig('reel', 'DWyVsgeE8id'), account: '@umangratani', posted: '2026-04-06' },
  { id: 'icai-surat', title: 'Surat', text: 'Full-day AICA Level 1 AI workshop at the Surat Branch of WIRC of ICAI, with participant feedback in the reel.', href: ig('reel', 'DY7aVeJodHi'), account: '@umangratani', posted: '2026-05-29' },
  { id: 'icai-jamnagar', title: 'Jamnagar', text: 'Full-day AI workshop, 10 AM to 7 PM.', href: ig('reel', 'DZmEfZloQk7'), account: '@umangratani.ai', posted: '2026-06-17' },
];

export const reviewUrl = 'https://g.page/r/CT0N95voeqNbEAI/review';
export const profileUrl = 'https://maps.google.com/?cid=6603256618122939709';

export const faqs: { q: string; a: string }[] = [
  { q: 'How many people has Bizgenix AI trained on AI?', a: 'Umang Ratani, Founder and CEO of Bizgenix AI, has trained 2,100+ people on AI in person in the last two years, in company sessions, association events and Bizgenix AI’s own Scale With AI workshops.' },
  { q: 'Which organisations has Bizgenix AI trained?', a: 'Company sessions include Precihole Group, Kalamandir Jewellers, SJ Sangath Group and Lilac Insights. Association and network sessions include CMAI in Mumbai (600+ apparel professionals), RAI, the AI Summit in Gurugram, JITO Pune and BNI Ahmedabad. Full-day AI workshops were also delivered for ICAI members in Surat, Gandhinagar and Jamnagar in 2026.' },
  { q: 'Where can I see AI solutions Bizgenix AI has built?', a: 'The case studies page has 18 published implementations. Bizgenix AI has built 110+ AI solutions and automations for 60+ organisations across 20+ industries, and sells its own products: Growth Intelligence, AI CRM, Voice AI, BizChat and ScaleOS.' },
  { q: 'Can we book corporate AI training for our team?', a: 'Yes. Training is held at your office, online or hybrid, in English, Hindi or Gujarati, and is built around your team’s own work. Use the corporate training enquiry form to start.' },
];

export const reels: (ProofItem & { views: string })[] = [
  { id: 'ridhan', title: 'Learn AI like Ridhan', meta: 'Story reel', text: 'A young learner’s AI story.', views: '1.76 million', href: ig('reel', 'DdOo6GFoU4I'), kind: 'Reel', account: '@umangratani.ai', posted: '2026-09-13' },
  { id: 'claude-youtube', title: 'Automate a YouTube channel with Claude', meta: 'AI tools', text: 'Scripts, thumbnails and the setup, step by step.', views: '1.33 million', href: ig('reel', 'DfHghaioXF4'), kind: 'Reel', account: '@umangratani.ai', posted: '2026-10-30' },
  { id: 'chatgpt-canva', title: 'ChatGPT designs to editable Canva files', meta: 'AI tools', text: 'Stop recreating images: turn AI designs into files you can edit.', views: '1.24 million', href: ig('reel', 'DbYKzd0tjIX'), kind: 'Reel', account: '@umangratani.ai', posted: '2026-07-29' },
  { id: 'google-tools', title: 'Google AI tools to know', meta: 'AI tools', text: 'Pomelli, Stitch, AI Studio, NotebookLM and more.', views: '1.17 million', href: ig('reel', 'Dc5wxE9tVeo'), kind: 'Reel', account: '@umangratani.ai', posted: '2026-09-05' },
  { id: 'nvidia-models', title: 'Free AI models on NVIDIA', meta: 'AI tools', text: 'A guide to trying open models without a subscription.', views: '828,000', href: ig('reel', 'DYj-Gf5oIEF'), kind: 'Reel', account: '@umangratani.ai', posted: '2026-05-21' },
];
export const viewsAsOf = '6 Dec 2026';

export const launch: ProofItem = {
  id: 'gi-launch', title: 'Growth Intelligence launch', meta: 'Product launch event', text: 'The launch of Growth Intelligence, an AI Chief Value Officer that works every week on the books a business already keeps.',
  attendance: { value: '100+ attendees', source: 'per Umang' },
  image: { src: '/proof/growth-intelligence-launch.webp', alt: 'Umang Ratani presenting Growth Intelligence at its launch event' },
  href: ig('p', 'DeTZyXuILmr'), kind: 'Post', account: '@umangratani.ai', posted: '2026-10-10',
  more: [{ label: 'Growth Intelligence', href: '/products/growth-intelligence' }],
};

export const solutions: { title: string; text: string; href: string }[] = [
  { title: 'Growth Intelligence', text: 'An AI Chief Value Officer for businesses on Tally: reads Tally read-only and prepares three decisions a week.', href: '/products/growth-intelligence' },
  { title: 'Voice AI', text: 'Answers and makes customer calls in Gujarati, Hindi and English, qualifies leads, books visits and updates your CRM.', href: '/products/voice-ai' },
  { title: 'AI CRM', text: 'Captures IndiaMART, Justdial, WhatsApp and ad leads, assigns an owner and drives follow-up.', href: '/products/ai-crm' },
  { title: 'BizChat', text: 'WhatsApp automation for lead replies, follow-ups, payment reminders and support, linked to your CRM.', href: '/products/bizchat' },
  { title: 'ScaleOS', text: 'Tasks, people, processes, approvals and management reports in one system, with WhatsApp alerts.', href: '/products/scaleos' },
  { title: 'Custom AI solutions', text: 'Custom AI agents, CRM, ERP, dashboards and workflow automation built for one business.', href: '/custom-solutions' },
  { title: 'AI agent development', text: 'WhatsApp and voice agents, sales and enquiry agents, document-checking agents and knowledge copilots.', href: '/ai-agent-development' },
];

export const caseStudyPicks: { title: string; industry: string; href: string }[] = [
  { title: 'AI-powered RA bill verification', industry: 'Real estate & construction', href: '/case-studies/una-homes' },
  { title: 'One operating system, replacing 80+ spreadsheets', industry: 'Textile manufacturing', href: '/case-studies/bhaskar-silk-mills' },
  { title: 'A knowledge copilot with source-backed answers', industry: 'Dyes & chemicals', href: '/case-studies/spectrum-dyes' },
  { title: 'AI sales call analysis system', industry: 'Sales operations', href: '/case-studies/sales-call-analysis' },
];
