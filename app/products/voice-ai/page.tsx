import type { Metadata } from 'next';
import Link from '../../InternalLink';
import { pageMeta } from '../../seo';
import ServicePage, { type ServiceContent } from '../../services/ServicePage';

const title = 'AI Voice Agent and AI Calling Agent for Indian Businesses';
const description = 'Bizgenix AI Voice Agent is an AI calling agent that answers and makes calls in English, Hindi, Hinglish and Gujarati, books visits and updates your CRM.';

export const metadata: Metadata = pageMeta({ title, description, path: '/products/voice-ai' });

const content: ServiceContent = {
  path: '/products/voice-ai',
  eyebrow: 'Voice AI',
  serviceType: 'Bizgenix AI Voice Agent',
  schemaType: 'SoftwareApplication',
  parent: {
    name: 'Products',
    href: '/products',
  },
  h1: 'AI voice agent and AI calling agent for Indian businesses, in Hindi, Gujarati and English.',
  lead: 'Bizgenix Voice AI is an AI voice agent for Indian businesses: an AI calling agent that answers inbound calls and makes outbound calls in English, Hindi, Hinglish and Gujarati, qualifies leads, books visits and writes every outcome to your CRM. The voice platform also lists Marathi, Tamil, Telugu, Kannada and Malayalam among 40+ languages. It is one of five Bizgenix AI products, from an Ahmedabad team that has built 110+ AI solutions. The annual subscription is ₹1,20,000 + GST, with talk time and number rental billed separately.',
  note: <>Guides: <Link href="/guides/ai-voice-agent-indian-languages">AI voice agent in Hindi, Gujarati and Indian languages</Link> · <Link href="/guides/gujarati-voice-ai-agent">Gujarati voice AI agent and a 50-call test</Link></>,
  primaryCta: 'Schedule a live demo',
  secondaryCta: { label: 'Download the brochure', href: '/resources/ai-voice-agent-brochure' },
  whatTitle: 'What Voice AI does.',
  whatIntro: 'An AI voice bot for the calls that get delayed or skipped when the team is busy: first response, qualification, reminders and follow-up.',
  items: [
    { title: 'Inbound and outbound AI calling', text: 'Answers incoming enquiries and places outbound calls to new leads, existing customers and pending follow-ups.' },
    { title: 'English, Hindi, Hinglish and Gujarati', text: 'Live today in English, Hindi, mixed Hindi-English and Gujarati. The voice platform also lists Marathi, Tamil, Telugu, Kannada and Malayalam among 40+ languages; we test any of them on your own sample calls before go-live.' },
    { title: 'Lead qualification', text: 'Asks the questions your sales team would ask and captures the answers as structured data, not a recording nobody hears.' },
    { title: 'Booking', text: 'Books appointments, demos and site visits during the call.' },
    { title: 'Reminders and follow-up calls', text: 'Follow-up calls and payment reminders go out on schedule, with the outcome of each call logged.' },
    { title: 'Connected to your systems', text: 'Call summaries, outcomes and lead status are written to your CRM, ERP or calendar, with your own scripts, rules and escalation to a person.' },
  ],
  extra: {
    title: 'Where businesses use it.',
    intro: 'Use cases Voice AI is designed for. The script, rules and hand-off to your team are set up for your process.',
    items: [
      { title: 'Real estate', text: 'Lead qualification and site-visit scheduling.' },
      { title: 'Software and ERP sales', text: 'Demo booking from inbound enquiries.' },
      { title: 'Customer support', text: 'Answering routine requests and classifying the rest for the right person.' },
      { title: 'Collections', text: 'Payment and cheque reminder calls.' },
      { title: 'Healthcare', text: 'Appointment confirmations.' },
      { title: 'Education', text: 'Enquiry follow-ups for admissions.' },
    ],
  },
  processTitle: 'From enquiry to a recorded outcome.',
  steps: [
    { title: 'Enquiry received', text: 'A call comes in, or a new lead triggers an outbound call.' },
    { title: 'Conversation and qualification', text: 'The AI speaks with the customer, understands the reply and captures the details that matter.' },
    { title: 'Booking, CRM update and follow-up', text: 'The visit or demo is booked, the record is updated and a follow-up goes out on WhatsApp or email.' },
  ],
  faqs: [
    { q: 'How much does the AI Voice Agent cost?', a: 'The annual software subscription is ₹1,20,000 + GST. AI talk time is charged separately at ₹4.50 per minute + GST under the current running-cost guide; business phone-number rental is additional. Confirm billing increments, included services, integrations and support in your written quote.' },
    { q: 'How do we evaluate a voice AI pilot?', a: 'Use representative calls and check captured details, language understanding, correct next actions and escalation to a person. Include unclear answers and out-of-scope questions. Review failed calls and CRM updates as well as completed calls; call volume alone is not a qualified-lead result.' },
    { q: 'Can the AI make promises outside our script?', a: 'Agree the approved answers, escalation rules and limits before launch. The agent should identify itself as an AI assistant and hand over when a question requires human judgement. Test these boundaries in the pilot rather than assuming a demonstration covers every situation.' },
    { q: 'What is a voice AI agent?', a: 'A voice AI agent is software that holds a spoken conversation with a caller: it understands what the person says, replies in natural speech, captures information and triggers an action such as a booking or a CRM update.' },
    { q: 'Which languages does the AI voice agent speak?', a: 'English, Hindi, Hinglish (mixed Hindi and English) and Gujarati today. The voice platform also lists Marathi, Tamil, Telugu, Kannada and Malayalam among 40+ languages and regional accents. Before go-live in any language we test your own sample calls, with your customers’ names, places and products.' },
    { q: 'Can it handle Hinglish, when callers mix Hindi and English?', a: 'Yes. Most callers in India mix languages in one sentence, and the agent is set up to understand and reply in mixed Hindi and English. Include mixed-language calls in your pilot.' },
    { q: 'Is an AI calling agent the same as an AI voice agent?', a: 'Yes, the two names describe the same thing: software that holds a spoken phone conversation, captures what the caller says and triggers the next step. "Calling agent" is often used for outbound calls; ours does both inbound and outbound.' },
    { q: 'Is it the same as a voice bot or IVR?', a: 'No. An IVR asks callers to press keys, and a simple voice bot follows a fixed menu. An AI voice agent understands free speech, asks follow-up questions and writes structured answers to your CRM.' },
    { q: 'Does it replace our calling team?', a: 'It takes the repetitive calls: first response, qualification, reminders and confirmations. Your team handles the conversations that need judgement, and calls can be escalated to a person by rule.' },
    { q: 'Does it connect to our CRM?', a: 'Yes. Call summaries, outcomes and lead status can be written to your CRM, ERP, calendar or other business system. Integration depends on the software, available APIs and workflow requirements.' },
    { q: 'How long does implementation take?', a: 'It depends on the scripts, integrations and amount of customisation. A scoped implementation plan is prepared after discovery.' },
    { q: 'Can we hear it before deciding?', a: 'Yes. Schedule a live demo and we will show a conversation for a use case close to yours.' },
  ],
  related: [
    { label: 'Guide: AI voice agent in Hindi, Gujarati and Indian languages', href: '/guides/ai-voice-agent-indian-languages' },
    { label: 'Free WhatsApp link generator', href: '/tools/whatsapp-link-generator' },
    { label: 'Open Voice AI', href: 'https://voice.bizgenix.ai/' },
    { label: 'Guide: Gujarati voice AI agent, cost and a 50-call test', href: '/guides/gujarati-voice-ai-agent' },
    { label: 'Compare CRM, WhatsApp and voice automation costs', href: '/guides/compare-ai-sales-automation-costs' },
    { label: 'All products', href: '/products' },
    { label: 'Bizgenix AI CRM', href: '/products/ai-crm' },
    { label: 'BizChat: WhatsApp automation', href: '/products/bizchat' },
    { label: 'AI automation', href: '/ai-automation' },
    { label: 'Case study: AI sales call analysis', href: '/case-studies/sales-call-analysis' },
  ],
};

export default function VoiceAiPage() {
  return <ServicePage content={content} />;
}
