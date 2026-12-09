import type { Metadata } from 'next';
import { pageMeta } from '../seo';
import ServicePage, { type ServiceContent } from '../services/ServicePage';

// State page for Gujarat (Claude, release 11, 6 Dec 2026). No client is claimed in a city unless it is in a published
// case study (Bhaskar Silk Mills, Surat) or on the training page (Kalamandir Jewellers, Surat). Industry examples are
// examples of workflows, not client claims.

const title = 'AI Solutions Company in Gujarat | Bizgenix AI, Ahmedabad';
const description = 'Bizgenix AI is an AI solutions company in Gujarat, based in Ahmedabad. AI products, custom AI solutions and training in Gujarati, Hindi and English for businesses across the state.';

export const metadata: Metadata = pageMeta({ title, description, path: '/ai-solutions-company-gujarat' });

const content: ServiceContent = {
  path: '/ai-solutions-company-gujarat',
  eyebrow: 'AI solutions company in Gujarat',
  serviceType: 'AI solutions, custom AI development and AI training',
  areaServedState: 'Gujarat',
  h1: 'AI solutions company in Gujarat, working in Gujarati, Hindi and English.',
  lead: 'Bizgenix AI is an AI solutions company in Gujarat, based on Science City Road in Ahmedabad. It builds AI products, custom AI solutions and automations for owner-led businesses across the state, and trains their teams in Gujarati, Hindi or English. The team has built 110+ AI solutions and automations for 60+ organisations across 20+ industries.',
  primaryCta: 'Book a first conversation',
  whatTitle: 'What we do for businesses in Gujarat.',
  whatIntro: 'Built in Ahmedabad, for how business is done in Gujarat: on Tally, on WhatsApp and on the phone, in Gujarati.',
  items: [
    { title: 'Numbers from Tally, without waiting', text: 'Growth Intelligence reads Tally data and shows cash, receivables, stock and margin, so the owner does not wait for a month-end sheet.' },
    { title: 'Payment follow-up with dealers and parties', text: 'Polite reminders on WhatsApp and by phone, in the customer’s language, with the hard calls left to a person.' },
    { title: 'Enquiries that get an answer the same day', text: 'Leads from IndiaMART, Justdial, ads and WhatsApp land in one CRM with an owner and a next date.' },
    { title: 'Customer calls in Gujarati', text: 'The AI Voice Agent answers and makes calls in Gujarati, Hindi and English, so a dealer in Rajkot or a customer in Surat is spoken to in their own language for support, lead follow-up and payment reminders.' },
    { title: 'A system built around your process', text: 'Custom AI applications, ERP and reporting where a ready product does not fit how your factory or office works.' },
    { title: 'Training in Gujarati, at your unit', text: 'In-house workshops on your team’s own sales, accounts, HR and operations work, taught in Gujarati, Hindi or English. Our Scale With AI workshops for business owners have been held in Surat, Vadodara and Ahmedabad.' },
  ],
  extra: {
    title: 'Example workflows by industry.',
    intro: 'These are examples of where AI usually fits in industries common across Gujarat. They are not client results.',
    items: [
      { title: 'Textile and garments', text: 'Order-to-dispatch tracking, job-work reconciliation, dealer outstanding follow-up and daily production reporting.' },
      { title: 'Chemicals, dyes and pharma', text: 'A knowledge assistant that answers from your own documents with the source shown, and checks on batch and compliance paperwork.' },
      { title: 'Engineering and manufacturing', text: 'Quotation follow-up, purchase and stock alerts, and a weekly view of orders, dispatch and receivables.' },
      { title: 'Ceramics, building materials and trading', text: 'Dealer-wise outstanding, scheme and rate queries on WhatsApp, and stock ageing from Tally.' },
      { title: 'Real estate and construction', text: 'Checking contractor bills against measurements and rates before approval, and lead follow-up for site visits.' },
      { title: 'Jewellery and retail', text: 'Customer follow-up for occasions and repeat purchases, and team training on using AI in daily store work.' },
    ],
  },
  proofTitle: 'Our work in Gujarat.',
  proofIntro: 'Published work in Surat and Ahmedabad, and the public workshops we have run in the state.',
  proof: [
    { label: 'Bhaskar Silk Mills, Surat: textile operations and reporting', slug: 'bhaskar-silk-mills' },
    { label: 'Spectrum Dyes & Chemicals: a knowledge copilot with source-backed answers', slug: 'spectrum-dyes' },
    { label: 'Una Homes: AI-powered RA bill verification', slug: 'una-homes' },
    { label: 'Scale With AI, Surat, 28 February 2026', href: '/scale-with-ai/surat-february-2026' },
    { label: 'Scale With AI, Vadodara, 22 August 2026', href: '/scale-with-ai/vadodara-august-2026' },
    { label: 'Scale With AI, Ahmedabad, 31 October 2026', href: '/scale-with-ai/ahmedabad-october-2026' },
    { label: 'AI for textile businesses', href: '/industries/textile' },
    { label: 'AI for manufacturing', href: '/industries/manufacturing' },
    { label: 'All 18 implementations', href: '/case-studies' },
  ],
  processTitle: 'How it starts.',
  steps: [
    { title: 'Meet or call', text: 'At our Ahmedabad office, at your unit, or on a call. Bring one workflow that costs you time or cash.' },
    { title: 'Scope and prototype', text: 'We agree the task and its test, then show a working prototype on your real data in 7–10 working days.' },
    { title: 'Build and train', text: 'The full build follows, and your staff are trained in the language they work in.' },
  ],
  faqs: [
    { q: 'Which AI solutions company works with businesses in Gujarat?', a: 'Bizgenix AI is based in Ahmedabad and works with owner-led businesses across Gujarat and the rest of India. It offers ready AI products, custom AI solutions, automation and corporate AI training.' },
    { q: 'Do you work outside Ahmedabad, for example in Surat, Rajkot or Vadodara?', a: 'Yes. Work is delivered in person and remotely. Our published case studies include Bhaskar Silk Mills in Surat, and our founder has run a corporate AI day for 150 participants at Kalamandir Jewellers in Surat.' },
    { q: 'Can the AI talk to our customers in Gujarati?', a: 'Yes. The AI Voice Agent answers and makes calls in Gujarati, Hindi and English, and BizChat replies on WhatsApp.' },
    { q: 'Do you hold AI workshops for business owners in Gujarat?', a: 'Yes. Scale With AI, our one-day programme for business owners, was held in Surat on 28 February 2026, in Vadodara on 22 August 2026 and in Ahmedabad on 31 October 2026.' },
    { q: 'We run on Tally. Can AI work with it?', a: 'Yes. Growth Intelligence connects to Tally data on a read-only basis and turns it into the numbers and actions an owner needs each week.' },
    { q: 'How much does it cost?', a: 'Ready products have published prices, for example BizChat at ₹50,000 a year + GST and the AI Voice Agent at ₹1,20,000 a year + GST. Custom work is quoted after a scope discussion.' },
    { q: 'Is training available in Gujarati?', a: 'Yes. Corporate AI workshops are delivered in Gujarati, Hindi or English. A full-day workshop for a company team is ₹1,40,000 + GST.' },
    { q: 'Where is your office?', a: 'G-13, Silver Radiance-2, Science City Road, Sola, Ahmedabad, Gujarat 380060.' },
  ],
  guides: { links: [
    { label: 'Hiring an AI development company in India', href: '/guides/hire-ai-development-company-india' },
    { label: 'How to choose an AI consultant in India', href: '/guides/how-to-choose-an-ai-consultant-india' },
    { label: 'AI consulting company for SMEs in India', href: '/ai-consulting' },
  ] },
  related: [
    { label: 'AI training in Gujarati for small businesses', href: '/guides/ai-training-in-gujarati-for-small-businesses' },
    { label: 'AI consultant in Ahmedabad', href: '/ai-consultant-ahmedabad' },
    { label: 'AI automation in Ahmedabad', href: '/ai-automation-ahmedabad' },
    { label: 'Corporate AI training in Gujarat', href: '/corporate-ai-training-gujarat' },
    { label: 'AI Voice Agent in Gujarati', href: '/guides/gujarati-voice-ai-agent' },
    { label: 'Growth Intelligence for Tally', href: '/products/growth-intelligence' },
    { label: 'AI solutions company in India', href: '/ai-solutions-company-india' },
    { label: 'Contact and directions', href: '/contact' },
  ],
};

export default function AiSolutionsCompanyGujaratPage() {
  return <ServicePage content={content} />;
}
