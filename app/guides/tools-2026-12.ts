// Guides for the December 2026 tool batch (compliance calendar, TDS, ratios).
// Facts and "please verify" notes follow SOURCES-SEVEN, checked 8 Dec 2026.
import type { Guide } from './content';

const note = '<p><em>Checked against the sources named in each section on 8 December 2026. This is general guidance, not tax, audit or lending advice. Confirm the figure that applies to you before you file or pay.</em></p>';

const toolNext = (href: string, label: string, text: string): Guide['next'] => ({
  eyebrow: 'FREE TOOL',
  title: text,
  text: 'It runs in your browser. Your figures are saved only on your device.',
  primary: { label, href },
  secondary: { label: 'All free tools', href: '/tools' },
});

export const tools2026Guides: Guide[] = [
  {
    slug: 'gst-return-due-dates',
    title: 'GST Return Due Dates FY 2026-27: GSTR-1, 3B, QRMP',
    h1: 'GST return due dates FY 2026-27: GSTR-1, GSTR-3B, QRMP and GSTR-9',
    description: 'Monthly, QRMP and composition GST due dates for FY 2026-27, including the 22nd and 24th GSTR-3B split and GSTR-9 on 31 December 2026.',
    answer: 'Monthly GSTR-1 is due on the 11th and monthly GSTR-3B on the 20th. QRMP filers file GSTR-1 on the 13th after the quarter and GSTR-3B on the 22nd or the 24th, depending on the state. GSTR-9 for FY 2025-26 is due on 31 December 2026.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 8, byFounder: true,
    tags: ['GST', 'Due dates', 'GSTR-3B'],
    html: `<h2>Monthly filers</h2>
<p>For a business that files every month, two dates repeat. GSTR-1, the statement of outward supplies, is due on the 11th of the next month. GSTR-3B, the return and the tax payment, is due on the 20th. November 2026’s GSTR-3B therefore falls on 20 December 2026, which is a Sunday. This guide does not move that date. Whether a Sunday shifts the filing is not confirmed here. Please verify before you rely on the next working day.</p>
<div class="tableWrap"><table><thead><tr><th>Return</th><th>Who</th><th>Due</th></tr></thead><tbody>
<tr><td>GSTR-1</td><td>Monthly</td><td>11th of the next month</td></tr>
<tr><td>GSTR-3B</td><td>Monthly</td><td>20th of the next month</td></tr>
<tr><td>GSTR-1</td><td>QRMP</td><td>13th of the month after the quarter</td></tr>
<tr><td>GSTR-3B</td><td>QRMP, Category I states</td><td>22nd after the quarter</td></tr>
<tr><td>GSTR-3B</td><td>QRMP, other states</td><td>24th after the quarter</td></tr>
<tr><td>PMT-06</td><td>QRMP, months 1 and 2</td><td>25th of the next month</td></tr>
<tr><td>IFF</td><td>QRMP, optional</td><td>1st to 13th after months 1 and 2</td></tr>
<tr><td>CMP-08</td><td>Composition</td><td>18th after the quarter</td></tr>
<tr><td>GSTR-4</td><td>Composition</td><td>30 June after the year</td></tr>
<tr><td>GSTR-9</td><td>Regular, FY 2025-26</td><td>31 December 2026</td></tr>
</tbody></table></div>
<h2>QRMP, by state</h2>
<p>Category I, due on the 22nd, includes Gujarat, Maharashtra, Karnataka, Goa, Kerala, Tamil Nadu, Telangana, Andhra Pradesh, Madhya Pradesh, Chhattisgarh, Dadra and Nagar Haveli and Daman and Diu, Puducherry, Andaman and Nicobar Islands and Lakshadweep. Other states, including Uttar Pradesh, are on the 24th. For October to December 2026 that is 22 January 2027 or 24 January 2027, and GSTR-1 for the quarter is 13 January 2027. PMT-06 for October is 25 November and for November is 25 December.</p>
<h2>Annual return</h2>
<p>GSTR-9 for FY 2025-26 is due on 31 December 2026. It is not required up to ₹2 crore of turnover. GSTR-9C comes with it above ₹5 crore. Late fee is ₹50, ₹100 or ₹200 a day by turnover band. Please match your band to Notification 15/2025-Central Tax. The checklist is in <a href="/guides/gstr-9-due-date-and-checklist">GSTR-9 for FY 2025-26</a>.</p>
<p>If a return is already late, the <a href="/tools/gst-late-fee-interest-calculator">GST late fee and interest calculator</a> works the Central fee in section 47 and interest at the ceiling in section 50. It does not apply a waiver it has not read. Use the <a href="/tools/compliance-calendar">compliance calendar FY 2026-27</a> to keep only the dates that match your profile, the <a href="/tools/gst-calculator">free GST calculator for India</a> when a bill needs GST added or removed, and the <a href="/tools/gst-reconciliation">GST reconciliation tool</a> before you close the year’s credits. Related: <a href="/guides/gstr-1-vs-gstr-3b-reconciliation">GSTR-1 vs GSTR-3B</a>, <a href="/guides/itc-mismatch-checklist">ITC mismatch checklist</a>, <a href="/guides/advance-tax-due-dates">advance tax dates</a>, <a href="/guides/monthly-mis-report-format">monthly MIS</a>.</p>
${note}`,
    faqs: [
      ['What is the GSTR-3B due date in FY 2026-27?', 'The 20th of the next month for monthly filers. QRMP filers use the 22nd or the 24th after the quarter, based on the state.'],
      ['Which states file QRMP GSTR-3B on the 22nd?', 'Gujarat, Maharashtra, Karnataka, Goa, Kerala, Tamil Nadu, Telangana, Andhra Pradesh, Madhya Pradesh, Chhattisgarh and the Union territories named in the QRMP advisory. Other states use the 24th.'],
      ['Is IFF compulsory?', 'No. It is an optional upload in the first and second month of a quarter, open from the 1st to the 13th, for a buyer who needs the invoice before the quarter ends.'],
      ['When is GSTR-9 due?', 'For FY 2025-26, 31 December 2026. It is not required up to ₹2 crore. See the GSTR-9 checklist for the steps.'],
    ],
    next: toolNext('/tools/compliance-calendar', 'Open the compliance calendar', 'Keep only the GST dates that apply to you.'),
  },
  {
    slug: 'advance-tax-due-dates',
    title: 'Advance Tax Due Dates FY 2026-27: June to March',
    h1: 'Advance tax due dates FY 2026-27: 15 June, September, December and March',
    description: 'Advance tax instalments for tax year 2026-27: 15%, 45%, 75% and 100%, the presumptive one-instalment rule, and what to verify.',
    answer: 'For tax year 2026-27, advance tax is 15% by 15 June 2026, 45% by 15 September 2026, 75% by 15 December 2026 and 100% by 15 March 2027. A presumptive business pays one instalment, by 15 March 2027.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['Income tax', 'Advance tax', 'Due dates'],
    html: `<h2>The four instalments</h2>
<p>Section 408 of the Income-tax Act 2025 follows the same instalment pattern businesses already know. The percentages are of the advance tax you estimate for the year, not of turnover.</p>
<div class="tableWrap"><table><thead><tr><th>By</th><th>Cumulative share</th><th>In FY 2026-27</th></tr></thead><tbody>
<tr><td>15 June</td><td>15%</td><td>15 June 2026</td></tr>
<tr><td>15 September</td><td>45%</td><td>15 September 2026</td></tr>
<tr><td>15 December</td><td>75%</td><td>15 December 2026, a Tuesday</td></tr>
<tr><td>15 March</td><td>100%</td><td>15 March 2027</td></tr>
</tbody></table></div>
<h2>Who pays, and the threshold to verify</h2>
<p>Advance tax applies when the tax payable for the year is at least the statutory limit. The familiar ₹10,000 threshold should be read again in the 2025 Act before you treat it as settled. Please verify that wording. If your estimated tax is under the limit, these dates do not create a payment.</p>
<h2>Presumptive businesses</h2>
<p>A business on the presumptive scheme that used to be sections 44AD and 44ADA pays one instalment, the whole amount, by 15 March. Please verify that the one-instalment rule still reads the same way in the 2025 Act. The <a href="/tools/compliance-calendar">compliance calendar</a> drops the June, September and December dates when you mark the profile as presumptive.</p>
<h2>A short example</h2>
<p><strong>Illustrative, not a client.</strong> Estimated tax for the year is ₹2,00,000. By 15 December the cumulative payment should be 75%, which is ₹1,50,000. If ₹90,000 has already been paid in June and September, the December challan is ₹60,000. Interest can apply on a shortfall. Please verify the interest section under the 2025 Act before you compute it. This page does not state an interest percentage for advance tax.</p>
<p>Pair this with <a href="/guides/tds-due-dates">TDS due dates</a> and the <a href="/guides/monthly-mis-report-format">statutory dues page of the monthly MIS</a>. The December instalment sits next to GSTR-3B and GSTR-9 in the <a href="/guides/gst-return-due-dates">GST due-date guide</a>.</p>
${note}`,
    faqs: [
      ['When is the December advance-tax instalment?', '15 December 2026, and it should bring the year’s payments up to 75% of the estimated tax.'],
      ['Does a presumptive business pay in June?', 'No. The pattern carried into the 2025 Act is one instalment, by 15 March. Please verify the section text for your year.'],
      ['Is ₹10,000 still the threshold?', 'Please verify. The threshold wording in the Income-tax Act 2025 should be checked before you treat ₹10,000 as the rule.'],
      ['What if 15 December is a holiday?', 'In 2026 it is a Tuesday. When a date does fall on a Sunday, do not assume it moves. Please verify.'],
    ],
    next: toolNext('/tools/compliance-calendar', 'Open the compliance calendar', 'See the December instalment next to your GST dates.'),
  },
  {
    slug: 'tds-due-dates',
    title: 'TDS Due Dates FY 2026-27: Payment, Returns, Certificates',
    h1: 'TDS due dates FY 2026-27: payment, quarterly statements and certificates',
    description: 'When to deposit TDS, file Forms 138 and 140, and issue Forms 130 and 131 in FY 2026-27, including the 30 April rule for March.',
    answer: 'Deposit TDS by the 7th of the next month, and by 30 April for tax deducted in March. Quarterly statements are due on 31 July, 31 October, 31 January and 31 May. Form 131 follows 15 days later. Form 130, for salary, is due by 15 June.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['TDS', 'Due dates', 'Form 140'],
    html: `<h2>Paying the tax</h2>
<p>For a non-government deductor, tax deducted in April through February is deposited by the 7th of the next month. Tax deducted in March is deposited by 30 April, not by 7 April. A challan-cum-statement case, such as rent paid by an individual who is not a specified person, or a section 194M payment, is due 30 days from the end of the month of deduction.</p>
<h2>Statements and the new form numbers</h2>
<div class="tableWrap"><table><thead><tr><th>Quarter</th><th>Statement</th><th>Form 131</th></tr></thead><tbody>
<tr><td>Q1, Apr–Jun 2026</td><td>31 July 2026</td><td>15 August 2026</td></tr>
<tr><td>Q2, Jul–Sep 2026</td><td>31 October 2026</td><td>15 November 2026</td></tr>
<tr><td>Q3, Oct–Dec 2026</td><td>31 January 2027</td><td>15 February 2027</td></tr>
<tr><td>Q4, Jan–Mar 2027</td><td>31 May 2027</td><td>15 June 2027</td></tr>
</tbody></table></div>
<p>Form 140 is the non-salary statement (this was Form 26Q). Form 138 is the salary statement (this was Form 24Q). Form 131 is the non-salary certificate (this was Form 16A). Form 130 is the salary certificate (this was Form 16), due by 15 June after the year, so 15 June 2027 for FY 2026-27.</p>
<h2>If the statement is late</h2>
<p>The late fee is ₹200 a day, and it cannot exceed the tax deductible in that statement. It is payable before the statement is filed. Interest on late deduction and late deposit is a different charge, covered in <a href="/guides/tds-interest-and-late-fee">TDS interest and late fee</a>.</p>
<p>Work a single bill in the <a href="/tools/tds-calculator">TDS calculator</a> and keep the deposit dates on the <a href="/tools/compliance-calendar">compliance calendar</a>. The same vendor bills often appear in <a href="/tools/gst-reconciliation">GST reconciliation</a>. The dues also belong on the statutory page of the <a href="/guides/monthly-mis-report-format">monthly MIS</a>.</p>
${note}`,
    faqs: [
      ['When is TDS for March deposited?', 'By 30 April, for a non-government deductor. The 7th-of-the-next-month rule applies to April through February.'],
      ['What replaced Form 26Q?', 'Form 140 is the quarterly statement for non-salary TDS. Form 138 replaced Form 24Q for salary.'],
      ['When is Form 16A issued now?', 'As Form 131, within 15 days of the statement due date: 15 August, 15 November, 15 February and 15 June.'],
      ['What is the late fee for a TDS statement?', '₹200 a day, capped at the TDS in that statement, and it is paid before the statement is filed.'],
    ],
    next: toolNext('/tools/tds-calculator', 'Open the TDS calculator', 'See the deposit date on the same screen as the tax.'),
  },
  {
    slug: 'gstr-9-due-date-and-checklist',
    title: 'GSTR-9 for FY 2025-26: Due 31 December 2026',
    h1: 'GSTR-9 for FY 2025-26: due 31 December 2026, who must file, and a 10-step checklist',
    description: 'Who files GSTR-9 for FY 2025-26, when GSTR-9C joins it, the late-fee bands to verify, and a 10-step checklist before 31 December 2026.',
    answer: 'GSTR-9 for FY 2025-26 is due on 31 December 2026. It is not required when turnover is up to ₹2 crore. GSTR-9C, the reconciliation statement, is filed with it when turnover is above ₹5 crore.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 8, byFounder: true,
    tags: ['GST', 'GSTR-9', 'Annual return'],
    html: `<h2>Who files</h2>
<p>A regular taxpayer files GSTR-9 for the year. Turnover up to ₹2 crore: the return is not required, and the <a href="/tools/compliance-calendar">compliance calendar</a> marks it optional. Turnover above ₹5 crore: GSTR-9C is filed with GSTR-9. Composition taxpayers file GSTR-4, not GSTR-9.</p>
<p>Late fee is ₹50, ₹100 or ₹200 a day, depending on the turnover band in Notification 15/2025-Central Tax. Please match your band to that notification before you estimate a fee. This page does not assign a band to a turnover number beyond what that sentence says.</p>
<h2>Ten steps before 31 December</h2>
<ol>
<li>Download GSTR-1, GSTR-3B and GSTR-2B for every month of FY 2025-26, and the books for the same year.</li>
<li>Match outward supplies in the books to GSTR-1. The method is in <a href="/guides/gstr-1-vs-gstr-3b-reconciliation">GSTR-1 vs GSTR-3B</a>.</li>
<li>Match input tax credit to GSTR-2B with the <a href="/tools/gst-reconciliation">GST reconciliation tool</a>. Chase bills that are in the books and missing in 2B.</li>
<li>Clear the <a href="/guides/itc-mismatch-checklist">ITC mismatches</a> you can still correct, and list the ones that wait for the supplier.</li>
<li>List credit notes and debit notes that crossed the year end.</li>
<li>Reconcile tax paid in GSTR-3B with the electronic cash and credit ledgers.</li>
<li>Separate ineligible credit, including blocked credit and anything reversed during the year.</li>
<li>If turnover is above ₹5 crore, draft the GSTR-9C reconciliation and the auditor’s points.</li>
<li>Prepare the table of HSN summaries your turnover band requires.</li>
<li>File on the portal, pay any late fee the portal computes, and keep the working papers with the return.</li>
</ol>
<p><strong>Illustrative, not a client.</strong> A trader with turnover of ₹6 crore files both GSTR-9 and GSTR-9C. A trader at ₹1.5 crore sees the date as optional. A trader at ₹3 crore files GSTR-9 and not GSTR-9C.</p>
<p>Also read <a href="/guides/gst-return-due-dates">GST return due dates</a>, <a href="/guides/tally-weekly-owner-review">the weekly Tally review</a> and the <a href="/guides/monthly-mis-report-format">monthly MIS</a>, which is where statutory dues should already have been watched through the year.</p>
${note}`,
    faqs: [
      ['What is the due date of GSTR-9 for FY 2025-26?', '31 December 2026. A later extension is not loaded on this page. If one is notified, the calendar can show the old date and the new date.'],
      ['Is GSTR-9 compulsory below ₹2 crore?', 'No. Up to ₹2 crore it is not required. The tool marks it optional rather than hiding it.'],
      ['Who files GSTR-9C?', 'A regular taxpayer with turnover above ₹5 crore, along with GSTR-9.'],
      ['What records should I keep?', 'The GSTR-1, 3B and 2B downloads, the reconciliation working, and the list of differences you could not clear. The portal return is the filing. The working is what your auditor will ask for.'],
    ],
    next: toolNext('/tools/gst-reconciliation', 'Open the GST reconciliation tool', 'Match GSTR-2B to the purchase register before the annual return.'),
  },
  {
    slug: 'tds-rate-chart-fy-2026-27',
    title: 'TDS Rate Chart FY 2026-27: Section 393 and Old Numbers',
    h1: 'TDS rate chart FY 2026-27: section 393 with the old section numbers',
    description: 'TDS rates and thresholds for FY 2026-27 under section 393(1), shown next to sections 194C, 194J, 194I, 194H, 194A and 194Q.',
    answer: 'From 1 April 2026, resident TDS sits in section 393(1) of the Income-tax Act 2025. The rates and thresholds are unchanged from the 1961 Act. A payment on or before 31 March 2026 still uses the old section.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 8, byFounder: true,
    tags: ['TDS', 'Rate chart', 'Section 393'],
    html: `<h2>What changed on 1 April 2026</h2>
<p>The name of the section changed. The rate did not. The calculator and this table show the new serial first and the old number in brackets. If the earlier of credit or payment is on or before 31 March 2026, only the old section applies.</p>
<div class="tableWrap"><table><thead><tr><th>Payment</th><th>Old</th><th>Now</th><th>Rate</th><th>Threshold</th></tr></thead><tbody>
<tr><td>Contractor, individual or HUF payee</td><td>194C</td><td>393(1) Sl. 6(i)</td><td>1%</td><td>₹30,000 once, or ₹1,00,000 in the year</td></tr>
<tr><td>Contractor, any other payee</td><td>194C</td><td>393(1) Sl. 6(i)</td><td>2%</td><td>Same</td></tr>
<tr><td>Professional fees</td><td>194J</td><td>393(1) Sl. 6(iii)</td><td>10%</td><td>₹50,000 in the year</td></tr>
<tr><td>Technical services, call centre</td><td>194J</td><td>393(1) Sl. 6(iii)</td><td>2%</td><td>₹50,000 in the year</td></tr>
<tr><td>Director’s fees</td><td>194J</td><td>393(1) Sl. 6(iii)</td><td>10%</td><td>None</td></tr>
<tr><td>Rent of land, building, furniture</td><td>194I</td><td>393(1) Sl. 2(ii)</td><td>10%</td><td>₹50,000 a month</td></tr>
<tr><td>Rent of plant or machinery</td><td>194I</td><td>393(1) Sl. 2(ii)</td><td>2%</td><td>₹50,000 a month</td></tr>
<tr><td>Commission</td><td>194H</td><td>393(1) Sl. 1(ii)</td><td>2%</td><td>₹20,000 in the year</td></tr>
<tr><td>Interest, other cases</td><td>194A</td><td>393(1) Sl. 5(iii)</td><td>10%</td><td>₹10,000</td></tr>
<tr><td>Purchase of goods</td><td>194Q</td><td>393(1) Sl. 8(ii)</td><td>0.1% above ₹50 lakh</td><td>Buyer turnover above ₹10 crore</td></tr>
</tbody></table></div>
<p>Challan codes (1023, 1024, 1027 and the rest) are taken from secondary charts that quote the Act. Please confirm a code against section 393 before you treat it as final. The <a href="/tools/tds-calculator">TDS calculator</a> downloads this table as Excel and marks a code “please verify” where the source does not give one.</p>
<h2>No PAN</h2>
<p>Section 397(2): the rate is the higher of the Act rate and 20%, except purchase of goods and e-commerce, where the floor is 5%. There is no 206AB-style higher rate for a non-filer in the 2025 Act, on the secondary sources checked. Please confirm that in the Act if a notice says otherwise.</p>
<p>Worked examples are in <a href="/guides/tds-on-rent">TDS on rent</a> and <a href="/guides/tds-on-professional-fees-and-commission">professional fees and commission</a>. Dates are in <a href="/guides/tds-due-dates">TDS due dates</a>.</p>
${note}`,
    faqs: [
      ['Did TDS rates change on 1 April 2026?', 'No. The department’s position is that rates and thresholds are unchanged. The section number changed to 393(1).'],
      ['Which section applies to a March 2026 bill paid in April 2026?', 'The 1961 Act, because the earlier of credit or payment is on or before 31 March 2026. Show the old section.'],
      ['Is the challan code on this chart final?', 'Treat it as a working code and confirm it against the Act’s section 393 tables. The page says so wherever a code was not on an official table we opened.'],
      ['Where do I calculate one bill?', 'In the TDS calculator, which uses this chart and shows the due date and interest on the same screen.'],
    ],
    next: toolNext('/tools/tds-calculator', 'Open the TDS calculator', 'Turn a row of this chart into an amount and a due date.'),
  },
  {
    slug: 'tds-on-rent',
    title: 'TDS on Rent FY 2026-27: Rate, Limit and Examples',
    h1: 'TDS on rent FY 2026-27: rate, the ₹50,000 limit and examples',
    description: 'TDS on rent of a building and of plant, the monthly ₹50,000 test, rent paid by an individual, and GST shown separately.',
    answer: 'A specified person deducts 10% on rent of land, building or furniture and 2% on rent of plant or machinery, when the rent is above ₹50,000 for a month or part of a month. An individual who is not a specified person deducts 2% once, in the last month, under the old 194IB pattern.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['TDS', 'Rent', '194I'],
    html: `<h2>Building and machinery are different rates</h2>
<p>Rent of land, building or furniture is 10% (old section 194I, now 393(1) Sl. 2(ii), code 1009). Rent of plant, machinery or equipment is 2% (code 1008). The test is the same: above ₹50,000 for a month or part of a month. It is not a yearly total.</p>
<p><strong>Illustrative.</strong> Office rent of ₹60,000 a month, paid by a company: TDS is ₹6,000 a month. Rent of ₹45,000: no TDS, because the month is not above ₹50,000.</p>
<h2>Who is a specified person</h2>
<p>Anyone other than an individual or HUF, plus an individual or HUF whose turnover last year crossed ₹1 crore in business or ₹50 lakh in a profession. A company paying rent is a specified person. A salaried individual paying house rent is not.</p>
<h2>Rent paid by an individual</h2>
<p>Old section 194IB, now 393(1) Sl. 2(i): 2% when the month’s rent is above ₹50,000, deducted once in the last month of the year or of the tenancy, on a challan-cum-statement due 30 days from the month end. The payment code should be verified before you pay. If the landlord has no PAN, the higher rate is capped at the rent of the last month. Please verify that cap against the current FAQ before you apply it.</p>
<h2>GST on the rent invoice</h2>
<p>Where GST is shown separately, the calculator excludes it by default. That follows CBDT Circular 23/2017 under the 1961 Act. Please verify the carry-over to the 2025 Act. A ₹1,00,000 rent plus ₹18,000 GST is TDS of ₹10,000 on ₹1,00,000 if you keep that setting, not on ₹1,18,000.</p>
<p>Run the month in the <a href="/tools/tds-calculator">TDS calculator</a>. The deposit date is on the <a href="/guides/tds-due-dates">due-date guide</a> and in the <a href="/tools/compliance-calendar">calendar</a>. The rate row is in the <a href="/guides/tds-rate-chart-fy-2026-27">rate chart</a>.</p>
${note}`,
    faqs: [
      ['Is the rent limit yearly or monthly?', 'Monthly. Above ₹50,000 for a month or part of a month. A ₹45,000 month has no TDS even if the year is large.'],
      ['What rate applies to office rent?', '10% when the payer is a specified person. Plant and machinery are 2%.'],
      ['Does a landlord’s GST increase the TDS?', 'Not if GST is shown separately and you follow the 2017 circular. Please verify that this still holds under the 2025 Act. The calculator lets you switch it.'],
      ['When does an individual deduct TDS on house rent?', 'Once, in the last month of the year or the tenancy, at 2%, if any month’s rent is above ₹50,000. Please verify the base before the last month’s challan.'],
    ],
    next: toolNext('/tools/tds-calculator', 'Open the TDS calculator', 'Check one month of rent, with or without GST.'),
  },
  {
    slug: 'tds-on-professional-fees-and-commission',
    title: 'TDS on Professional Fees, Technical Services and Commission',
    h1: 'TDS on professional fees, technical services and commission',
    description: '10% on professional fees, 2% on technical services, director’s fees with no threshold, and 2% commission above ₹20,000, for FY 2026-27.',
    answer: 'Professional fees are 10% once the year crosses ₹50,000. Technical services, call centre and film royalty are 2% on the same threshold. Director’s fees are 10% with no threshold. Commission is 2% once the year crosses ₹20,000.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['TDS', '194J', 'Commission'],
    html: `<h2>10% and 2% are not the same section row</h2>
<p>Both sit in old section 194J and in 393(1) Sl. 6(iii), but the rate and the challan code differ. Professional services are 10%, code 1027. Technical services, a call centre and royalty for a film are 2%, code 1026. Director’s fees that are not salary are 10%, code 1028, and there is no threshold: the first rupee is covered.</p>
<p><strong>Illustrative.</strong> A CA’s bill of ₹60,000, nothing paid earlier in the year, PAN on the bill: TDS is ₹6,000. The same bill with no PAN: ₹12,000, because the floor is 20%. A ₹40,000 bill with nothing earlier is under ₹50,000, so there is no TDS yet.</p>
<h2>The bill that crosses ₹50,000</h2>
<p>TDS on a yearly limit, the first time you cross it, is on the whole year, not only on the excess. If ₹40,000 was paid earlier with no TDS and this bill is ₹20,000, the year is ₹60,000 and the TDS is 10% of ₹60,000. Say so on the working, so the vendor understands the catch-up.</p>
<h2>Commission</h2>
<p>Old section 194H, now 393(1) Sl. 1(ii), code 1006, rate 2%, threshold ₹20,000 in the year. <strong>Illustrative.</strong> ₹15,000 already paid and a new bill of ₹10,000: the year is ₹25,000, TDS is ₹500, which includes the earlier ₹15,000.</p>
<h2>When the payer is not a specified person</h2>
<p>An individual or HUF below the turnover test does not use 194C, 194J or 194H. The relevant row is old 194M, now 393(1) Sl. 6(ii): 2% once payments for contract, professional fees or commission cross ₹50 lakh, on a challan-cum-statement. Please verify that payment code.</p>
<p>Calculate a bill in the <a href="/tools/tds-calculator">TDS calculator</a>. The full table is the <a href="/guides/tds-rate-chart-fy-2026-27">rate chart</a>. Interest if you deduct late is in <a href="/guides/tds-interest-and-late-fee">interest and late fee</a>.</p>
${note}`,
    faqs: [
      ['Is TDS on a CA’s fee 10% or 2%?', '10% for professional services. Technical services and a call centre are 2%. Both use the ₹50,000 yearly threshold.'],
      ['Is there a threshold for director’s fees?', 'No, when the fee is not salary. Salary is a different working and is not this row.'],
      ['What is the commission limit?', '₹20,000 in the year. Crossing it brings the earlier bills into the TDS base.'],
      ['What if we have no PAN?', 'Use 20% instead of 10% or 2%. Purchase of goods is the exception, at 5%, and it is not this page’s topic.'],
    ],
    next: toolNext('/tools/tds-calculator', 'Open the TDS calculator', 'See the catch-up when the year crosses the limit.'),
  },
  {
    slug: 'tds-interest-and-late-fee',
    title: 'TDS Interest and Late Fee: 1%, 1.5% and ₹200 a Day',
    h1: 'TDS interest and late fee: 1%, 1.5% and ₹200 a day, explained',
    description: 'Late-deduction interest at 1%, late-deposit interest at 1.5%, how months are counted, and the ₹200 a day statement fee capped at the tax.',
    answer: 'Late deduction costs 1% a month or part of a month from the date tax was deductible to the date it was deducted. Late deposit costs 1.5% from the date of deduction to the date of payment, not from the due date. A late statement costs ₹200 a day, capped at the TDS in that statement.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['TDS', 'Interest', 'Late fee'],
    html: `<h2>Two different interests</h2>
<p>Section 398(3)(a) keeps both charges. They are not the same clock.</p>
<ul>
<li><strong>Late deduction:</strong> 1% for every month or part, from the date the tax was deductible (the earlier of credit or payment) to the date you deducted it.</li>
<li><strong>Late deposit:</strong> 1.5% for every month or part, from the date you deducted it to the date you paid it. The clock does not start on the 7th. Paying on the due date itself is on time.</li>
</ul>
<h2>How to count a month</h2>
<p>“Month or part of a month” is not confirmed as either calendar months or 30-day blocks. Please verify which count the processing system uses. The <a href="/tools/tds-calculator">calculator</a> shows both. Calendar months, the default, count every calendar month the period touches, including the first and the last.</p>
<p><strong>Illustrative.</strong> TDS of ₹10,000 deducted on 10 June 2026 and deposited on 7 July 2026 is on time. Interest is nil. Deposited on 9 July, the calendar count is June and July, two months: 2 × 1.5% × ₹10,000 = ₹300. The 30-day count from 10 June to 9 July is one period: ₹150, shown only as the comparison.</p>
<p><strong>Illustrative.</strong> Tax was deductible on 5 May and deducted on 20 June, TDS ₹5,000. Calendar months are May and June. Late-deduction interest is 2 × 1% × ₹5,000 = ₹100.</p>
<h2>The statement fee</h2>
<p>₹200 a day from the day after the due date, capped at the TDS in the statement, payable before you file. <strong>Illustrative.</strong> Q1 statement due 31 July 2026, filed 30 August, TDS in the statement ₹4,000. Thirty days × ₹200 is ₹6,000, capped at ₹4,000, so the fee is ₹4,000.</p>
<p>A late deposit can also affect the deduction you claim for that expense. Please verify the disallowance rule for your year before you write it into a computation. This page does not state a disallowance percentage.</p>
<p>Dates are in <a href="/guides/tds-due-dates">TDS due dates</a>. The December deposit sits on the <a href="/tools/compliance-calendar">compliance calendar</a>.</p>
${note}`,
    faqs: [
      ['Does late-deposit interest start on the 7th?', 'No. It runs from the date of deduction to the date of payment. The 7th only tells you whether you are late.'],
      ['Is a payment on the due date late?', 'No. Deposit on 7 July of tax deducted in June is on time, and the interest is nil.'],
      ['Which month-count should I use?', 'Please verify. Use the calendar-month figure as the working default and keep the 30-day figure next to it until you confirm the system your challan will meet.'],
      ['Can the late fee exceed the TDS?', 'No. ₹200 a day, but not more than the tax deductible in that statement.'],
    ],
    next: toolNext('/tools/tds-calculator', 'Open the TDS calculator', 'See both interest counts on your own dates.'),
  },
  {
    slug: 'ratio-analysis-formulas',
    title: 'Ratio Analysis: 20 Formulas Owners Should Track',
    h1: 'Ratio analysis: 20 formulas every business owner should track, with a worked example',
    description: 'The Schedule III ratios and the extra liquidity, margin and days measures, with formulas and a worked example in ₹ lakh.',
    answer: 'Ratio analysis turns one balance sheet and one profit and loss into a short set of relationships: cover for current bills, profit margins, how fast stock and customers turn, and how debt sits against equity. Schedule III asks a company for 11 of them, and for a reason when one moves by more than 25%.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 9, byFounder: true,
    tags: ['Ratios', 'Schedule III', 'MIS'],
    html: `<h2>The worked company</h2>
<p><strong>Shree Fasteners is a sample, not a client.</strong> Figures are in ₹ lakh. Revenue 1,200, cost of goods sold 840, operating expenses excluding depreciation 192, depreciation 24, finance cost 36, tax 27. Profit after tax is 81. Current assets 450, current liabilities 280, equity 360 (opening 300).</p>
<div class="tableWrap"><table><thead><tr><th>Ratio</th><th>Formula</th><th>Sample</th></tr></thead><tbody>
<tr><td>Current ratio</td><td>Current assets ÷ current liabilities</td><td>1.61</td></tr>
<tr><td>Quick ratio</td><td>(Current assets − inventory) ÷ current liabilities</td><td>0.96</td></tr>
<tr><td>Debt-equity</td><td>Total debt ÷ equity</td><td>0.78</td></tr>
<tr><td>DSCR</td><td>(PAT + depreciation + finance cost) ÷ (finance cost + principal repaid)</td><td>2.52</td></tr>
<tr><td>Return on equity</td><td>PAT ÷ average equity</td><td>24.5%</td></tr>
<tr><td>Inventory turnover</td><td>COGS ÷ average inventory</td><td>4.94 times, 74 days</td></tr>
<tr><td>Receivables turnover</td><td>Credit sales ÷ average receivables</td><td>6.32 times, 58 days</td></tr>
<tr><td>Payables turnover</td><td>Purchases ÷ average payables</td><td>8.19 times, 45 days</td></tr>
<tr><td>Net capital turnover</td><td>Revenue ÷ (current assets − current liabilities)</td><td>7.06</td></tr>
<tr><td>Net profit ratio</td><td>PAT ÷ revenue</td><td>6.8%</td></tr>
<tr><td>ROCE</td><td>EBIT ÷ (equity + debt)</td><td>22.5%</td></tr>
<tr><td>Interest coverage</td><td>EBIT ÷ finance cost</td><td>4.00</td></tr>
</tbody></table></div>
<p>Cash cycle is 58 + 74 − 45 = 87 days. Gross margin is 30.0% and EBITDA margin is 14.0%. Return on investment is “not applicable” when you hold no investments. A zero finance cost makes interest coverage a dash, with the note “no finance cost”. Negative equity is shown as “negative net worth”, not as a negative ratio.</p>
<h2>The 25% note</h2>
<p>Schedule III asks for a reason when a ratio changes by more than 25%. In the sample, last year’s debt-equity of 0.55 becomes 0.78, a rise of about 41%, so a reason is required. Last year’s current ratio of 1.95 becomes 1.61, about 18% lower, so the 25% test does not require a reason. The <a href="/tools/ratio-analysis-calculator">ratio calculator</a> flags the row. It does not write the reason for you.</p>
<p>A current ratio of 1.33 is often used inside MPBF method II. That is a bank method, not a legal standard. Read <a href="/guides/dscr-interest-coverage-ratio">DSCR and interest coverage</a>, <a href="/guides/working-capital-management">working capital</a> and <a href="/guides/cash-flow-statement-format">the cash flow format</a>. For the money a faster collection would free, use <a href="/tools/where-is-my-money-stuck">Where is my money stuck?</a> and the <a href="/guides/monthly-mis-report-format">monthly MIS format</a>.</p>
${note}`,
    faqs: [
      ['Which ratios does Schedule III list?', 'Current, debt-equity, DSCR, return on equity, inventory turnover, trade receivables turnover, trade payables turnover, net capital turnover, net profit, ROCE and return on investment.'],
      ['When do I explain a change?', 'When the ratio moves by more than 25% from last year. The explanation goes in the notes to accounts.'],
      ['Do I average the balance sheet?', 'Yes when you have last year’s closing figure. Otherwise the calculator uses the closing figure and says so.'],
      ['Can the figures be in lakh?', 'Yes. Switching between rupees and lakh does not change a ratio. It multiplies the amounts by 1,00,000.'],
    ],
    next: toolNext('/tools/ratio-analysis-calculator', 'Open the ratio calculator', 'Use the sample company, then replace it with your own figures.'),
  },
  {
    slug: 'cash-flow-statement-format',
    title: 'Cash Flow Statement Format (Indirect Method) with an Example',
    h1: 'Cash flow statement format, indirect method, with an example from a simple set of figures',
    description: 'The indirect-method operating cash flow: start from profit, add back depreciation and finance cost, adjust working capital, then subtract tax.',
    answer: 'The indirect method starts from profit and asks why cash moved differently. Add back depreciation and finance cost, subtract increases in inventory and receivables, add an increase in payables, then subtract tax paid. The result is operating cash flow, not profit.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 8, byFounder: true,
    tags: ['Cash flow', 'MIS', 'Tally'],
    html: `<h2>Why profit and cash diverge</h2>
<p>A profitable month can still run out of cash if customers are slower or stock is higher. The indirect cash flow is the bridge. It is also the page of a <a href="/guides/monthly-mis-report-format">monthly MIS</a> that owners argue about most, because the profit and loss already looked fine.</p>
<h2>The steps</h2>
<ol>
<li>Start with profit before tax.</li>
<li>Add depreciation and finance cost. They reduced profit and did not take cash this year, or the cash is shown as financing.</li>
<li>Subtract an increase in inventory and in receivables. That cash is sitting in stock and with customers.</li>
<li>Add an increase in trade payables. Suppliers funded part of the year.</li>
<li>Adjust other current assets and liabilities the same way, when you have last year’s figures.</li>
<li>Subtract tax paid. What remains is operating cash flow.</li>
</ol>
<h2>The sample, in ₹ lakh</h2>
<p><strong>Shree Fasteners, illustrative.</strong> Profit before tax 108. Add depreciation 24 and finance cost 36. Inventory rose by 20 and receivables by 20, so subtract 40. Payables rose by 10, so add 10. That is 138 before tax. Tax is 27. Operating cash flow is 111.</p>
<p>108 + 24 + 36 − 20 − 20 + 10 − 27 = 111. Profit before tax was 108 and cash from operations was 111: close, in this sample, because the working-capital increase was almost offset by depreciation and the payables. A larger rise in receivables would have opened a gap. The <a href="/tools/ratio-analysis-calculator">ratio calculator</a> prints this bridge. If last year’s balances are missing, it treats that change as zero and says so.</p>
<h2>From Tally</h2>
<p>You do not need a special report named “cash flow” to start. Take profit from the profit and loss, and the two balance sheets (this year and last year) for inventory, debtors and creditors. The longer forecast, week by week, is a different exercise: <a href="/guides/cash-flow-forecast-from-tally">a 13-week cash flow forecast from Tally</a>. The days behind the working-capital lines are in <a href="/guides/cash-conversion-cycle-from-tally">the cash conversion cycle</a>.</p>
<p>Also see <a href="/guides/mis-report-in-tally">MIS report in Tally</a> and <a href="/guides/working-capital-management">working capital</a>.</p>
${note}`,
    faqs: [
      ['Does operating cash flow equal profit?', 'No. Profit is after accounting charges such as depreciation. Operating cash flow then adjusts for the cash that moved into stock, customers and suppliers, and for tax.'],
      ['Where does loan principal go?', 'Repayment of principal is a financing cash flow. It is inside DSCR, not inside this operating total. Finance cost is added back here because the interest itself may be shown with financing.'],
      ['What if I have only one balance sheet?', 'The change in working capital cannot be computed. The calculator uses zero for a missing opening and tells you.'],
      ['Is this the Companies Act format?', 'It is the indirect method in the same order an owner can follow. A company that must file a cash flow statement should still map the lines to the format its financials use.'],
    ],
    next: toolNext('/tools/ratio-analysis-calculator', 'Open the ratio calculator', 'The cash-flow view sits under the ratios, from the same figures.'),
  },
  {
    slug: 'working-capital-management',
    title: 'Working Capital for Small Businesses: Limits and Freeing Cash',
    h1: 'Working capital for small businesses: how much you need, how banks lend, and 10 ways to free cash',
    description: 'Net working capital, the cash cycle, the turnover method up to ₹5 crore, MPBF, drawing power, and ten levers with a day and a rupee effect.',
    answer: 'Working capital is the money in stock and customer dues, less what suppliers fund. For a limit up to ₹5 crore, one bank method takes 25% of projected turnover, finances 20% and asks you for a 5% margin. Drawing power is then capped by the sanction and by the margins in that letter.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 9, byFounder: true,
    tags: ['Working capital', 'MPBF', 'Cash'],
    html: `<h2>The cycle, in days</h2>
<p>Debtor days plus inventory days minus creditor days is the cash cycle. In the Shree Fasteners sample it is 87 days. Shortening any of the three changes the cash, and they do not free the same rupees. Collecting 10 days faster frees about 10/365 of credit sales. Holding 10 days less stock frees about 10/365 of the cost of goods. The <a href="/tools/working-capital-calculator">working capital calculator</a> names the larger of those moves. The “what if we collect 15 days faster” sum is in <a href="/tools/where-is-my-money-stuck">Where is my money stuck?</a>.</p>
<h2>How a smaller limit is often assessed</h2>
<p>Turnover method, for a working-capital limit up to ₹5 crore: requirement is 25% of projected annual turnover, bank finance is 20%, borrower margin is 5%. <strong>Illustrative.</strong> Projected turnover ₹4 crore: requirement ₹1 crore, bank finance ₹80 lakh, margin ₹20 lakh. Projected turnover ₹12 crore: the method is shown only for reference, because banks usually move to cash flows or to MPBF above ₹5 crore.</p>
<h2>MPBF, labelled as a bank method</h2>
<p>These are the Tandon methods still printed in many CMA files. They are not stated here as a current RBI mandate.</p>
<ul>
<li>Method I: 75% of (current assets minus current liabilities other than the bank).</li>
<li>Method II: 75% of current assets, minus those other current liabilities.</li>
</ul>
<p>In the sample, current liabilities excluding the bank are 160 and the gap is 290. Method I is 217.5. Method II is 177.5. Bank borrowing of 120 sits inside both. A current ratio of 1.33 is often assumed inside method II. Treat 1.33 as that assumption, not as a rule.</p>
<h2>Drawing power</h2>
<p>Your sanction sets the stock margin, the debtor margin, how old a receivable may be, and whether unpaid creditors reduce stock. <strong>Illustrative.</strong> Stock 180, creditors 110, stock margin 25%, eligible receivables 170, debtor margin 40%, sanction 150, outstanding 120. Drawing power is (180 − 110) × 0.75 + 170 × 0.60 = 154.5. The sanction caps it at 150. Headroom is 30. Edit every one of those inputs. Do not treat the sample margins as your bank’s.</p>
<h2>Ten ways to free cash</h2>
<ol>
<li>Invoice the day the goods leave, not at month end.</li>
<li>Chase the oldest ten bills before the average.</li>
<li>Stop selling on open credit to a buyer who is already late.</li>
<li>Match purchase orders to a sales forecast, not to a hope.</li>
<li>Return or discount stock that has not moved. See <a href="/guides/dead-stock-inventory-ageing-in-tally">dead stock in Tally</a>.</li>
<li>Ask for a longer term only from suppliers you pay on time.</li>
<li>Do not use the cash-credit account to fund a fixed asset.</li>
<li>Reconcile the bank every week so the drawing power is real. The weekly habit is in <a href="/guides/tally-weekly-owner-review">the owner’s weekly Tally review</a>.</li>
<li>Put the cycle on the <a href="/guides/monthly-mis-report-format">monthly MIS</a>, with last month beside it.</li>
<li>Before a renewal, write the questions the bank will ask. <a href="/guides/dscr-interest-coverage-ratio">DSCR and interest coverage</a> are two of them.</li>
</ol>
<p>The ratios behind these days are in <a href="/guides/ratio-analysis-formulas">ratio analysis formulas</a> and <a href="/guides/cash-conversion-cycle-from-tally">the cash conversion cycle from Tally</a>.</p>
${note}`,
    faqs: [
      ['What is net working capital?', 'Current assets minus current liabilities. It can be positive while cash is still tight, if the assets are slow stock and slow debtors.'],
      ['What is the 20% plus 5% method?', 'For a limit up to ₹5 crore: bank finance 20% of projected turnover, borrower margin 5%, together 25%.'],
      ['Is MPBF compulsory?', 'No. It is an older bank method that many CMA files still show. The calculator labels it that way.'],
      ['Who sets drawing-power margins?', 'The sanction letter. The tool’s 25% and 40% are inputs you edit, not a standard.'],
    ],
    next: toolNext('/tools/working-capital-calculator', 'Open the working capital calculator', 'See the turnover method, MPBF and drawing power on your figures.'),
  },
  {
    slug: 'dscr-interest-coverage-ratio',
    title: 'DSCR and Interest Coverage: What Banks Read Before a Loan',
    h1: 'DSCR and interest coverage ratio: what banks look at before a loan',
    description: 'How to compute DSCR and interest coverage, a worked example, and how to talk about a 1.25 figure without calling it a rule.',
    answer: 'Interest coverage is EBIT divided by finance cost: how many times operating profit covers interest. DSCR is wider. It adds back depreciation and finance cost to profit after tax, then divides by interest, lease payments and principal repaid.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['DSCR', 'Interest coverage', 'Bank'],
    html: `<h2>Interest coverage</h2>
<p>EBIT ÷ finance cost. In the Shree Fasteners sample, EBIT is 144 and finance cost is 36, so coverage is 4.00. If finance cost is zero, do not show a number. Say there is no finance cost. A loss makes EBIT negative and the ratio negative, which means the operations did not cover interest.</p>
<h2>DSCR</h2>
<p>(Profit after tax + depreciation + finance cost) ÷ (finance cost + lease payments + principal repaid).</p>
<p><strong>Illustrative.</strong> PAT 81, depreciation 24, finance cost 36, principal repaid 20, no lease. Numerator 141. Denominator 56. DSCR 2.52. The principal is in the denominator even though it never passed through the profit and loss. Leaving it out makes the ratio look stronger than the cash that actually left.</p>
<h2>What a bank may say, and what it is not</h2>
<p>Many sanction notes mention a DSCR above 1.25, a current ratio of 1.33 under MPBF method II, or a cap on total outside liabilities to net worth. Those are bank terms. They differ by bank and by scheme. They are not a section of the Companies Act and not a single RBI number this page can quote as “the” rule. In a meeting, say which year’s DSCR you computed, which principal you included, and what changes if next year’s repayment is higher.</p>
<p>Compute both in the <a href="/tools/ratio-analysis-calculator">ratio calculator</a>. The wider cash story is the <a href="/guides/cash-flow-statement-format">cash flow format</a> and <a href="/guides/working-capital-management">working capital</a>. The formulas for the rest of the set are in <a href="/guides/ratio-analysis-formulas">ratio analysis formulas</a>. A renewal file usually also wants the <a href="/guides/monthly-mis-report-format">monthly MIS</a> and, from Tally, the <a href="/guides/mis-report-in-tally">reports that feed it</a>.</p>
${note}`,
    faqs: [
      ['What is the DSCR formula?', 'Profit after tax, plus depreciation and finance cost, divided by finance cost plus lease payments plus principal repaid.'],
      ['How is interest coverage different?', 'Interest coverage ignores principal and depreciation. It is only EBIT divided by finance cost.'],
      ['Is 1.25 the required DSCR?', 'No. Some banks look for a DSCR above 1.25. It is a term in a sanction, not a law. Ask which figure your sanction uses.'],
      ['What if there is no borrowing?', 'Interest coverage is not computed. DSCR is not computed if there is also no lease and no principal. The page shows a dash and says why.'],
    ],
    next: toolNext('/tools/ratio-analysis-calculator', 'Open the ratio calculator', 'DSCR and interest coverage are on the same page as the other ratios.'),
  },
];
