import type { Metadata } from 'next';
import { pageMeta } from '../../../seo';
import ServicePage, { type ServiceContent } from '../../../services/ServicePage';
import { toolAppNode } from '../../_kit/creator';
import Tool from './Tool';

const path = '/tools/ai-prompt-generator';
const title = 'AI Prompt Generator for Owners and CAs | Bizgenix AI';
const description = 'Free AI prompt generator, no sign-up. Pick a role, a task and a tone, then copy a prompt for ChatGPT, Claude or Gemini. No model call from this page.';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  tone: 'forest',
  eyebrow: 'Free tool · no sign-up',
  parent: { name: 'Free tools', href: '/tools' },
  schemaType: 'none',
  serviceType: 'AI prompt generator',
  h1: 'Free AI prompt generator for business owners and CAs.',
  lead: 'Pick the role, the task and the tone, then add the facts you already have. You get a prompt you can paste into ChatGPT, Claude or Gemini. The page does not call a model, and it tells you not to paste a PAN, Aadhaar or bank account number.',
  primaryCta: 'All free tools',
  contactHref: '/tools',
  secondaryCta: { label: 'Prompts for CAs', href: '/guides/ai-prompts-for-chartered-accountants' },
  tool: <Tool />,
  enquiry: {
    title: 'Want prompts that match your firm?',
    pitch: 'Tell us the jobs you repeat each week. We will reply about a set your team can reuse.',
    buttonLabel: 'Ask about prompts',
    prefill: 'I used the AI prompt generator. I want help with: ',
  },
  whatTitle: 'What you copy.',
  whatIntro: 'One prompt for each of ChatGPT, Claude and Gemini, filled with your own facts.',
  items: [
    { title: 'A job, not a blank box', text: 'GST notice reply, MIS commentary, payment reminder, Tally month-end, a payslip explanation, a client note, an Excel formula, or a lender paragraph.' },
    { title: 'Your tone', text: 'Plain, formal, a short WhatsApp message, or firm but polite.' },
    { title: 'A check at the end', text: 'Every prompt asks for three things a person must confirm, and it writes [CHECK] where you left a fact blank.' },
    { title: 'No model call', text: 'Copy, then open the tool you already pay for. This page does not send the text anywhere.' },
  ],
  processTitle: 'How to use it.',
  steps: [
    { title: 'Choose the task', text: 'The fields change with the job. A payment reminder asks for the invoice. A notice reply asks for the section and the period.' },
    { title: 'Leave out identity numbers', text: 'Do not type a PAN, Aadhaar, GSTIN or a full account number. Say “the vendor” or “the employee” instead.' },
    { title: 'Copy the prompt', text: 'There is a copy button for ChatGPT, Claude and Gemini. The wording is slightly different. The facts are the same.' },
    { title: 'Read the draft', text: 'The line on the page stays: AI drafts. You check the numbers and the law before you use it.' },
  ],
  faqTitle: 'Questions about the prompt generator',
  faqs: [
    { q: 'Is this AI prompt generator free?', a: 'Yes. It runs in the browser with no sign-up. Copying a prompt does not open an account on this site.' },
    { q: 'Does it work for ChatGPT, Claude and Gemini?', a: 'Yes. You get three prompts from the same facts. You paste each one into the product you use. This page does not connect to those products.' },
    { q: 'Is my text uploaded?', a: 'No. Your numbers and files are saved only on your device. Nothing is uploaded, and nothing is sent to a model from this page.' },
    { q: 'Can I use it for a GST notice?', a: 'You can draft a reply from the facts you type. It is a starting point. A person who knows the notice still checks the section, the period and the tax.' },
    { q: 'What should I never paste?', a: 'A PAN, Aadhaar, GSTIN, UAN or a full bank account number. The prompt itself tells the model not to ask for them.' },
  ],
  related: [
    { label: 'AI prompts for chartered accountants', href: '/guides/ai-prompts-for-chartered-accountants' },
    { label: 'AI for Excel', href: '/guides/ai-for-excel' },
    { label: 'AI prompt library', href: '/resources/ai-prompt-library-for-business' },
    { label: 'Amount in words', href: '/tools/amount-in-words-converter' },
    { label: 'All free tools', href: '/tools' },
  ],
  extraJsonLd: [toolAppNode({
    path, name: 'AI prompt generator for business and CAs', description,
    applicationCategory: 'BusinessApplication',
    featureList: ['Role, task and tone', 'Prompts for ChatGPT, Claude and Gemini', 'No model call', 'Saved only on your device'],
  })],
};

export default function Page() {
  return <ServicePage content={content} />;
}
