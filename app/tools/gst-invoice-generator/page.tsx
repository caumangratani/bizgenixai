import type { Metadata } from 'next';
import { pageMeta } from '../../seo';
import ServicePage, { type ServiceContent } from '../../services/ServicePage';
import { toolAppNode } from '../_kit/creator';
import Tool from './Tool';

const path = '/tools/gst-invoice-generator';
const title = 'GST Invoice Generator: Logo, UPI and PDF | Bizgenix AI';
const description = 'Free GST invoice generator for India. Add your logo and UPI QR, split CGST, SGST or IGST, and download a PDF. Saved only on your device.';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  eyebrow: 'Free tool · GST invoice',
  parent: { name: 'Free tools', href: '/tools' },
  schemaType: 'none',
  serviceType: 'GST invoice generator',
  h1: 'GST invoice generator: make a correct tax invoice in two minutes.',
  lead: 'A GST tax invoice must show your GSTIN, a unique number of up to 16 characters, the buyer’s details, HSN or SAC codes, the tax split and the place of supply. Fill the form, add your logo and UPI QR, and download a PDF or Excel copy. Your details are saved only on your device.',
  primaryCta: 'All free tools',
  contactHref: '/tools',
  secondaryCta: { label: 'Quotation maker', href: '/tools/gst-quotation-generator' },
  tool: <Tool />,
  enquiry: {
    title: 'Want invoicing to run from your books?',
    pitch: 'Tell us how you bill today. A reply from Bizgenix AI, no form before the download.',
    buttonLabel: 'Tell us how you bill today',
    prefill: 'I used the GST invoice generator. I bill about __ invoices a month and want help with: ',
  },
  whatTitle: 'What the invoice carries.',
  whatIntro: 'The fields a tax invoice is expected to show, filled from your own firm, customer and items.',
  items: [
    { title: 'Your letterhead', text: 'Logo, signature or stamp, bank account and a UPI QR. The footer stays blank unless you tick it.' },
    { title: 'The tax split', text: 'Same state: CGST and SGST, or UTGST in the Union territories that use it. Another state: IGST. Export under LUT shows the endorsement and no IGST.' },
    { title: 'A number you can trust', text: 'Up to 16 characters, letters, numbers, hyphen and slash. The series moves on from the last number saved on this device, and resets with the financial year.' },
    { title: 'A check before you send', text: 'Missing GSTIN, a short HSN for your turnover band, and a note when e-invoicing may apply. The PDF still downloads.' },
  ],
  processTitle: 'How to use it.',
  steps: [
    { title: 'Load the sample or your firm', text: 'The sample is made up. Save your own name, GSTIN, logo and bank details. They stay in this browser.' },
    { title: 'Add the customer and the items', text: 'HSN or SAC, quantity, rate, discount and GST rate. Place of supply decides the tax split.' },
    { title: 'Read the total in words', text: 'Round-off is optional. The amount in words uses the Indian system: crore, lakh and paise.' },
    { title: 'Download or print', text: 'PDF, Excel or print. A quotation can become the next tax invoice without retyping the lines.' },
  ],
  faqTitle: 'Questions about GST invoices',
  faqs: [
    { q: 'What must a GST invoice contain?', a: 'Rule 46 asks for the supplier’s name, address and GSTIN, a serial number of up to 16 characters, the date, the recipient’s name, address and GSTIN where they have one, HSN or SAC, description, quantity, taxable value, the tax rate and amount, place of supply on an inter-state supply, and a signature. This page is a helper, not a filing.' },
    { q: 'When do I charge IGST instead of CGST and SGST?', a: 'When the place of supply is in a different state from the supplier. The same state is split into CGST and SGST. Chandigarh, Ladakh, Lakshadweep, Andaman and Nicobar Islands, and Dadra and Nagar Haveli and Daman and Diu use UTGST in place of SGST. Delhi, Puducherry and Jammu and Kashmir use SGST.' },
    { q: 'How many HSN digits must I show?', a: 'Four digits when the preceding year’s turnover is up to ₹5 crore, and six digits above that. Up to ₹5 crore, HSN may be omitted on a B2C invoice. Confirm the notification before you rely on a shorter code.' },
    { q: 'Do I need an e-invoice?', a: 'E-invoicing applies if aggregate turnover in any year from 2017-18 exceeded ₹5 crore. This tool does not generate an IRN. Raise that on the e-invoice portal.' },
    { q: 'What is a bill of supply?', a: 'A bill of supply is used for composition dealers and for exempt supplies. It does not show tax columns. It is not a tax invoice.' },
    { q: 'Can I add my own logo and signature?', a: 'Yes. PNG, JPG or SVG, kept on this device. You can also type the signatory’s name.' },
    { q: 'Is my data uploaded?', a: 'No. Numbers and files are saved only on your device. Nothing is uploaded.' },
  ],
  related: [
    { label: 'GST invoice format', href: '/guides/gst-invoice-format' },
    { label: 'Invoice format in Excel', href: '/guides/invoice-format-in-excel' },
    { label: 'Proforma invoice vs tax invoice', href: '/guides/proforma-invoice-vs-tax-invoice' },
    { label: 'Quotation maker', href: '/tools/gst-quotation-generator' },
    { label: 'GST reconciliation tool', href: '/tools/gst-reconciliation' },
    { label: 'GST return due dates', href: '/guides/gst-return-due-dates' },
  ],
  extraJsonLd: [
    toolAppNode({
      path, name: 'GST invoice generator', description,
      applicationCategory: 'FinanceApplication',
      featureList: ['Logo, signature and UPI QR', 'CGST, SGST, UTGST and IGST split', 'PDF, Excel and print', 'Saved only on your device'],
    }),
  ],
};

export default function Page() {
  return <ServicePage content={content} />;
}
