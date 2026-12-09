import type { Metadata } from 'next';
import { pageMeta } from '../seo';
import ServicePage, { type ServiceContent } from '../services/ServicePage';

// Corporate AI training, Gujarat (Claude, release 11, 6 Dec 2026). Facts from /corporate-ai-training and FACTS.md:
// 2,100+ trained physically in two years, Kalamandir Jewellers Surat 150, CMAI Mumbai 700+, full day ₹1,40,000 + GST.
// Half-day fees are not ruled: do not publish them.

const title = 'Corporate AI Training in Gujarat: Gujarati and Hindi';
const description = 'In-house corporate AI training for company teams in Ahmedabad, Surat, Vadodara, Rajkot and across Gujarat, led by Dr. CA Umang Ratani. Full day ₹1,40,000 + GST.';

export const metadata: Metadata = pageMeta({ title, description, path: '/corporate-ai-training-gujarat' });

const content: ServiceContent = {
  path: '/corporate-ai-training-gujarat',
  eyebrow: 'Corporate AI training in Gujarat',
  serviceType: 'Corporate AI training and AI workshops for teams',
  areaServedState: 'Gujarat',
  contactHref: '/contact?intent=training#contact-form',
  secondaryCta: { label: 'See the full training page', href: '/corporate-ai-training' },
  h1: 'Corporate AI training in Gujarat, at your office, in the language your team works in.',
  lead: 'Bizgenix AI runs in-house corporate AI training for company teams across Gujarat, led by founder Dr. CA Umang Ratani, who has trained 2,100+ people on AI physically in the last two years. Sessions are delivered in Gujarati, Hindi or English at your office or factory, and each team practises on its own sales, accounts, HR and operations work. A full-day workshop is ₹1,40,000 + GST.',
  primaryCta: 'Plan training for your team',
  whatTitle: 'What your team does in the room.',
  whatIntro: 'No theory day. People work on their own tasks with their own documents.',
  items: [
    { title: 'Owners and leadership', text: 'Where AI pays back first in your business, and the decisions to take on tools, data and policy.' },
    { title: 'Sales and marketing', text: 'Enquiry replies, quotations, follow-up messages and catalogue content, written faster and checked by a person.' },
    { title: 'Accounts and finance', text: 'Reading Tally exports, reconciliations, payment reminders and MIS notes, with rules on what data may go into which tool.' },
    { title: 'HR and admin', text: 'Job descriptions, screening notes, policy drafts and letters, with privacy rules for employee data.' },
    { title: 'Operations and production', text: 'Daily reports, checklists, vendor emails and SOP drafts from what the team already knows.' },
    { title: 'A 30-day plan', text: 'Each participant leaves with ready prompts for their role and three quick wins to finish in 30 days.' },
  ],
  extra: {
    title: 'Why companies in Gujarat choose an in-house session.',
    intro: 'A public course teaches AI. An in-house day changes how your own work gets done.',
    items: [
      { title: 'Taught in Gujarati where it helps', text: 'Supervisors, accountants and sales staff learn faster when examples and questions are in their own language.' },
      { title: 'Your documents, not sample ones', text: 'The exercises use your price lists, ledgers, enquiries and reports, with safe sample data where needed.' },
      { title: 'At your unit', text: 'We travel to your office or factory, so a full department can attend without losing a second day to travel.' },
    ],
  },
  press: true,
  proofTitle: 'Sessions our founder has led.',
  proofIntro: 'Rooms in Gujarat first: our workshops in Ahmedabad, Vadodara and Surat, then company days and industry forums.',
  proof: [
    { label: 'Scale With AI, Ahmedabad, 31 October 2026, Hyatt Ahmedabad', href: '/scale-with-ai/ahmedabad-october-2026' },
    { label: 'Scale With AI, Vadodara, 22 August 2026, Hyatt Place Vadodara', href: '/scale-with-ai/vadodara-august-2026' },
    { label: 'Scale With AI, Surat, 28 February 2026', href: '/scale-with-ai/surat-february-2026' },
    { label: 'Corporate AI training: rooms we have trained in', href: '/corporate-ai-training' },
    { label: 'AI trainer in Ahmedabad', href: '/ai-trainer-ahmedabad' },
    { label: 'AI trainer in India: Dr. CA Umang Ratani', href: '/ai-trainer-india' },
    { label: 'Watch Umang teach: video library', href: '/videos' },
  ],
  processTitle: 'How a training day is planned.',
  steps: [
    { title: 'A planning call', text: 'Who will attend, what they do each day, which tools are approved and what language suits the room.' },
    { title: 'Exercises built on your work', text: 'We prepare tasks from each department’s real work and agree what success looks like.' },
    { title: 'The day, then a review', text: 'A hands-on day at your premises, followed by each person’s 30-day plan and a check on what was adopted.' },
  ],
  faqs: [
    { q: 'Who provides corporate AI training in Gujarat?', a: 'Bizgenix AI, based in Ahmedabad, runs in-house corporate AI training for company teams across Gujarat. Sessions are led by founder Dr. CA Umang Ratani, who has trained 2,100+ people on AI physically in the last two years.' },
    { q: 'Is the training available in Gujarati?', a: 'Yes. Sessions are delivered in Gujarati, Hindi or English, or a mix, depending on the room.' },
    { q: 'What does a corporate AI workshop cost?', a: 'A full-day workshop for a company team is ₹1,40,000 + GST. Travel outside Ahmedabad is discussed at the planning stage.' },
    { q: 'Which cities do you cover?', a: 'Ahmedabad, Gandhinagar, Surat, Vadodara, Rajkot and other cities across Gujarat, at your office or factory. Online and hybrid sessions are also available.' },
    { q: 'Have you trained teams in Gujarat before?', a: 'Yes. Sessions include a corporate AI day for 150 participants at Kalamandir Jewellers, Surat, and a corporate AI enablement workshop at GIFT City.' },
    { q: 'Do you also run public AI workshops in Gujarat?', a: 'Yes. Scale With AI, our one-day programme for business owners, has been held in Surat, Vadodara and Ahmedabad, as well as Mumbai.' },
    { q: 'Does our team need a technical background?', a: 'No. The training is for owners, managers and staff in sales, accounts, HR and operations. If they can use WhatsApp and Excel, they can follow the day.' },
    { q: 'Is our company data safe during the exercises?', a: 'The session covers what staff may put into which AI tool. Exercises use safe sample data wherever client or employee information is involved.' },
  ],
  guides: { links: [
    { label: 'Corporate AI training: a buyer checklist', href: '/guides/evaluate-corporate-ai-training' },
    { label: 'One-day AI workshop for business owners', href: '/guides/one-day-ai-workshop-for-business-owners' },
    { label: 'Safe AI for teams: a data traffic light', href: '/guides/safe-ai-for-teams-dpdp' },
  ] },
  related: [
    { label: 'AI training in Gujarati for small businesses', href: '/guides/ai-training-in-gujarati-for-small-businesses' },
    { label: 'Corporate AI training in India', href: '/corporate-ai-training' },
    { label: 'AI training and workshops', href: '/courses' },
    { label: 'Scale With AI events', href: '/scale-with-ai' },
    { label: 'AI solutions company in Gujarat', href: '/ai-solutions-company-gujarat' },
    { label: 'Plan a corporate AI training programme', href: '/guides/corporate-ai-training-plan' },
    { label: 'Free tool: AI readiness score', href: '/tools/ai-readiness-score' },
  ],
};

export default function CorporateAiTrainingGujaratPage() {
  return <ServicePage content={content} />;
}
