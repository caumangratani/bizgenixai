import type { Metadata } from 'next';
import { pageMeta, SITE_URL } from '../../seo';
import ServicePage, { type ServiceContent } from '../../services/ServicePage';
import Tool from './Tool';

// Free tool: GSTR-2B vs purchase register reconciliation. Runs in the browser; files are saved only on the visitor's device.
// Research and sources: seo-aeo/GST-RECONCILIATION-RESEARCH-2026-12-08.md (desk vault). Facts checked against
// tutorial.gst.gov.in, cbic-gst.gov.in and GSTN advisories on 8 Dec 2026. No prices, no outside statistics.

const path = '/tools/gst-reconciliation';
const title = 'GST Reconciliation Tool: GSTR-2B vs Purchase Register (Free)';
const description = 'Free GST reconciliation tool: match your GSTR-2B Excel or JSON with your Tally purchase register, see ITC at risk and download an Excel report.';

export const metadata: Metadata = pageMeta({ title, description, path });

const content: ServiceContent = {
  path,
  eyebrow: 'Free tool · GST reconciliation',
  parent: { name: 'Free tools', href: '/tools' },
  schemaType: 'none',
  serviceType: 'GST reconciliation tool',
  h1: 'GST reconciliation tool: match your GSTR-2B with your purchase register.',
  lead: 'GST reconciliation means checking that every purchase bill in your books appears in your GSTR-2B with the same supplier GSTIN, invoice number and tax, because you can claim input tax credit only on what your GSTR-2B shows. Drop your GSTR-2B and your purchase register below to see what matches, what is missing on either side and how much ITC is at risk.',
  primaryCta: 'Talk to Bizgenix AI',
  contactHref: '/contact?intent=custom#contact-form',
  secondaryCta: { label: 'All free tools', href: '/tools' },
  tool: <Tool />,
  whatTitle: 'What the tool checks.',
  whatIntro: 'Every row lands in one of eight tabs, with a line on what to check.',
  items: [
    { title: 'Matched', text: 'Same supplier GSTIN, invoice and values within your tolerance. Invoice numbers written differently ("INV/26-27/0102" and "102") still match.' },
    { title: 'Partial match', text: 'Same bill, but the taxable value, a tax head, the date or the invoice number differs. The difference is shown head by head.' },
    { title: 'In books, not in 2B', text: 'You booked it, the supplier has not reported it. This ITC cannot be claimed until it appears in your GSTR-2B.' },
    { title: 'In 2B, not in books', text: 'The supplier reported it, you have not booked it. Book it if it is genuine; reject it in IMS if it is not yours.' },
    { title: 'Duplicates, wrong GSTIN, wrong period', text: 'Bills entered twice, GSTINs that fail the check digit or differ from the supplier\'s, and bills booked in a different month from the one reported.' },
    { title: 'ITC not available', text: 'Rows the GSTR-2B itself marks as ITC not available, for example after the section 16(4) time limit.' },
  ],
  processTitle: 'How to reconcile in four steps.',
  steps: [
    { title: 'Download your GSTR-2B', text: 'On gst.gov.in: Services > Returns > Returns Dashboard, pick the period, then GSTR-2B > Download Excel (or JSON). It is generated on the 14th of the next month.' },
    { title: 'Export your purchase register', text: 'In TallyPrime: Display More Reports > Account Books > Purchase Register for the month. Make sure the supplier invoice number, supplier invoice date and party GSTIN are shown, then export with Alt+E.' },
    { title: 'Drop both files and check the columns', text: 'The tool reads the portal\'s two-row header itself and guesses your register\'s columns. Fix any wrong guess and set your rupee tolerance.' },
    { title: 'Act on the tabs, then download', text: 'Chase suppliers for bills missing in 2B, book or reject what is missing in books, fix wrong GSTINs, and keep the Excel report with your return working.' },
  ],
  faqTitle: 'Questions about GST reconciliation',
  faqs: [
    { q: 'What is GST reconciliation?', a: 'It is matching the GST figures in your books with the figures on the GST portal. The most common check is GSTR-2B against the purchase register, because since 1 January 2022 input tax credit can be claimed only on invoices that the supplier has reported and that appear in your GSTR-2B (section 16(2)(aa) of the CGST Act and rule 36(4)).' },
    { q: 'Is my data uploaded anywhere?', a: 'No. The files are read inside this browser tab and saved only on your device. Nothing is sent to Bizgenix AI or anyone else, and closing the tab clears it.' },
    { q: 'Which GSTR-2B file should I use, Excel or JSON?', a: 'Either. Both come from Returns > GSTR-2B on the GST portal. The tool reads the B2B, B2BA, B2B-CDNR and B2B-CDNRA sheets or sections, and lists the other sheets without matching them.' },
    { q: 'How does the tool match invoice numbers written differently?', a: 'First it looks for the same GSTIN and the same invoice number after removing spaces and symbols. Then it ignores financial-year tokens such as 26-27, prefixes and leading zeros, but only when one candidate is left. Last, it pairs bills of the same supplier with the same amount and date, and flags them for you to confirm.' },
    { q: 'What tolerance should I use?', a: 'One rupee per tax head covers most rounding. Use more only where a supplier is known to round differently. A difference above the tolerance is shown as a partial match, head by head.' },
    { q: 'Should I reconcile with GSTR-2A or GSTR-2B?', a: 'Use GSTR-2B for claiming ITC in GSTR-3B: it is a fixed statement for each period, generated on the 14th of the next month. GSTR-2A keeps changing as suppliers file, so it is useful for tracking late bills, not for the monthly claim.' },
    { q: 'Does this replace my accountant or the GST portal?', a: 'No. It is a helper for checking records. The returns filed on the GST portal and the law are the authority. Confirm each difference with the invoice, the supplier and your tax adviser before you change a return.' },
  ],
  related: [
    { label: 'GSTR-2B vs purchase register: step-by-step guide', href: '/guides/gstr-2b-vs-purchase-register-reconciliation' },
    { label: 'GST reconciliation format in Excel', href: '/guides/gst-reconciliation-format-excel' },
    { label: 'Invoice Management System (IMS) explained', href: '/guides/invoice-management-system-ims-gst' },
    { label: 'GSTR-1 vs GSTR-3B reconciliation', href: '/guides/gstr-1-vs-gstr-3b-reconciliation' },
    { label: 'ITC mismatch checklist', href: '/guides/itc-mismatch-checklist' },
    { label: 'Monthly MIS report format', href: '/guides/monthly-mis-report-format' },
    { label: 'GST calculator', href: '/tools/gst-calculator' },
  ],
  extraJsonLd: [
    {
      '@type': 'WebApplication',
      name: 'GST Reconciliation Tool (GSTR-2B vs purchase register)',
      url: `${SITE_URL}${path}`,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Any (web browser)',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR' },
      description,
      featureList: [
        'Reads the GSTR-2B Excel or JSON from the GST portal',
        'Reads a TallyPrime purchase register export, Excel or CSV, with column mapping',
        'Invoice number matching that ignores financial-year tokens, prefixes and leading zeros',
        'Rupee and percentage tolerance per tax head',
        'Eight result tabs with ITC at risk totals',
        'Excel report download',
        'Files are saved only on your device',
      ],
      author: { '@id': `${SITE_URL}/#founder` },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

export default function GstReconciliationPage() {
  return <ServicePage content={content} />;
}
