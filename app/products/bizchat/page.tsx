import type { Metadata } from 'next';
import { pageMeta } from '../../seo';
import ServicePage, { type ServiceContent } from '../../services/ServicePage';

const title = 'WhatsApp AI Chatbot for Indian SMEs | BizChat by Bizgenix AI';
const description = 'BizChat is a WhatsApp AI chatbot for Indian SMEs: lead replies, follow-ups, payment reminders and support, linked to your CRM. ₹50,000 a year + GST.';

export const metadata: Metadata = pageMeta({ title, description, path: '/products/bizchat' });

const content: ServiceContent = {
  path: '/products/bizchat',
  eyebrow: 'BizChat',
  serviceType: 'BizChat',
  schemaType: 'SoftwareApplication',
  parent: {
    name: 'Products',
    href: '/products',
  },
  h1: 'WhatsApp AI chatbot for Indian SMEs that turns chats into tracked actions.',
  lead: 'BizChat by Bizgenix AI is a WhatsApp AI chatbot for Indian SMEs that replies to leads, follows up, sends payment reminders and handles routine support. The software is ₹50,000 a year + GST; WhatsApp messaging charges are billed separately. It connects messaging with business workflows, so a conversation leads to an owner, a status and a next step.',
  primaryCta: 'Discuss your WhatsApp workflow',
  secondaryCta: {
    label: 'See WhatsApp automation case studies',
    href: '/case-studies',
  },
  whatTitle: 'What BizChat does.',
  whatIntro: 'A WhatsApp chatbot and automation layer for sales, support, collections and internal alerts, subject to your WhatsApp account and template setup.',
  items: [
    { title: 'Lead response and qualification', text: 'New enquiries get an immediate reply and the qualifying questions, so the team starts with the answers.' },
    { title: 'WhatsApp journeys', text: 'Template-based and conversational journeys for nurturing leads after ads, events or website enquiries.' },
    { title: 'Support and FAQs', text: 'Routine customer questions are answered on WhatsApp; the rest are assigned to a person with the history attached.' },
    { title: 'Reminders', text: 'Payment, appointment and document reminders sent on schedule and tracked.' },
    { title: 'Broadcasts and campaigns', text: 'Broadcast and campaign workflows to your approved lists.' },
    { title: 'Assignment, history and integrations', text: 'Team assignment and escalation, conversation history and status tracking, connected to your CRM or spreadsheets.' },
  ],
  extra: {
    title: 'Where businesses use it.',
    intro: 'Common WhatsApp workflows BizChat is set up for.',
    items: [
      { title: 'Lead nurturing', text: 'Follow-up after ads, events and website enquiries.' },
      { title: 'Order updates', text: 'Order status and customer notifications.' },
      { title: 'Collections', text: 'Payment collection reminders.' },
      { title: 'Onboarding', text: 'Document collection and customer onboarding.' },
      { title: 'Internal alerts', text: 'Alerts to employees and managers when something needs attention.' },
      { title: 'Feedback', text: 'Customer feedback and post-service follow-ups.' },
    ],
  },
  proofTitle: 'WhatsApp automation we have built.',
  proofIntro: 'Examples of custom WhatsApp workflows built by Bizgenix AI. These demonstrate implementation experience; they do not mean every workflow is included in the standard BizChat subscription.',
  proof: [
    { label: 'Automated cheque reminder system', slug: 'cheque-reminder-system' },
    { label: 'Dispatch OCR and customer follow-up', slug: 'dispatch-ocr-follow-up' },
    { label: 'Task visibility with WhatsApp automation', slug: 'kishor-pawar-task-visibility' },
    { label: 'Property valuation workflow automation', slug: 'aavkar-valuation-workflow' },
  ],
  processTitle: 'From enquiry to tracked follow-up.',
  steps: [
    { title: 'WhatsApp enquiry', text: 'A customer writes in, or a workflow triggers a message.' },
    { title: 'Automated response and assignment', text: 'The first reply goes out at once and the conversation is assigned to the right person.' },
    { title: 'Tracked follow-up', text: 'Reminders and next steps are sent and recorded until the matter is closed.' },
  ],
  faqs: [
    { q: 'How much does BizChat cost?', a: 'The annual BizChat software subscription is ₹50,000 + GST. Messaging usage and any separately agreed implementation, integration or support charges should be itemised in the quote. Ask for the current applicable messaging rates for your account and use case before launch.' },
    { q: 'What should we test before launching a WhatsApp workflow?', a: 'Test an incoming enquiry, team assignment, a follow-up, an unanswered question and a request to stop messages. Confirm that a person can take over with conversation history and that failed messages are visible to the team. Use an agreed sample before expanding the workflow.' },
    { q: 'What is WhatsApp automation?', a: 'WhatsApp automation sends and answers business messages by rule instead of by hand: replies to new enquiries, reminders, order updates and follow-ups, with each conversation recorded against a customer and an owner.' },
    { q: 'Can BizChat automate WhatsApp follow-ups?', a: 'Yes. It supports structured reminders, lead journeys, customer updates and workflow-triggered messages, subject to the WhatsApp account and template setup.' },
    { q: 'Do we need the WhatsApp Business API?', a: 'Automated journeys, templates and broadcasts run on a WhatsApp Business account set up for API use. We confirm the account and template requirements with you before the build.' },
    { q: 'Does it connect to our CRM or Google Sheets?', a: 'Yes. BizChat has CRM and spreadsheet integrations. Integration depends on the software, available APIs and workflow requirements.' },
    { q: 'Can several team members handle the same number?', a: 'Yes. Conversations can be assigned to team members and escalated, with the history visible to whoever picks them up.' },
    { q: 'Can we start with one workflow?', a: 'Yes. Many businesses begin with one use case, such as payment reminders or lead response, and expand after it proves its value.' },
  ],
  related: [
    { label: 'Compare CRM, WhatsApp and voice automation costs', href: '/guides/compare-ai-sales-automation-costs' },
    { label: 'All products', href: '/products' },
    { label: 'Bizgenix AI CRM', href: '/products/ai-crm' },
    { label: 'Voice AI', href: '/products/voice-ai' },
    { label: 'AI automation', href: '/ai-automation' },
    { label: 'Read: Hire or automate? The 5-V test', href: '/blog/hire-or-automate-5v-test' },
  ],
};

export default function BizChatPage() {
  return <ServicePage content={content} />;
}
