// app/press/page.tsx — press and media kit (SEO desk, 10 Dec 2026).
// Facts: hub figures and PROOF-LIBRARY only. Press coverage comes from app/press.ts via `press: true`.
// Logos: official files from the brand kit, copied to public/press/. Never recolour the logo.
import type { Metadata } from 'next';
import { pageMeta, SITE_URL } from '../seo';
import ServicePage, { type ServiceContent } from '../services/ServicePage';

const path = '/press';
const title = 'Press and Media Kit | Bizgenix AI';
const description = 'Bizgenix AI press kit: company facts, founder bio of Dr. CA Umang Ratani, official logos, photos and press coverage. Media enquiries: info@bizgenix.ai.';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  eyebrow: 'Press and media',
  schemaType: 'none',
  serviceType: 'Press kit',
  h1: 'Press and media kit.',
  lead: 'Bizgenix AI is an applied-AI company in Ahmedabad, India, founded in 2025 by Dr. CA Umang Ratani. It builds AI products and custom AI systems for owner-led businesses, with consulting and corporate AI training in support. Use the facts, bio, logos and photos on this page as they are. For interviews or anything else, write to info@bizgenix.ai.',
  note: <>Media enquiries: <a href="mailto:info@bizgenix.ai">info@bizgenix.ai</a> · Founder’s personal site: <a href="https://www.umangratani.com/" target="_blank" rel="noopener">umangratani.com</a></>,
  primaryCta: 'Media enquiry',
  contactHref: '/contact#contact-form',
  secondaryCta: { label: 'About Bizgenix AI', href: '/about' },
  whatTitle: 'Company facts.',
  whatIntro: 'Approved figures. Please quote them as written.',
  items: [
    { title: 'Company', text: 'Bizgenix AI (Bizgenix AI Solutions Private Limited), founded 2025. Headquarters: G-13, Silver Radiance-2, Science City Road, Sola, Ahmedabad 380060, Gujarat, India.' },
    { title: 'What it does', text: 'AI products (Growth Intelligence, a Virtual CVO for Tally; AI CRM; Voice AI; BizChat for WhatsApp; ScaleOS) and custom AI systems, with consulting and corporate AI training.' },
    { title: 'Track record', text: '110+ AI solutions built for 60+ organisations across 20+ industries.' },
    { title: 'Training', text: 'Dr. CA Umang Ratani has trained 2,100+ people on AI in person in the last two years, including 700+ apparel professionals at a CMAI masterclass in Mumbai (June 2026) and 300+ business leaders at the JITO Skillathon in Pune (April 2026).' },
    { title: 'Founder', text: 'Dr. CA Umang Ratani, Founder and CEO. Chartered Accountant with 13+ years of advising Indian businesses; Virtual CEO to 350+ companies from 2019 to 2024.' },
    { title: 'Names to use', text: 'Write “Bizgenix AI” (two words, “AI” in capitals) and “Dr. CA Umang Ratani” on first mention, “Ratani” after.' },
  ],
  extra: {
    title: 'Founder bio.',
    intro: 'Copy either version as it is.',
    items: [
      { title: 'Short (40 words)', text: 'Dr. CA Umang Ratani is the founder and CEO of Bizgenix AI, an applied-AI company in Ahmedabad. A Chartered Accountant with 13+ years of advising Indian businesses, he has trained 2,100+ people on AI in person in the last two years.' },
      { title: 'Long (90 words)', text: 'Dr. CA Umang Ratani is the founder and CEO of Bizgenix AI, an Ahmedabad company that builds AI products and custom AI systems for owner-led Indian businesses. A Chartered Accountant with 13+ years of advising businesses, he served as Virtual CEO to 350+ companies from 2019 to 2024. In the last two years he has trained 2,100+ people on AI in person, including a masterclass for 700+ apparel professionals with CMAI in Mumbai. Under his leadership, Bizgenix AI has built 110+ AI solutions for 60+ organisations across 20+ industries.' },
    ],
  },
  proofTitle: 'Logos and photos.',
  proofIntro: 'Official files. Do not recolour, stretch or add effects to the logo. Use the white version only on dark green or darker backgrounds.',
  proof: [
    { label: 'Logo, colour (PNG, 2000 px)', href: '/press/logo-lockup-color-2000.png' },
    { label: 'Logo, colour, tight crop (PNG, 2000 px)', href: '/press/logo-lockup-color-tight-2000.png' },
    { label: 'Logo, white (PNG, 2000 px)', href: '/press/logo-lockup-white-2000.png' },
    { label: 'Logo mark, colour (PNG, 1000 px)', href: '/press/logo-mark-color-1000.png' },
    { label: 'Logo mark, white (PNG, 1000 px)', href: '/press/logo-mark-white-1000.png' },
    { label: 'Photo: Dr. CA Umang Ratani (800 × 1200)', href: '/press/founder-umang-ratani.webp' },
    { label: 'Company profile (PDF)', href: '/resources/bizgenix-ai-company-profile' },
  ],
  press: true,
  processTitle: 'Talks and topics.',
  steps: [
    { title: 'AI for owner-led businesses', text: 'Where AI pays first in a family-run or mid-sized Indian business, and what to leave alone.' },
    { title: 'From traditional business to AI-powered business', text: 'The CMAI masterclass topic: what changes in sales, operations and finance when a team uses AI daily.' },
    { title: 'AI for MSMEs', text: 'The RAI ReTechCon masterclass topic, with CMAI: practical AI for retailers and small manufacturers.' },
  ],
  faqTitle: 'Questions from journalists',
  faqs: [
    { q: 'How do I reach Bizgenix AI for an interview?', a: 'Write to info@bizgenix.ai with your publication, topic and deadline. Interviews with Dr. CA Umang Ratani can be in English, Hindi or Gujarati.' },
    { q: 'Where is Bizgenix AI based?', a: 'In Ahmedabad, Gujarat, at G-13, Silver Radiance-2, Science City Road, Sola, Ahmedabad 380060. It works with businesses across India and abroad.' },
    { q: 'Can I use the logo and photos?', a: 'Yes, for editorial coverage of Bizgenix AI or Dr. CA Umang Ratani, unchanged and credited to Bizgenix AI.' },
    { q: 'Which figures can I quote?', a: 'The figures on this page: 110+ AI solutions, 60+ organisations, 20+ industries, 2,100+ people trained on AI in person in the last two years. Please do not use older figures from social posts.' },
  ],
  related: [
    { label: 'About Bizgenix AI', href: '/about' },
    { label: 'Dr. CA Umang Ratani', href: '/about/umang-ratani' },
    { label: 'Proof: training and solutions', href: '/proof' },
    { label: 'Case studies', href: '/case-studies' },
    { label: 'Corporate AI training', href: '/corporate-ai-training' },
  ],
  extraJsonLd: [{
    '@type': 'WebPage',
    '@id': `${SITE_URL}${path}#webpage`,
    name: 'Bizgenix AI press and media kit',
    url: `${SITE_URL}${path}`,
    about: { '@id': `${SITE_URL}/#organization` },
    mentions: { '@id': `${SITE_URL}/#founder` },
  }],
};

export default function PressPage() {
  return <ServicePage content={content} />;
}
