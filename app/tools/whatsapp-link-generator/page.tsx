// app/tools/whatsapp-link-generator/page.tsx
import type { Metadata } from 'next';
import { pageMeta } from '../../seo';
import ServicePage, { type ServiceContent } from '../../services/ServicePage';
import { toolAppNode } from '../_kit/creator';
import Tool from './Tool';

// Free tool (SEO desk, 10 Dec 2026). Targets: whatsapp link generator 8,100; create whatsapp link 6,600;
// whatsapp link creator 6,600; whatsapp chat link 3,600; whatsapp direct message link 2,900;
// whatsapp qr code generator 1,300; wa.me link generator 1,000; whatsapp greeting message 880;
// whatsapp business auto reply 720 (Google Ads India via DataForSEO, 10 Dec 2026).
// Runs in the browser. Nothing is stored or sent. Leads to BizChat and WhatsApp automation.

const path = '/tools/whatsapp-link-generator';
const title = 'WhatsApp Link Generator: wa.me Link, QR and Greeting';
const description = 'Free WhatsApp link generator: make a wa.me chat link and QR code with a pre-filled message, plus greeting and away messages in English, Hindi or Gujarati.';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  eyebrow: 'Free tool · WhatsApp link generator',
  parent: { name: 'Free tools', href: '/tools' },
  schemaType: 'none',
  serviceType: 'WhatsApp link generator',
  h1: 'WhatsApp link generator: create a wa.me chat link and QR code.',
  lead: 'Free, no sign-up. Type your WhatsApp number and a message, and get a wa.me link that opens a chat with the message already typed, a QR code to print, and a website button. It also suggests a greeting message, an away message and quick replies in English, Hindi, Hinglish or Gujarati, with one click to polish them in ChatGPT or Claude.',
  primaryCta: 'Automate replies on WhatsApp',
  contactHref: '/contact?intent=product&product=bizchat#contact-form',
  secondaryCta: { label: 'How to create a WhatsApp link', href: '/guides/create-whatsapp-link' },
  tool: <Tool />,
  enquiry: {
    title: 'Getting more WhatsApp messages than your team can answer?',
    pitch: 'BizChat answers on WhatsApp, captures the lead and hands hot ones to your team.',
    buttonLabel: 'Ask about WhatsApp automation',
    prefill: 'I made a WhatsApp link with your free tool. We get about __ WhatsApp messages a day and want help with: ',
  },
  whatTitle: 'What you get.',
  whatIntro: 'Everything runs in your browser. Your number and message are not saved or sent to us.',
  items: [
    { title: 'A wa.me chat link', text: 'https://wa.me/ plus your number in international format, with your message encoded so spaces, ₹ and Hindi or Gujarati text survive.' },
    { title: 'A QR code', text: 'Download PNG for WhatsApp status and print, or SVG for a sharp print on a standee, visiting card or invoice.' },
    { title: 'A website button', text: 'Copy a small “Chat on WhatsApp” button for any website. Paste it before the closing body tag.' },
    { title: 'Greeting and away messages', text: 'Ready messages for WhatsApp Business in four languages, written for enquiries, orders, bookings, support or payments.' },
    { title: 'Quick replies', text: 'Three replies with shortcuts such as /thanks and /details, to save in WhatsApp Business under Quick replies.' },
    { title: 'Improve with AI', text: 'One click sends a ready prompt to ChatGPT or Claude in your own account, to rewrite the messages for your business. The prompt never includes your number.' },
  ],
  processTitle: 'How to use it.',
  steps: [
    { title: 'Enter your number', text: 'Pick the country code and type your WhatsApp number. For India that is 10 digits starting with 6, 7, 8 or 9; leave out the 0 and +91.' },
    { title: 'Write or pick the first message', text: 'Choose your business, the kind of chats you get and a language. The message your customer will send is filled in; edit it as you like.' },
    { title: 'Copy, test and share', text: 'Copy the link, open it once to test, then put the link, QR code or button wherever customers find you.' },
  ],
  faqTitle: 'Questions about WhatsApp links',
  faqs: [
    { q: 'How do I create a WhatsApp link?', a: 'Write https://wa.me/ followed by your full number with country code and no plus sign, spaces or leading zero, for example https://wa.me/919800000000. Add ?text= and a URL-encoded message to pre-fill it. This tool does the encoding for you.' },
    { q: 'Is this WhatsApp link generator free?', a: 'Yes. No sign-up, no login. It runs in your browser and does not store or send your number or message.' },
    { q: 'Does it work with WhatsApp Business?', a: 'Yes. wa.me links work for personal and WhatsApp Business numbers. The greeting and away messages are for the WhatsApp Business app (Business tools → Greeting message, Away message, Quick replies).' },
    { q: 'Can the pre-filled message be in Hindi or Gujarati?', a: 'Yes. The message is URL-encoded, so Hindi, Gujarati and the ₹ sign open correctly in WhatsApp.' },
    { q: 'How do I make a WhatsApp QR code?', a: 'Generate the link here and download the QR code as PNG or SVG. Anyone who scans it lands in a chat with you, with your message typed in.' },
    { q: 'Are the greeting messages written by AI?', a: 'The suggestions come from tested templates in four languages. “Improve with AI” sends a prompt to ChatGPT or Claude so you can rewrite them for your business. Read what comes back before you use it.' },
    { q: 'Can WhatsApp reply to customers automatically?', a: 'The WhatsApp Business app can send one greeting and one away message. For answers to real questions, lead capture and hand-off to your team, use an AI agent on the WhatsApp Business Platform, such as Bizgenix AI BizChat.' },
  ],
  related: [
    { label: 'Guide: how to create a WhatsApp link', href: '/guides/create-whatsapp-link' },
    { label: 'BizChat: WhatsApp automation', href: '/products/bizchat' },
    { label: 'WhatsApp automation for business', href: '/guides/whatsapp-automation-for-business' },
    { label: 'WhatsApp CRM for Indian sales teams', href: '/guides/whatsapp-crm-for-indian-sales-teams' },
    { label: 'AI voice agent', href: '/products/voice-ai' },
    { label: 'All free tools', href: '/tools' },
  ],
  extraJsonLd: [
    toolAppNode({
      path, name: 'WhatsApp link generator', description,
      applicationCategory: 'BusinessApplication',
      featureList: ['wa.me link with pre-filled message', 'QR code as PNG and SVG', 'Website chat button', 'Greeting, away and quick-reply messages in English, Hindi, Hinglish and Gujarati', 'Improve with ChatGPT or Claude', 'Nothing stored or sent'],
    }),
  ],
};

export default function Page() {
  return <ServicePage content={content} />;
}
