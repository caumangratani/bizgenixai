// Guides for the December 2026 payroll, BRS and calculator tools.
import type { Guide } from './content';

const note = '<p><em>Checked on 8 December 2026 against the sources named in the tool. This is general guidance, not tax, payroll or audit advice. Confirm the figure that applies to you before you pay or file.</em></p>';

const open = (href: string, label: string, text: string): Guide['next'] => ({
  eyebrow: 'FREE TOOL',
  title: text,
  text: 'It runs in your browser. Your figures stay on your device.',
  primary: { label, href },
  secondary: { label: 'All free tools', href: '/tools' },
});

export const toolsBatchCGuides: Guide[] = [
  {
    slug: 'salary-slip-format',
    title: 'Salary Slip Format in India: Every Line Explained',
    h1: 'Salary slip format in India: every line, from gross to net pay',
    description: 'What a salary slip in India should show: earnings, PF, ESI, professional tax, net pay in words, and a free PDF you can make in the browser.',
    answer: 'A salary slip shows the month, the employee, each earning, each deduction, the gross, the total deducted and the net pay. In India the deductions usually include employee PF, employee ESI and professional tax, and the net is written in figures and in words.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['Payroll', 'Salary slip', 'PF'],
    html: `<h2>The lines, in order</h2>
<p>Start with the employer’s name and the month. Then the employee: name, identity number, role and the date of joining if you have it. An attendance line states the days in the month and the days paid. Earnings come next: basic, dearness allowance, HRA, and any other allowance, overtime or bonus. Deductions follow: employee provident fund, employee ESI, professional tax, tax deducted at source, and anything else such as an advance. Gross minus deductions is net pay. Write the net in words as well as figures.</p>
<p>Employer contributions, the employer’s PF, EPS, EDLI, admin and ESI, are not deductions from the employee. Show them in a separate block if you want the cost of employment on the same page.</p>
<h2>A free PDF, on your device</h2>
<p>The <a href="/tools/salary-slip-generator">free salary slip generator</a> builds one payslip, or a sample team of twelve, as a PDF. There is no sign-up. The file is made in the browser.</p>
<p>Related: <a href="/guides/pf-calculation-after-25000-wage-ceiling">PF after the ₹25,000 ceiling</a>, <a href="/guides/professional-tax-slab-by-state">professional tax slabs</a>, <a href="/guides/ctc-to-in-hand-salary">CTC to in-hand</a>, and the <a href="/tools/pf-esi-calculator">PF and ESI calculator</a>.</p>
${note}`,
    faqs: [
      ['What is the difference between gross and net?', 'Gross is the earnings for the month. Net is gross minus the deductions, including employee PF, ESI and professional tax.'],
      ['Does the slip have to show the employer’s PF?', 'The employee needs to see what was deducted from their pay. The employer’s share is useful on the same page, in its own block, so it is not mistaken for a deduction.'],
      ['Can I download a salary slip PDF without signing up?', 'Yes. The generator on this site makes the PDF in the browser. Nothing is uploaded.'],
    ],
    next: open('/tools/salary-slip-generator', 'Open the salary slip generator', 'Make a payslip PDF with PF, ESI and professional tax.'),
  },
  {
    slug: 'pf-calculation-after-25000-wage-ceiling',
    title: 'PF Calculation in 2026: The ₹25,000 Wage Ceiling',
    h1: 'PF calculation in 2026: the ₹25,000 wage ceiling, EPS, EDLI and admin',
    description: 'How employee PF, EPS, employer EPF, EDLI and admin charges are worked after the wage ceiling rose to ₹25,000 on 17 September 2026.',
    answer: 'From 17 September 2026 the EPF wage ceiling is ₹25,000 a month. Employee PF is 12% of the PF base. EPS is 8.33% of wages up to the ceiling, and the Press Information Bureau puts the maximum pension contribution at ₹2,083. The rest of the employer’s 12% goes to EPF.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 8, byFounder: true,
    tags: ['PF', 'EPF', 'Payroll'],
    html: `<h2>What changed on 17 September 2026</h2>
<p>The Press Information Bureau release of 23 September 2026 says the statutory wage ceiling moved from ₹15,000 to ₹25,000 a month, effective 17 September 2026, following gazette S.O. 5109(E). With the ceiling at ₹25,000, 8.33% for pension is ₹2,083 at the cap. Before September 2026 this guide uses ₹15,000, where 8.33% is ₹1,250.</p>
<h2>A worked month at four wage levels</h2>
<p>These use November 2026, so the ceiling is ₹25,000, an EPS member, and PF limited to the ceiling. Amounts are rounded to the nearest rupee.</p>
<div class="tableWrap"><table><thead><tr><th>PF wages</th><th>Employee 12%</th><th>EPS 8.33%</th><th>Employer EPF</th></tr></thead><tbody>
<tr><td>₹10,000</td><td>₹1,200</td><td>₹833</td><td>₹367</td></tr>
<tr><td>₹20,000</td><td>₹2,400</td><td>₹1,666</td><td>₹734</td></tr>
<tr><td>₹25,000</td><td>₹3,000</td><td>₹2,083</td><td>₹917</td></tr>
<tr><td>₹40,000, on the ceiling</td><td>₹3,000</td><td>₹2,083</td><td>₹917</td></tr>
</tbody></table></div>
<p>EDLI is 0.5% of wages up to the ceiling. Admin is 0.5% of the PF base. The EPFO contribution-rate PDF is the source for those percentages. It returned an error when this page was built, so treat them as the rates on that sheet, and open the sheet before you file. An establishment with members has an admin minimum of ₹500 for the month.</p>
<p>September 2026 is worked on the <a href="/tools/pf-esi-calculator">PF and ESI calculator</a> as a whole month at ₹25,000. How to split the days before and after 17 September is not confirmed. The same maths is inside the <a href="/tools/salary-slip-generator">salary slip generator</a>.</p>
<p>Also see <a href="/guides/esi-contribution-rates-and-due-dates">ESI rates</a> and <a href="/guides/ctc-to-in-hand-salary">CTC to in-hand</a>.</p>
${note}`,
    faqs: [
      ['Is the ceiling ₹15,000 or ₹25,000?', '₹25,000 from 17 September 2026. Wage months up to August 2026 still use ₹15,000 on this site’s calculator.'],
      ['What is the maximum EPS?', '8.33% of the ceiling. At ₹25,000 that is ₹2,083, which is the figure in the PIB release.'],
      ['Does everyone pay PF on full salary?', 'Only if you choose PF on full wages. The default on the calculator stops at the ceiling.'],
    ],
    next: open('/tools/pf-esi-calculator', 'Open the PF and ESI calculator', 'See the employee and employer shares for one month.'),
  },
  {
    slug: 'professional-tax-slab-by-state',
    title: 'Professional Tax Slabs 2026: State by State',
    h1: 'Professional tax slabs: Gujarat, Maharashtra, Karnataka and others',
    description: 'Monthly professional tax for Gujarat, Maharashtra, Karnataka, West Bengal, Telangana and Andhra Pradesh, and where this site asks you to type the amount.',
    answer: 'Gujarat charges nil up to ₹12,000 a month and ₹200 above that. Maharashtra distinguishes men and women, and adds a higher amount in February for the top slab. Karnataka is nil below ₹25,000 and ₹200 from ₹25,000, or ₹300 in February.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 8, byFounder: true,
    tags: ['Professional tax', 'Payroll'],
    html: `<h2>Slabs used on the salary slip</h2>
<div class="tableWrap"><table><thead><tr><th>State</th><th>Monthly gross</th><th>Tax</th></tr></thead><tbody>
<tr><td>Gujarat</td><td>Up to ₹12,000</td><td>Nil</td></tr>
<tr><td>Gujarat</td><td>Above ₹12,000</td><td>₹200</td></tr>
<tr><td>Maharashtra, man</td><td>Up to ₹7,500</td><td>Nil</td></tr>
<tr><td>Maharashtra, man</td><td>₹7,501 to ₹10,000</td><td>₹175</td></tr>
<tr><td>Maharashtra, man</td><td>Above ₹10,000</td><td>₹200, or ₹300 in February</td></tr>
<tr><td>Maharashtra, woman</td><td>Up to ₹25,000</td><td>Nil</td></tr>
<tr><td>Maharashtra, woman</td><td>Above ₹25,000</td><td>₹200, or ₹300 in February</td></tr>
<tr><td>Karnataka</td><td>Below ₹25,000</td><td>Nil</td></tr>
<tr><td>Karnataka</td><td>₹25,000 and above</td><td>₹200, or ₹300 in February</td></tr>
<tr><td>West Bengal</td><td>Up to ₹20,000, then bands</td><td>Nil, then ₹100, ₹140, ₹170 or ₹208</td></tr>
<tr><td>Telangana and Andhra Pradesh</td><td>Up to ₹15,000, then to ₹20,000, then above</td><td>Nil, ₹150, ₹200</td></tr>
</tbody></table></div>
<p>Maharashtra’s schedule is the MahaGST PDF updated to 31 March 2025. Karnataka’s FAQ is on the state professional-tax site. Gujarat, West Bengal, Telangana and Andhra Pradesh are taken from notification copies checked on 8 December 2026; open the state notice if the amount will be paid. Tamil Nadu is charged on half-yearly income, and the Madhya Pradesh annual slab was not verified, so the <a href="/tools/salary-slip-generator">salary slip generator</a> asks you to type those amounts.</p>
<p>States with no professional tax stay at nil. Pair this with <a href="/guides/salary-slip-format">the salary slip format</a> and <a href="/guides/pf-calculation-after-25000-wage-ceiling">PF</a>.</p>
${note}`,
    faqs: [
      ['What is professional tax in Gujarat?', 'Nil up to ₹12,000 a month. ₹200 a month above that, from the notification in force since 1 April 2022. Confirm the current notice before you pay.'],
      ['Why is February different in Maharashtra?', 'The top slab is ₹200 in other months and ₹300 in February, for a man above ₹10,000 and for a woman above ₹25,000.'],
      ['Do all states have professional tax?', 'No. Where the state does not levy it, the slip shows nil.'],
    ],
    next: open('/tools/salary-slip-generator', 'Open the salary slip generator', 'Put the state slab on a payslip.'),
  },
  {
    slug: 'ctc-to-in-hand-salary',
    title: 'CTC to In-Hand Salary under the Labour Codes',
    h1: 'CTC to in-hand salary: basic, PF, ESI and what you actually get',
    description: 'How annual CTC becomes monthly in-hand pay: basic at half of gross, employer PF and ESI inside the CTC, and professional tax taken off.',
    answer: 'In-hand pay is gross earnings minus employee PF, employee ESI, professional tax and any tax you deduct. Employer PF, EPS, EDLI, admin and employer ESI sit on top of gross, so they are inside CTC and not inside the employee’s bank credit.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['Salary', 'CTC', 'Payroll'],
    html: `<h2>The parts of CTC</h2>
<p>Annual CTC divided by twelve is the monthly cost. That cost has to hold the gross paid to the employee and the employer’s statutory shares. A split that keeps basic at half of gross means the 50% wage test, basic plus DA plus retaining allowance against total pay, does not add excluded allowances back. HRA at 40% of basic, or 50% if you are using a metro rate, and a special allowance as the balance, is the split the <a href="/tools/salary-slip-generator">salary slip generator</a> offers in CTC mode.</p>
<h2>What leaves the in-hand figure</h2>
<p>Employee PF at 12%, employee ESI at 0.75% when the person is covered, professional tax for the state, and income tax if you enter it. ESI cover depends on the gross at the start of the contribution period, not only on this month. Read <a href="/guides/pf-calculation-after-25000-wage-ceiling">the PF ceiling</a> and <a href="/guides/professional-tax-slab-by-state">the state slabs</a> before you promise a number to a new joiner.</p>
${note}`,
    faqs: [
      ['Is CTC the same as in-hand salary?', 'No. CTC includes what the employer pays on top, such as employer PF and ESI. In-hand is what remains after the employee’s own deductions.'],
      ['Why keep basic at half?', 'Under the wage definition used here, excluded pay above half of total remuneration is added back to wages. A basic at half of gross keeps that add-back at zero.'],
      ['Does the tool deduct income tax?', 'Only if you type a TDS amount. It does not work out the tax on salary.'],
    ],
    next: open('/tools/salary-slip-generator', 'Open the salary slip generator', 'Turn an annual CTC into a monthly in-hand figure.'),
  },
  {
    slug: 'bank-reconciliation-statement-format',
    title: 'Bank Reconciliation Statement Format, with Example',
    h1: 'Bank reconciliation statement format, starting from the books',
    description: 'The BRS format in Excel: start from the book balance, add unpresented cheques, deduct deposits not credited, and reach the bank balance.',
    answer: 'A bank reconciliation statement usually starts with the balance in the books, adds cheques issued but not yet on the statement, deducts deposits not yet credited, deducts bank charges not in the books, and adds interest or receipts not in the books. The result is the balance as per the bank.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['Bank reconciliation', 'BRS', 'Excel'],
    html: `<h2>One worked example</h2>
<p>Books show ₹1,00,000 in favour. Cheques issued and not presented are ₹25,000. Deposits not credited are ₹15,000. Bank charges of ₹500 are not in the books. Interest of ₹1,200 and a customer receipt of ₹8,000 are on the statement only.</p>
<p>₹1,00,000 + ₹25,000 − ₹15,000 − ₹500 + ₹1,200 + ₹8,000 = ₹1,18,700. If the statement also shows ₹1,18,700, the difference is zero.</p>
<h2>Overdraft</h2>
<p>If the books are ₹50,000 overdrawn and cheques of ₹10,000 are not presented, the overdraft as per the bank is ₹40,000. The same additions and deductions apply. The sign is what changes.</p>
<p>The <a href="/tools/bank-reconciliation-statement">free bank reconciliation tool</a> does this sum and can match a CSV. Download the Excel from the page. See also <a href="/guides/why-bank-balance-and-book-balance-differ">why the balances differ</a> and <a href="/guides/bank-reconciliation-in-tallyprime">TallyPrime</a>.</p>
${note}`,
    faqs: [
      ['Which side do I start from?', 'Either. This page starts from the books and arrives at the bank. Starting from the bank reverses each step.'],
      ['Is there a free Excel format?', 'Yes. The tool builds an Excel workbook in the browser, with the statement and the unmatched lines.'],
      ['What if the difference is not zero?', 'A missing line, a wrong sign, or two digits swapped (a difference divisible by 9) are the usual places to look.'],
    ],
    next: open('/tools/bank-reconciliation-statement', 'Open the bank reconciliation tool', 'Build the statement and download it in Excel.'),
  },
  {
    slug: 'bank-reconciliation-in-tallyprime',
    title: 'Bank Reconciliation in TallyPrime',
    h1: 'Bank reconciliation in TallyPrime: import the statement, then check it',
    description: 'How bank reconciliation sits in TallyPrime, what a statement import is for, and how an Excel BRS still helps when the books are in Tally.',
    answer: 'TallyPrime can import a bank statement and reconcile the bank ledger. Use that for books kept in Tally. Use a separate statement when you want the classic BRS on paper, or when the bank book is in Excel.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 6, byFounder: true,
    tags: ['TallyPrime', 'Bank reconciliation'],
    html: `<h2>What TallyPrime is doing</h2>
<p>TallyHelp describes a bank statement import and a reconciliation against the bank ledger, matching on amount, date and the cheque or reference number. Open the current help page before you train a team, because menu labels move between releases: <a href="https://help.tallysolutions.com/bank-reconciliation-tally/">bank reconciliation</a> and <a href="https://help.tallysolutions.com/bank-statement/">bank statement</a>.</p>
<h2>When this site’s tool still helps</h2>
<p>The <a href="/tools/bank-reconciliation-statement">bank reconciliation statement tool</a> reads a CSV or Excel export from the bank and from the bank book. It does not post vouchers into Tally. It lists charges and credits that look missing, so you can post them and reconcile again. It uses the same idea as the <a href="/tools/gst-reconciliation">GST reconciliation tool</a>: several passes, and what is left is what a person checks.</p>
<p>Month-end order is in the <a href="/guides/month-end-close-checklist">close checklist</a>.</p>
${note}`,
    faqs: [
      ['Does this replace Tally’s reconciliation?', 'No. If the books are in TallyPrime, use Tally’s own import and reconcile. This page is the statement and the check.'],
      ['Can I upload a PDF statement?', 'Not in this version. Export CSV or Excel from the bank. The tool says so if you drop a PDF.'],
      ['Will it create vouchers?', 'No. It suggests a ledger in words. You post the voucher yourself.'],
    ],
    next: open('/tools/bank-reconciliation-statement', 'Open the bank reconciliation tool', 'Match a statement to the bank book and download the BRS.'),
  },
  {
    slug: 'why-bank-balance-and-book-balance-differ',
    title: 'Why the Bank Balance and Book Balance Differ',
    h1: 'Why your bank balance and your book balance are not the same',
    description: 'Nine ordinary reasons the bank statement and the cash book disagree, and the one line on the reconciliation that clears each of them.',
    answer: 'The balances differ when one side has recorded a receipt or a payment and the other has not yet, or when the bank has charged a fee or paid interest that the books do not show. A reconciliation lists each of those items until the two balances meet.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['Bank reconciliation', 'Cash'],
    html: `<h2>Nine reasons</h2>
<ol>
<li>Cheques you issued have not been presented.</li>
<li>Cheques you deposited have not been credited.</li>
<li>The bank has charged a fee, including SMS or GST on the fee.</li>
<li>The bank has credited interest.</li>
<li>A customer paid by NEFT, IMPS, UPI or RTGS and the receipt is not in the books.</li>
<li>An EMI or NACH debit hit the account.</li>
<li>A cheque was returned.</li>
<li>The same line was entered twice.</li>
<li>A digit was transposed, which often leaves a difference divisible by 9.</li>
</ol>
<p>Each of the first seven belongs on one side of the <a href="/guides/bank-reconciliation-statement-format">BRS format</a>. The <a href="/tools/bank-reconciliation-statement">reconciliation tool</a> classifies bank narrations with those words and flags a difference divisible by 9. The month-end order is the <a href="/guides/month-end-close-checklist">close checklist</a>.</p>
${note}`,
    faqs: [
      ['Which difference should I clear first?', 'Bank charges and direct credits, because those are yours to post. Cheques not presented belong to the other person, until they go stale.'],
      ['How old is a stale cheque?', 'The tool flags a payment still open after 90 days. Ask the payee before you cancel it in the books.'],
      ['How often should a business reconcile?', 'At least once a month, before the owner reads the cash page of the MIS. Many firms do the current account every week.'],
    ],
    next: open('/tools/bank-reconciliation-statement', 'Open the bank reconciliation tool', 'See which lines are only on one side.'),
  },
  {
    slug: 'month-end-close-checklist',
    title: 'Month-End Close Checklist for a Small Business',
    h1: 'Month-end close checklist: bank, GST, TDS, stock and dues',
    description: 'A short close for the first week of the month: bank reconciliation, GST and TDS, stock, receivables, and the pack the owner reads.',
    answer: 'Close the bank first, then the tax that depends on the books, then stock and the list of who owes you. The owner’s pack is the last step, not the first, because it should use numbers that have been ticked.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['Month-end', 'MIS', 'GST'],
    html: `<h2>Days 1 to 5</h2>
<ol>
<li>Import or export the bank statement and finish the <a href="/guides/bank-reconciliation-statement-format">bank reconciliation</a>. Post charges and missing receipts.</li>
<li>Match purchase credits with the <a href="/tools/gst-reconciliation">GST reconciliation tool</a> before you rely on the input tax credit.</li>
<li>Check TDS deducted in the month against the <a href="/tools/tds-calculator">TDS calculator</a>, and the due date on the <a href="/tools/compliance-calendar">compliance calendar</a>.</li>
<li>Count stock, or at least the items that move the margin. Age what has not moved. The method is in <a href="/guides/dead-stock-inventory-ageing-in-tally">dead stock in Tally</a>.</li>
<li>Age receivables. The cash cycle is the <a href="/tools/where-is-my-money-stuck">where is my money stuck</a> tool.</li>
<li>Assemble the <a href="/guides/monthly-mis-report-format">monthly MIS</a> and the <a href="/guides/tally-weekly-owner-review">owner review</a>.</li>
</ol>
<p>Statutory dates for the month, including PF and ESI by the 15th, stay on the compliance calendar rather than in this list, so a Sunday is not quietly moved.</p>
${note}`,
    faqs: [
      ['What is the first report to finish?', 'The bank reconciliation. Almost every other number assumes the cash book is complete.'],
      ['When is the owner pack due?', 'A practical target is the seventh working day, which is the timing described on the monthly MIS guide. Your own close can be sooner.'],
      ['Does this replace the compliance calendar?', 'No. The calendar holds the filing dates. This list is the work inside the books.'],
    ],
    next: open('/tools/bank-reconciliation-statement', 'Open the bank reconciliation tool', 'Start the close with the bank.'),
  },
  {
    slug: 'ai-prompts-for-chartered-accountants',
    title: 'AI Prompts for Chartered Accountants',
    h1: 'AI prompts for chartered accountants: drafts you still have to check',
    description: 'Copy-paste prompts for a GST notice, a client update, a month-end check and an Excel formula, written so a CA still checks every figure.',
    answer: 'A useful prompt for a chartered accountant names the job, gives the facts, forbids invented numbers, and ends with what a person must check. It does not include a PAN, Aadhaar, GSTIN or a bank account number.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['AI', 'Chartered accountant', 'Prompts'],
    html: `<h2>What to put in the prompt</h2>
<p>Say who you are: the owner, the accountant, or the person writing to a client. Say the task in one line. Paste only the facts you are willing to see in a chat transcript. Ask for a draft, then for three checks. Tell the model to write [CHECK] instead of guessing a section, a date or an amount.</p>
<h2>Jobs that come up every month</h2>
<p>A reply to a GST notice, a paragraph on the monthly MIS, a payment reminder, a Tally month-end list, an explanation of a payslip, a client update, an Excel formula, and a note for a lender. The <a href="/tools/ai-prompt-generator">AI prompt generator</a> fills those from fields in the browser. It does not call a model.</p>
<p>A longer set lives in the <a href="/resources/ai-prompt-library-for-business">prompt library</a>. Formulas are in <a href="/guides/ai-for-excel">AI for Excel</a>. The image prompt that already ranks is a different job: <a href="/playbooks/ai-image-upscale-prompt-without-changing-face">enhancing a photo without changing the face</a>.</p>
${note}`,
    faqs: [
      ['Will the model know the current GST section?', 'Do not assume it does. Put the section you have read into the prompt, and check the draft against the notice.'],
      ['Is the generator free?', 'Yes. No sign-up, and no call to ChatGPT, Claude or Gemini from the page. You copy the text.'],
      ['What should never go into the prompt?', 'PAN, Aadhaar, GSTIN, UAN and a full bank account number. Describe the person instead.'],
    ],
    next: open('/tools/ai-prompt-generator', 'Open the AI prompt generator', 'Build a prompt for ChatGPT, Claude or Gemini.'),
  },
  {
    slug: 'ai-for-excel',
    title: 'AI for Excel: Formulas You Can Check',
    h1: 'AI for Excel: ask for a formula, then test it on a row you know',
    description: 'How to ask an AI tool for an Excel formula, including amount in words in Indian rupees, and how to test the formula before you trust a sheet.',
    answer: 'Ask for the formula, the cell it reads, and one example with the answer you already know. Paste the formula into a spare column and compare. Keep the formula if it matches. Change it if it does not.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 6, byFounder: true,
    tags: ['Excel', 'AI', 'Formulas'],
    html: `<h2>A prompt that is specific enough</h2>
<p>Name the cell, the layout, and the exact words you want. “Amount in words, Indian rupees, lakh and crore, paise, for cell B12” is a job. “Make my sheet better” is not. The <a href="/tools/ai-prompt-generator">prompt generator</a> has an Excel task for that sentence. The spelling of the words themselves is the <a href="/tools/amount-in-words-converter">amount in words converter</a>, and the rules are in <a href="/guides/amount-in-words-in-excel-indian-rupees">amount in words in Excel</a>.</p>
<h2>Test before you fill down</h2>
<p>Use a row whose answer you can work by hand: 32,400 should read as thirty-two thousand four hundred, and 1,00,000 should read as one lakh, not as one hundred thousand, if the sheet is for an Indian invoice. Then try zero, a paise amount, and a number above a crore.</p>
<p>Same habit for a GST or payroll formula. The calculators on this site, including <a href="/tools/gst-late-fee-interest-calculator">GST late fee</a> and <a href="/tools/pf-esi-calculator">PF and ESI</a>, are there so you can compare one row.</p>
${note}`,
    faqs: [
      ['Can an AI formula be wrong and still look neat?', 'Yes. That is why the first test is a number you have already worked. A neat formula that fails 32,400 is not ready to fill down.'],
      ['Does the prompt page send my sheet anywhere?', 'No. You type the layout in words. The sheet stays in Excel.'],
      ['Is there a sign-up?', 'No. The generator runs in the browser.'],
    ],
    next: open('/tools/ai-prompt-generator', 'Open the prompt generator', 'Ask for an Excel formula you can test.'),
  },
  {
    slug: 'amount-in-words-in-excel-indian-rupees',
    title: 'Amount in Words in Excel for Indian Rupees',
    h1: 'Amount in words in Excel: lakh, crore and paise',
    description: 'How Indian rupees are spelt in words, lakh and crore rather than million, with paise, and how to check an Excel formula against a known amount.',
    answer: 'Indian invoices and cheques use lakh (1,00,000) and crore (1,00,00,000), not million. Paise are the two digits after the decimal. A cheque-style line hyphenates numbers such as Thirty-Two and ends with Only.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 6, byFounder: true,
    tags: ['Excel', 'Amount in words', 'Rupees'],
    html: `<h2>The grouping</h2>
<p>Three digits, then two, then two: 1,23,45,678 is one crore, twenty-three lakh, forty-five thousand, six hundred and seventy-eight. International format for the same number is twelve million, three hundred forty-five thousand. Use international only when the reader expects it. A cheque drawn in India should use the Indian line.</p>
<h2>Paise and the word Only</h2>
<p>32400.50 is “Rupees Thirty-Two Thousand Four Hundred and Fifty Paise Only” in the cheque style on the <a href="/tools/amount-in-words-converter">amount in words converter</a>. Without the cheque style, Thirty Two has a space instead of a hyphen. Copy the line and read it against the figure.</p>
<h2>In Excel</h2>
<p>A formula has to handle the last two digits as paise, and it has to know lakh and crore. Ask for it with the <a href="/guides/ai-for-excel">AI for Excel</a> prompt, then test 0, 32,400, 32,400.50, 1,00,000 and 1,00,00,000 before you fill the column. The same words appear on a payslip from the <a href="/tools/salary-slip-generator">salary slip generator</a>.</p>
${note}`,
    faqs: [
      ['Is 1,00,000 “one lakh” or “one hundred thousand”?', 'One lakh, on an Indian invoice or cheque. One hundred thousand is the international spelling of the same number.'],
      ['Where do paise go?', 'After the rupees, with the word “and”, then the paise in words. Fifty paise is 0.50.'],
      ['Can I copy the line for free?', 'Yes. The converter has a copy button and does not ask you to sign up.'],
    ],
    next: open('/tools/amount-in-words-converter', 'Open the amount in words converter', 'Copy a cheque-style line for any rupee amount.'),
  },
  {
    slug: 'gst-late-fee-and-interest-explained',
    title: 'GST Late Fee and Interest: Sections 47 and 50',
    h1: 'GST late fee and interest: what section 47 and section 50 actually say',
    description: 'Section 47 late fee of ₹100 a day up to ₹5,000, and section 50 interest at a ceiling of 18% on cash tax. What this site does not apply, and why.',
    answer: 'Section 47 of the CGST Act sets a late fee of ₹100 for every day, up to ₹5,000, for a late GSTR-1 or GSTR-3B. Section 50 caps interest at 18% a year and, for a late return filed before proceedings, charges it on the tax paid from the cash ledger.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 8, byFounder: true,
    tags: ['GST', 'Late fee', 'Interest'],
    html: `<h2>The late fee in the Act</h2>
<p>The CBIC text of section 47, opened on 8 December 2026, says a person who fails to furnish the details required under section 37 or the returns required under section 39 by the due date pays one hundred rupees for every day, subject to a maximum of five thousand rupees. GSTR-1 is the section 37 statement. GSTR-3B is the section 39 return used in practice. That is the Central tax figure. A State GST Act can levy a parallel fee. This site does not add a State amount, because each State Act was not opened for the calculator.</p>
<h2>What the portal may show instead</h2>
<p>Central notifications waive part of this fee, including a lower amount for a nil return and caps that depend on turnover. Those notification PDFs did not open while the <a href="/tools/gst-late-fee-interest-calculator">GST late fee calculator</a> was built, so the calculator does not apply them. If the portal shows a smaller fee, the notification is the reason. Do not treat the Act figure as the amount to pay until you have looked.</p>
<h2>Interest</h2>
<p>Section 50, also opened on 8 December 2026, says interest at such rate, not exceeding eighteen per cent, as may be notified. For tax declared in a return filed after the due date, and before proceedings under section 73, 74 or 74A, the proviso charges interest on the portion paid by debiting the electronic cash ledger. The calculator uses 18% as that ceiling, a 365-day year, and the days from the due date to the filing date. Notification 13/2017-Central Tax, which notifies the rate, did not open in this build.</p>
<p>Due dates are in <a href="/guides/gst-return-due-dates">GST return due dates</a>. The <a href="/tools/compliance-calendar">compliance calendar</a> keeps the dates that match your profile.</p>
${note}`,
    faqs: [
      ['Is the late fee ₹50 a day or ₹100?', 'The CGST Act says ₹100 a day, capped at ₹5,000. A lower daily amount comes from a waiver notification. This calculator uses the Act until that notification is read.'],
      ['Is interest charged on the whole liability or the cash part?', 'For a late return filed before those proceedings, the proviso to section 50(1) limits interest to the part paid from the electronic cash ledger.'],
      ['Does a nil GSTR-3B cost the same?', 'Not always. A waiver often reduces a nil return. That reduced cap is not in the calculator, and the page says so.'],
    ],
    next: open('/tools/gst-late-fee-interest-calculator', 'Open the late fee calculator', 'Work the section 47 fee and the section 50 interest.'),
  },
  {
    slug: 'esi-contribution-rates-and-due-dates',
    title: 'ESI Contribution Rates and the Due Date',
    h1: 'ESI contribution: 0.75%, 3.25%, the wage ceiling and the 15th',
    description: 'Employee and employer ESI rates, the ₹21,000 ceiling, the ₹176 daily-wage rule, contribution periods, and payment by the 15th of the next month.',
    answer: 'ESI is 0.75% from the employee and 3.25% from the employer, on the gross wages paid, when the employee is covered. The wage ceiling used for cover is ₹21,000 a month, or ₹25,000 where a disability applies. Payment is due within 15 days of the month end.',
    date: '2026-12-08', updated: '2026-12-08', minutes: 7, byFounder: true,
    tags: ['ESI', 'ESIC', 'Payroll'],
    html: `<h2>Rates and the ceiling</h2>
<p>The ESIC contribution page is the source for 0.75% and 3.25%, for the ₹21,000 gross ceiling, for ₹25,000 where the employee has a disability, and for no employee share when the average daily wage is ₹176 or less. That page did not load while this guide was written. The <a href="/tools/pf-esi-calculator">PF and ESI calculator</a> uses those figures and says so. Rounding to the next higher rupee is how the worked examples are done. That rounding step was not on a page we could open.</p>
<h2>Contribution periods</h2>
<p>The periods are 1 April to 30 September and 1 October to 31 March. Cover is decided at the start of the period, or on joining. An employee who crosses the ceiling in December, having been covered on 1 October, stays covered until 31 March. April is a new test.</p>
<h2>When to pay</h2>
<p>ESIC asks for the contribution within 15 days of the end of the month. The <a href="/tools/compliance-calendar">compliance calendar</a> carries that date next to PF, which is also the 15th. The payslip that shows the employee share is the <a href="/tools/salary-slip-generator">salary slip generator</a>. PF itself is in <a href="/guides/pf-calculation-after-25000-wage-ceiling">the ceiling guide</a>.</p>
${note}`,
    faqs: [
      ['Who pays the 3.25%?', 'The employer, on top of gross. It is not deducted from the employee. The employee’s 0.75% is the deduction, unless the daily wage is ₹176 or less.'],
      ['Does a raise in December end ESI cover?', 'Not if the person was covered at the start of the October-to-March period. Cover is looked at again in April.'],
      ['When is the challan due?', 'Within 15 days of the month end. Confirm the current ESIC instruction if the 15th is a Sunday. This guide does not move the date.'],
    ],
    next: open('/tools/pf-esi-calculator', 'Open the PF and ESI calculator', 'Work the employee and employer ESI on one gross.'),
  },
];
