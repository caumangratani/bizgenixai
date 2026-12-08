import type { Metadata } from 'next';
import { pageMeta } from '../../seo';
import ServicePage, { type ServiceContent } from '../../services/ServicePage';
import { toolAppNode } from '../_kit/creator';
import Tool from './Tool';

const path = '/tools/gst-quotation-generator';
const title = 'Quotation Maker: PDF, Excel and GST | Bizgenix AI';
const description = 'Free quotation maker for Indian businesses. Set the price, GST and validity, add your logo, and download a PDF. Turn an accepted quote into a tax invoice.';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  eyebrow: 'Free tool · Quotation',
  parent: { name: 'Free tools', href: '/tools' },
  schemaType: 'none',
  serviceType: 'Quotation maker',
  h1: 'Quotation maker: send a clear quote your customer can accept.',
  lead: 'A quotation says what you will supply, at what price and tax, until when, and on what terms. Fill the form, download a PDF or Excel, and turn the accepted quote into a GST invoice with one click. Nothing leaves your device.',
  primaryCta: 'All free tools',
  contactHref: '/tools',
  secondaryCta: { label: 'GST invoice generator', href: '/tools/gst-invoice-generator' },
  tool: <Tool />,
  enquiry: {
    title: 'Want quotes and orders in one place?',
    pitch: 'Tell us how you quote today. The download is not held back.',
    buttonLabel: 'Tell us how you quote today',
    prefill: 'I used the GST quotation maker. I want help with: ',
  },
  whatTitle: 'What a useful quote shows.',
  whatIntro: 'Price, tax, validity and terms, on your letterhead, with a path to the tax invoice.',
  items: [
    { title: 'The offer, in one page', text: 'Items, HSN or SAC, GST and a valid-until date. A quotation is not a tax invoice and it does not create input tax credit.' },
    { title: 'Your logo and terms', text: 'The same firm profile as the invoice maker: logo, bank, UPI and the terms you actually use.' },
    { title: 'One click to an invoice', text: 'When the customer says yes, the lines move to a tax invoice and the quote number is kept as a reference.' },
    { title: 'A proforma, when you need one', text: 'Switch the document to a proforma invoice for an advance or a shipment, still on this device.' },
  ],
  processTitle: 'How to use it.',
  steps: [
    { title: 'Start from the sample or your firm', text: 'The sample names are made up. Save your firm once. The invoice maker reads the same saved firm.' },
    { title: 'Write the lines and the validity', text: 'Exclusive or inclusive prices, a document discount, and the place of supply so GST is CGST and SGST or IGST.' },
    { title: 'Send the PDF', text: 'Download or print. Nothing is uploaded.' },
    { title: 'Convert when they accept', text: 'Turn into a tax invoice gives the next number in the invoice series and keeps the quotation reference.' },
  ],
  faqTitle: 'Questions about quotations',
  faqs: [
    { q: 'What should a quotation include?', a: 'Who it is for, what you will supply, the quantity and rate, the tax, the total, how long the price holds, and the terms for delivery and payment. Your name and GSTIN belong on it when you are registered.' },
    { q: 'Is a quotation legally binding?', a: 'A quotation is an offer. It becomes a contract only when the other side accepts it on those terms. Take advice before you treat a quote as a contract.' },
    { q: 'How is a quotation different from a proforma and a tax invoice?', a: 'A quotation offers a price. A proforma asks for an advance or supports a shipment and is still not a tax invoice. A tax invoice is the document under rule 46, and input tax credit follows that, not the quote.' },
    { q: 'Can I convert a quote into an invoice?', a: 'Yes. The lines copy across, the invoice takes the next number in its own series, and the quote number stays on the invoice as a reference.' },
    { q: 'Is GST shown on a quotation?', a: 'Yes, when you choose a rate. Showing GST on a quote does not make it a tax invoice.' },
  ],
  related: [
    { label: 'Quotation format', href: '/guides/quotation-format' },
    { label: 'Proforma invoice vs tax invoice', href: '/guides/proforma-invoice-vs-tax-invoice' },
    { label: 'GST invoice generator', href: '/tools/gst-invoice-generator' },
    { label: 'GST invoice format', href: '/guides/gst-invoice-format' },
    { label: 'GST reconciliation tool', href: '/tools/gst-reconciliation' },
  ],
  extraJsonLd: [
    toolAppNode({
      path, name: 'Quotation maker', description,
      applicationCategory: 'FinanceApplication',
      featureList: ['Quotation and proforma', 'GST by place of supply', 'Convert to a tax invoice', 'Saved only on your device'],
    }),
  ],
};

export default function Page() {
  return <ServicePage content={content} />;
}
