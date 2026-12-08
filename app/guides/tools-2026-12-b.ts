// Batch B guides: GST invoices, quotations and HR letters. Facts follow SOURCES-SEVEN, checked 8 Dec 2026.
import type { Guide } from './content';

const note = '<p><em>Checked against the sources named in each section on 8 December 2026. This is general guidance, not tax or legal advice. Confirm the rule that applies to you before you issue the document.</em></p>';

const toolNext = (href: string, label: string, text: string): Guide['next'] => ({
  eyebrow: 'FREE TOOL',
  title: text,
  text: 'It runs in your browser. Your figures and files are saved only on your device.',
  primary: { label, href },
  secondary: { label: 'All free tools', href: '/tools' },
});

export const tools2026BatchBGuides: Guide[] = [
  {
    slug: 'gst-invoice-format',
    title: 'GST Invoice Format: Rule 46 Fields',
    h1: 'GST invoice format: every field rule 46 asks for, with a filled sample',
    description: 'What a GST tax invoice must show under rule 46: number, GSTIN, HSN, tax split, place of supply, copies and signature, with a sample.',
    answer: 'A tax invoice under CGST rule 46 shows the supplier’s name, address and GSTIN, a serial number of up to 16 characters, the date, the recipient, HSN or SAC, the taxable value, the tax, and the place of supply when the supply is inter-state. It is signed.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 8, byFounder: true,
    tags: ['GST', 'Invoice', 'Rule 46'],
    html: `<h2>The fields, in plain words</h2>
<p>Rule 46 lists what a tax invoice contains. Read them as a checklist, not as a design.</p>
<ul>
<li>Supplier name, address and GSTIN.</li>
<li>A serial number of up to 16 characters, using letters, numbers, “-” and “/”, unique for the financial year.</li>
<li>Date of issue.</li>
<li>Recipient name, address and GSTIN or UIN if they are registered.</li>
<li>If the recipient is unregistered and the taxable value is ₹50,000 or more: name, address, delivery address, and the state name and code.</li>
<li>HSN or SAC, description, quantity and unit.</li>
<li>Total value, taxable value after discount, and the rate and amount of CGST, SGST, IGST, UTGST and cess, as applicable.</li>
<li>Place of supply, with the state name, on an inter-state supply.</li>
<li>Delivery address if it differs.</li>
<li>Whether tax is payable on reverse charge.</li>
<li>Signature or digital signature.</li>
</ul>
<p>Where e-invoicing applies and this invoice is not e-invoiced, the declaration that rule 46 asks for still belongs on the invoice. This guide does not generate an IRN.</p>
<h2>B2B and B2C</h2>
<p>A registered buyer’s GSTIN goes on the invoice. An unregistered buyer does not have one. The ₹50,000 address rule above is for the unregistered case. HSN digits are a separate rule: four digits when the preceding year’s turnover is up to ₹5 crore, six digits above that. Up to ₹5 crore, HSN may be omitted on a B2C invoice. Confirm Notification 78/2020 before you drop a code.</p>
<h2>Copies and signature</h2>
<p>For goods, rule 48 asks for three copies: original for the recipient, duplicate for the transporter, triplicate for the supplier. For services, two copies: original for the recipient and duplicate for the supplier. The invoice is signed, on paper or digitally.</p>
<h2>A filled sample, made up</h2>
<p><strong>Sample Traders Pvt Ltd, Ahmedabad, GSTIN 24AAACB1234C1ZL.</strong> These names are invented. Invoice BGX/26-27/0042, dated 8 December 2026, to a buyer in Gujarat. Two lines: cotton shirting, 10 metres at ₹1,250 with a 5% line discount and 18% GST, and notebooks, 2 packs at ₹4,999 with 5% GST. Because both states are Gujarat, the tax splits into CGST and SGST. The total before round-off is ₹24,510.40. Round-off of −₹0.40 makes ₹24,510 payable. Amount in words: Rupees Twenty-Four Thousand Five Hundred Ten Only.</p>
<p>The same lines billed to Maharashtra would show IGST instead, and the same total. Build it in the <a href="/tools/gst-invoice-generator">GST invoice generator</a>. Match outward supplies before you file, using <a href="/guides/gstr-1-vs-gstr-3b-reconciliation">GSTR-1 vs GSTR-3B</a> and the <a href="/tools/gst-reconciliation">GST reconciliation tool</a>.</p>
<h2>E-invoice, in one paragraph</h2>
<p>E-invoicing applies if aggregate turnover in any year from 2017-18 exceeded ₹5 crore. This page does not create an IRN. A business above ₹10 crore also has a 30-day reporting window from 1 April 2025. Please read the portal advisory before you treat an old invoice as acceptable.</p>
<p>Related: <a href="/guides/invoice-format-in-excel">invoice format in Excel</a>, <a href="/guides/proforma-invoice-vs-tax-invoice">proforma vs tax invoice</a>, <a href="/guides/quotation-format">quotation format</a>, <a href="/tools/receivables-aging">receivables</a> and <a href="/guides/monthly-mis-report-format">the monthly MIS</a>.</p>
${note}`,
    faqs: [
      ['What is the character limit for a GST invoice number?', '16 characters. Letters, numbers, hyphen and slash. It must be unique for the financial year.'],
      ['When is the buyer’s address compulsory?', 'For an unregistered recipient, name, address, delivery address and state are required when the taxable value is ₹50,000 or more.'],
      ['How many copies does a goods invoice need?', 'Three: original for the recipient, duplicate for the transporter, triplicate for the supplier.'],
      ['Does this format include an IRN?', 'No. If e-invoicing applies to you, the IRN comes from the e-invoice portal, not from a spreadsheet or this generator.'],
    ],
    next: toolNext('/tools/gst-invoice-generator', 'Open the GST invoice generator', 'Make the invoice on your letterhead and download a PDF.'),
  },
  {
    slug: 'invoice-format-in-excel',
    title: 'Invoice Format in Excel and PDF',
    h1: 'Invoice format in Excel and PDF for an Indian business',
    description: 'When a spreadsheet invoice is enough, which columns to keep, how the tax split and amount in words are worked, and when to move to a generator.',
    answer: 'An Excel invoice is enough when you raise a few bills and you can keep the number series yourself. The sheet needs the rule 46 fields, a tax split that follows the place of supply, and the total in words. A generator is worth it when the logo, the UPI QR and the next number should not be retyped.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['Invoice', 'Excel', 'PDF'],
    html: `<h2>When Excel is enough</h2>
<p>A trader who raises a handful of bills a month can live in a workbook, if the number never repeats and the tax maths is checked. The moment two people edit the same file, or the logo and bank details are pasted in by hand each time, the sheet starts to drift.</p>
<h2>Columns worth keeping</h2>
<div class="tableWrap"><table><thead><tr><th>Column</th><th>What it holds</th></tr></thead><tbody>
<tr><td>Description</td><td>What the buyer is paying for</td></tr>
<tr><td>HSN or SAC</td><td>4 digits up to ₹5 crore turnover, 6 above</td></tr>
<tr><td>Qty and unit</td><td>The unit code you actually stock</td></tr>
<tr><td>Rate and discount</td><td>Line discount before tax</td></tr>
<tr><td>Taxable value</td><td>Quantity times rate, minus discount</td></tr>
<tr><td>CGST, SGST or IGST</td><td>Split by place of supply, not by habit</td></tr>
<tr><td>Total</td><td>Taxable value plus tax, then round-off if you use it</td></tr>
</tbody></table></div>
<h2>Tax split and amount in words</h2>
<p>Same state: half the tax is CGST and half is SGST. If the tax has an odd paisa, CGST takes the extra paisa so the two halves still add up. Another state: the whole tax is IGST. Union territories without a legislature use UTGST instead of SGST. Delhi, Puducherry and Jammu and Kashmir use SGST.</p>
<p>Amount in words uses crore and lakh. ₹1,23,45,678.50 is “Rupees One Crore Twenty-Three Lakh Forty-Five Thousand Six Hundred Seventy-Eight and Fifty Paise Only”. Zero is “Rupees Zero Only”.</p>
<h2>Why a generator</h2>
<p>The <a href="/tools/gst-invoice-generator">GST invoice generator</a> keeps the firm, the customer and the next number on your device, places a UPI QR on the PDF, and also downloads an Excel file with an invoice sheet and a line sheet. The PDF is what you send. The Excel is what you keep. Neither file is uploaded.</p>
<p>After the bill is out, the open amount belongs in <a href="/guides/recover-pending-payments-from-dealers">the weekly collection routine</a> and, if it ages, in <a href="/tools/late-payment-interest">late-payment interest</a>. The month’s outward supplies still have to match <a href="/guides/gstr-1-vs-gstr-3b-reconciliation">GSTR-1 and GSTR-3B</a>.</p>
${note}`,
    faqs: [
      ['Can I raise a GST invoice only in Excel?', 'Yes, if every rule 46 field is on it and the number is unique for the year. The file format is not prescribed. The contents are.'],
      ['Should the Excel file show paise?', 'Yes. Round each line’s tax to two decimals, then decide whether the grand total is rounded to the nearest rupee. Show the round-off as its own line.'],
      ['Where does the amount in words come from?', 'From the amount payable, in the Indian system for rupees. A USD export invoice uses dollars and cents.'],
    ],
    next: toolNext('/tools/gst-invoice-generator', 'Open the GST invoice generator', 'Download the same invoice as a PDF and as Excel.'),
  },
  {
    slug: 'quotation-format',
    title: 'Quotation Format for a Clear Offer',
    h1: 'Quotation format: what to include so a customer can say yes',
    description: 'What a business quotation should show: items, tax, validity and terms, how it differs for goods and services, and how it becomes an invoice.',
    answer: 'A quotation states what you will supply, at what price and tax, until which date, and on what terms. It is an offer. It is not a tax invoice, and the buyer cannot claim input tax credit on it.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['Quotation', 'GST', 'Sales'],
    html: `<h2>The parts of a quote</h2>
<ul>
<li>Who it is for, and your own name and GSTIN.</li>
<li>A quote number and a date.</li>
<li>Each item: description, quantity, rate, HSN or SAC, and the GST rate.</li>
<li>The total, in figures and in words.</li>
<li>A valid-until date.</li>
<li>Delivery, payment and any exclusion, written in plain sentences.</li>
</ul>
<h2>Validity and terms</h2>
<p>A price without a date is an argument waiting to happen. Write the last date the price holds, and what happens to freight, installation or a change in the GST rate. Keep the sentences short enough that a buyer can forward them.</p>
<h2>Goods and services</h2>
<p>Goods need a unit and, if you will ship them, a delivery line. Services need a description of the work and whether expenses are extra. GST is shown in both cases when you are registered. Showing GST does not turn the quote into a tax invoice.</p>
<h2>Follow-up, without pressure</h2>
<p>Send the quote the day you make it. A short note on day three and day seven is enough if they go quiet. The <a href="/tools/gst-quotation-generator">quotation maker</a> keeps the lines so you are not retyping them for the reminder.</p>
<h2>When they accept</h2>
<p>Copy the lines into a tax invoice, give that invoice the next number in its own series, and put the quote number on it as a reference. A proforma sits in between when you need an advance or a shipment paper. The differences are in <a href="/guides/proforma-invoice-vs-tax-invoice">proforma vs tax invoice</a>. The tax invoice itself is described in <a href="/guides/gst-invoice-format">the GST invoice format</a>.</p>
<p>Collections after the invoice go through <a href="/guides/recover-pending-payments-from-dealers">the dealer collection routine</a> and the <a href="/guides/monthly-mis-report-format">monthly MIS</a>.</p>
${note}`,
    faqs: [
      ['Is a quotation a tax invoice?', 'No. It is an offer. Input tax credit follows a tax invoice, not a quotation.'],
      ['Should GST be on the quote?', 'Show the rate and the amount when you are registered, so the buyer sees the total they will pay. That display does not make the document a tax invoice.'],
      ['How long should a quote stay open?', 'Write the date. Many businesses use 7 or 15 days. The date is your choice, not a section of the GST law.'],
    ],
    next: toolNext('/tools/gst-quotation-generator', 'Open the quotation maker', 'Send a quote with your logo, then turn it into an invoice.'),
  },
  {
    slug: 'proforma-invoice-vs-tax-invoice',
    title: 'Proforma, Quotation or Tax Invoice',
    h1: 'Proforma invoice vs quotation vs tax invoice: which document when',
    description: 'How a quotation, a proforma invoice, a tax invoice, a bill of supply and a credit note differ, and which one can support input tax credit.',
    answer: 'A quotation offers a price. A proforma supports an advance or a shipment and is still not a tax invoice. A tax invoice under rule 46 is the document for the supply, and input tax credit follows that. A bill of supply is for composition or exempt supplies and shows no tax.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['Proforma', 'Tax invoice', 'GST'],
    html: `<h2>Three documents, three jobs</h2>
<div class="tableWrap"><table><thead><tr><th>Document</th><th>Job</th><th>Input tax credit</th></tr></thead><tbody>
<tr><td>Quotation</td><td>Offer a price and terms, with a validity date</td><td>No</td></tr>
<tr><td>Proforma invoice</td><td>Ask for an advance, or support a shipment, before or without the tax invoice</td><td>No</td></tr>
<tr><td>Tax invoice</td><td>Record the taxable supply under rule 46</td><td>Yes, when the law allows it</td></tr>
<tr><td>Bill of supply</td><td>Composition dealer, or exempt supplies</td><td>No tax is charged</td></tr>
<tr><td>Credit note or debit note</td><td>Reduce or increase the value of an earlier tax invoice</td><td>Follows the original supply</td></tr>
</tbody></table></div>
<p>GST law does not prescribe a format for a quotation or a proforma. It does prescribe the tax invoice. Treat the first two as your own commercial papers. Treat the tax invoice as the statutory one.</p>
<h2>Advance payments</h2>
<p>A proforma can ask for the advance and show how GST will be worked when you raise the tax invoice. The tax invoice, not the proforma, is what your buyer’s accountant will look for. If the supply is later cancelled or the value changes, a credit note or a debit note refers back to that tax invoice’s number and date.</p>
<h2>Export and SEZ</h2>
<p>An export invoice carries the destination country and one of the two endorsements: supply meant for export under bond or letter of undertaking without payment of integrated tax, or supply with payment of integrated tax. A supply to an SEZ for authorised operations uses the SEZ form of that endorsement. Confirm the exact line against rule 46 before you print a batch of them.</p>
<h2>Which tool</h2>
<p>Make the quote in the <a href="/tools/gst-quotation-generator">quotation maker</a> and the tax invoice, bill of supply, proforma, export invoice or credit note in the <a href="/tools/gst-invoice-generator">GST invoice generator</a>. The field list is in <a href="/guides/gst-invoice-format">GST invoice format</a>. Outward supplies still have to agree with <a href="/guides/gstr-1-vs-gstr-3b-reconciliation">GSTR-1 and GSTR-3B</a>.</p>
${note}`,
    faqs: [
      ['Can my buyer claim credit on a proforma?', 'No. Input tax credit is tied to a tax invoice (and the other documents the law names), not to a proforma or a quotation.'],
      ['When do I use a bill of supply?', 'When you are on the composition scheme, or the supply is exempt. It shows value, not tax columns.'],
      ['What links a credit note to the invoice?', 'The original invoice number and date. The credit note has its own number in its own series.'],
    ],
    next: toolNext('/tools/gst-invoice-generator', 'Open the GST invoice generator', 'Choose tax invoice, proforma, bill of supply or credit note.'),
  },
  {
    slug: 'relieving-letter-format',
    title: 'Relieving Letter Format and Timing',
    h1: 'Relieving letter format: what to include, and when to issue it',
    description: 'A relieving letter sample for Indian employers: last working day, designation, dues, and the two-working-day rule for full and final wages.',
    answer: 'A relieving letter confirms that the employee has been released from service on a stated last working day, and names the last designation. It is not a substitute for an experience certificate. Full and final wages, where the Code on Wages applies, are payable within two working days of leaving.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['HR', 'Relieving letter', 'Labour'],
    html: `<h2>What the letter says</h2>
<ul>
<li>Your company name and address, on the letterhead.</li>
<li>A reference and a date.</li>
<li>The employee’s name and last designation.</li>
<li>The last working day.</li>
<li>Whether dues recorded in your books are cleared. Only write this if it is true.</li>
<li>A short closing, if you want one: “We wish them well”, or a conduct line you can stand behind.</li>
<li>The signatory’s name and designation.</li>
</ul>
<h2>A short sample</h2>
<p><strong>Made up.</strong> Sample Traders Pvt Ltd writes: “This is to confirm that R. Mehta has been relieved from the services of Sample Traders Pvt Ltd on 30 November 2026. The last designation was Accountant.” Service from 1 June 2022 to that day is 4 years and 6 months, which belongs on the experience certificate, not necessarily on the relieving letter.</p>
<h2>Full and final</h2>
<p>The Ministry handbook on the Code on Wages records that wages on resignation, removal, retrenchment or closure are payable within two working days. Put the amount, the heads and the payment date on a settlement statement, not only in the relieving letter. The <a href="/tools/hr-letter-generator">HR letter generator</a> drafts both. It does not calculate gratuity. You type any gratuity figure you have already worked out.</p>
<h2>If the employee asks</h2>
<p>A polite request names the last working day and asks for the relieving letter and the experience certificate. Employers who issue both avoid a second round of email. The experience certificate is covered in <a href="/guides/experience-letter-format">the experience letter format</a>. The appointment that started the employment is in <a href="/guides/appointment-letter-format-labour-codes">the appointment letter guide</a>.</p>
<p>Payroll dates that sit beside this, including PF and ESIC, belong on the <a href="/tools/compliance-calendar">compliance calendar</a>.</p>
${note}`,
    faqs: [
      ['Is a relieving letter the same as an experience letter?', 'No. The relieving letter releases the person from service. The experience letter states the period and the role.'],
      ['When should full and final be paid?', 'Within two working days of resignation, removal, retrenchment or closure, where the Code on Wages applies. Confirm the case.'],
      ['Can I say dues are clear if they are not?', 'No. Write that line only when your books show it.'],
    ],
    next: toolNext('/tools/hr-letter-generator?type=relieving', 'Open the relieving letter', 'Draft it on your letterhead and download a PDF.'),
  },
  {
    slug: 'experience-letter-format',
    title: 'Experience Letter Format, with Samples',
    h1: 'Experience letter and experience certificate: what to write',
    description: 'How an experience letter differs from a relieving letter, what dates and designation to include, and when a service certificate is due.',
    answer: 'An experience letter states that the person worked with you, in which role, from which date to which date. It is separate from a relieving letter. Where model standing orders apply to an industrial establishment with 300 or more workers, a service certificate is due within 10 days of leaving.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['HR', 'Experience letter', 'Labour'],
    html: `<h2>Experience letter and relieving letter</h2>
<p>The experience letter is about the period of work. The <a href="/guides/relieving-letter-format">relieving letter</a> is about the release from service. A buyer of talent often asks for both. Write dates as “1 June 2022” to “30 November 2026”, and state the length in years and months if you want the letter to be easy to read. That pair of dates is 4 years and 6 months, counting the last day.</p>
<h2>What to include</h2>
<ul>
<li>Company name and letterhead.</li>
<li>Employee name and last designation.</li>
<li>Date of joining and last working day.</li>
<li>A conduct line only if you are willing to stand by it.</li>
<li>Signature, name and designation.</li>
</ul>
<h2>Service certificate timing</h2>
<p>Where the model standing orders apply, an industrial establishment with 300 or more workers issues a service certificate within 10 days of the worker leaving. Confirm whether those standing orders apply before you treat 10 days as your deadline. Smaller offices often issue the letter because the next employer asks, not because a standing order forces the date.</p>
<h2>Samples by role, invented</h2>
<p><strong>Accountant.</strong> “R. Mehta was employed with Sample Traders Pvt Ltd from 1 June 2022 to 30 November 2026 as Accountant. The period of service is 4 years and 6 months.”</p>
<p><strong>Intern.</strong> Use internship wording and a stipend, not a salary. The internship certificate names the start and end, and does not imply a permanent post.</p>
<p>Draft either one in the <a href="/tools/hr-letter-generator?type=experience">HR letter generator</a>. The offer that started the conversation is in <a href="/guides/offer-letter-format">the offer letter format</a>.</p>
${note}`,
    faqs: [
      ['Does the experience letter need the relieving date?', 'It needs the last day of work, which is usually the same date the relieving letter uses. The two letters still do different jobs.'],
      ['Is a service certificate always due in 10 days?', 'Only where the model standing orders apply, for an industrial establishment with 300 or more workers. Please confirm that before you rely on the number.'],
      ['Should I praise the employee?', 'A conduct line is optional. Write one only when it is accurate.'],
    ],
    next: toolNext('/tools/hr-letter-generator?type=experience', 'Open the experience letter', 'Put the dates and designation on your letterhead.'),
  },
  {
    slug: 'appointment-letter-format-labour-codes',
    title: 'Appointment Letter under the Codes',
    h1: 'Appointment letter format under the Labour Codes: the fields rule 6 lists',
    description: 'The appointment-letter fields in OSHWC (Central) Rules 2026 rule 6, a sample layout, fixed-term parity, and why state rules may differ.',
    answer: 'The central rules say no employee is employed without an appointment letter in the prescribed form. Rule 6 lists identity, the establishment’s LIN, UAN or ESIC number, designation, type of employment, skill, joining date, wages, allowances, whether EPF and ESIC apply, duties, maternity benefit for a woman employee, and the employer’s signature. State rules may differ.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 8, byFounder: true,
    tags: ['Appointment letter', 'Labour Codes', 'HR'],
    html: `<h2>The fields</h2>
<p>OSHWC (Central) Rules 2026, rule 6, made under the OSH Code, set out the appointment letter. The official gazette was not opened for this page. The list below follows secondary reproductions of the rule, checked on 8 December 2026. Confirm the gazette text before you treat the list as closed.</p>
<div class="tableWrap"><table><thead><tr><th>Field</th><th>What you write</th></tr></thead><tbody>
<tr><td>Name</td><td>The employee’s name</td></tr>
<tr><td>Date of birth</td><td>As on the identity document</td></tr>
<tr><td>Father’s or mother’s name</td><td>One parent’s name</td></tr>
<tr><td>Aadhaar</td><td>Only with consent. It is optional in the generator.</td></tr>
<tr><td>LIN</td><td>The establishment’s labour identification number</td></tr>
<tr><td>UAN and ESIC</td><td>Whichever applies</td></tr>
<tr><td>Designation</td><td>The role</td></tr>
<tr><td>Type of employment</td><td>Regular, fixed-term or contractual</td></tr>
<tr><td>Skill category</td><td>Unskilled, semi-skilled, skilled or highly skilled</td></tr>
<tr><td>Date of joining</td><td>The day employment starts</td></tr>
<tr><td>Wages</td><td>Basic and dearness allowance</td></tr>
<tr><td>Other allowances</td><td>What sits outside basic and DA</td></tr>
<tr><td>EPF and ESIC</td><td>Whether each applies</td></tr>
<tr><td>Broad duties</td><td>The work, in a short paragraph</td></tr>
<tr><td>Maternity benefit</td><td>For a woman employee, where the law applies</td></tr>
<tr><td>Signature</td><td>The employer’s</td></tr>
</tbody></table></div>
<h2>Fixed-term employees</h2>
<p>A fixed-term employee gets the same benefits as a permanent employee, worked out pro rata for the length of the term. Say that in the letter when the type is fixed-term. The source is the Code’s definition, not a company policy.</p>
<h2>State rules</h2>
<p>Rule 6 is a central rule. A state may notify its own. If you employ in Gujarat, or in any other state, check that state’s OSH rules before you rely on the central list alone. The <a href="/tools/hr-letter-generator?type=appointment">appointment letter in the generator</a> ticks the central fields and still lets you download with a warning if one is empty.</p>
<p>Wages for this letter are basic and dearness allowance. The wider 50% test under the Code on Wages is explained on the <a href="/guides/offer-letter-format">offer letter</a>. It is a check, not a line you paste without advice.</p>
${note}`,
    faqs: [
      ['Is Aadhaar compulsory on the letter?', 'The rule mentions Aadhaar with consent. The generator leaves it optional and does not store an Aadhaar number unless you type it.'],
      ['Do state rules copy rule 6 exactly?', 'Do not assume that. The central rule is the list on this page. Please verify the state text.'],
      ['What if LIN or UAN is not allotted yet?', 'The checklist will show them as missing. You can still download the draft, and you should fill them when the numbers exist.'],
    ],
    next: toolNext('/tools/hr-letter-generator?type=appointment', 'Open the appointment letter', 'Walk the rule 6 fields on your letterhead.'),
  },
  {
    slug: 'offer-letter-format',
    title: 'Offer Letter Format and Salary Annex',
    h1: 'Offer letter format: salary annexure, probation and notice',
    description: 'What an Indian offer letter should carry: role, joining date, CTC annexure, probation, notice, and a note when basic pay is under half of CTC.',
    answer: 'An offer letter sets out the role, the joining date, the pay and the terms you want accepted before the person joins. It is not the appointment letter. Show basic, dearness allowance, HRA and other allowances as monthly and annual figures, and say how long probation and notice last.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['Offer letter', 'HR', 'Salary'],
    html: `<h2>What the letter contains</h2>
<ul>
<li>The role, department and place of work.</li>
<li>The date you want the person to join.</li>
<li>A salary annexure: annual CTC, monthly basic, DA, HRA, other allowances and monthly gross.</li>
<li>Probation, and the fact that confirmation is a later letter.</li>
<li>Notice, on either side, after confirmation.</li>
<li>Any confidentiality line, and the documents to bring on day one.</li>
</ul>
<p>An offer is not an appointment. The appointment letter, with the Labour Code fields, is in <a href="/guides/appointment-letter-format-labour-codes">the appointment guide</a>. Draft the offer in the <a href="/tools/hr-letter-generator?type=offer">HR letter generator</a>.</p>
<h2>The 50% wage check</h2>
<p>Under the Code on Wages, wages are basic pay, dearness allowance and retaining allowance. Items the Code excludes, such as HRA, bonus, employer PF and overtime, are added back into wages when those excluded items are more than half of all pay. The Ministry illustration uses total pay of ₹60,000 and basic plus DA of ₹20,000, and treats wages as ₹30,000.</p>
<p>If basic is 40% of CTC and DA is nil, the offer is below that half. The generator can show this line: “Wages may be below 50% of total pay under the Code on Wages; check with your adviser.” It is a warning, not a rewritten salary. You decide the structure with your adviser. Whether a “special allowance” counts inside wages or as an excluded item is not settled on this page.</p>
<h2>Fixed-term and interns</h2>
<p>A fixed-term offer should say the person receives the same benefits as a regular employee, pro rata for the term. An internship offer should speak of a stipend and an end date, not of a permanent salary.</p>
<p>Once they join, relieving and experience letters are already described in <a href="/guides/relieving-letter-format">relieving</a> and <a href="/guides/experience-letter-format">experience</a>. Due dates for PF and ESIC sit on the <a href="/tools/compliance-calendar">compliance calendar</a>.</p>
${note}`,
    faqs: [
      ['Does an offer letter replace the appointment letter?', 'No. The offer is accepted before joining. The appointment letter is the employment document and carries the fields the central rules list.'],
      ['What if basic is under half of CTC?', 'The Code on Wages adds excluded pay back into wages above that half. Treat the generator’s line as a prompt to check, not as a new salary.'],
      ['Should probation be in the offer?', 'Yes, if you use probation. Say how long it is, and that confirmation is a separate letter.'],
    ],
    next: toolNext('/tools/hr-letter-generator?type=offer', 'Open the offer letter', 'Add the annexure and download it on your letterhead.'),
  },
];
