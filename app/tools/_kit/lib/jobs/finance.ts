import { j, Job } from './types';
export const FINANCE: Job[] = [
j('finance','Plan this week\'s payment follow-ups','ChatGPT','Chat',10,'Weekly',[
'Export your overdue list (customer code, amount, days late) from your accounting software.','Replace names with codes before pasting into a free tool.','Use the prompt; call the top five yourself.'],
`Here is my overdue list: [paste: customer code, amount, days late, last promise].
Rank who to follow up first and why (amount, days late, broken promises). For the top 10, write one short reminder each: polite under 30 days, firm at 30–60, final above 60. Under 45 words each.`,
'Amounts and invoice numbers match your books before anything is sent.'),
j('finance','Send payment reminders automatically, with a check','Google Sheets + Zapier','Agent',90,'Runs daily',[
'Keep invoices in a Google Sheet: customer, contact, amount, due date, status.','In Zapier, each weekday pick rows 7, 14 and 30 days past due and draft a reminder with an AI step.','Drafts land in a sheet or your email drafts; a person sends. At 30 days, the owner calls.'],
`(AI step inside the automation)
Write a payment reminder for invoice {{invoice}} of {{amount}}, {{days}} days past due, to {{customer}}.
7 days: friendly. 14 days: firmer, asks for a payment date. 30 days: says the owner will call. Under 50 words, sounds like a person, never threatening.`,
'A person sends every reminder until 50 have gone out clean, and the owner calls at 30 days. (One owner on Reddit reported days-to-pay falling from 34 to 19 with this setup; their figure, not ours.)'),
j('finance','Reply to "we will pay next week" (again)','ChatGPT','Chat',3,'When it happens',[
'Paste their message and the history of promises.','Use the prompt.','Choose the reply that fits the relationship.'],
`A customer says "we will pay next week" for the [nth] time on [amount], [days] days late.
Write 3 replies: friendly, firm (asks for a specific date in writing), and one that asks for a part payment today. Under 50 words each. Keep the relationship.`,
'Any interest or penalty you mention is in your written terms.'),
j('finance','Read bills and receipts into a table','ChatGPT or Gemini','Chat',5,'Weekly',[
'Photograph bills flat, in good light (or upload PDFs).','Use the prompt.','Paste the table into your sheet or accounting import.'],
`Read these bills [attach photos/PDFs]. Give one row per bill: date, supplier, bill number, description, amount before tax, tax, total, and a CHECK column for anything blurry or unsure. Output as a table I can paste into Excel.`,
'Totals and tax match each bill before you post it in your books.'),
j('finance','Check supplier bills before you pay','ChatGPT','Chat',10,'Before each payment run',[
'Upload the bill, the purchase order and the delivery note.','Use the prompt.','Hold any bill with a mismatch.'],
`Compare these three documents: purchase order [attach], delivery note [attach], supplier bill [attach].
Flag any difference in item, quantity, rate, tax or total. Check the rate against our agreed rate [rate]. Give a table: line, PO, delivered, billed, difference.`,
'Count what you sign for. A person approves every payment.'),
j('finance','Spot duplicates and odd amounts in your invoices','Claude','Chat',15,'Monthly',[
'Export the last 100–300 bills or invoices as CSV.','Upload with the prompt.','Check every flagged row yourself.'],
`Analyse this file of invoices [attach CSV]. Flag: possible duplicates (same supplier, amount and close dates), missing tax, amounts far above that supplier's usual, round numbers that look estimated, and the same supplier on many dates in a week. Table with severity and the row number.`,
'Every flag is a question, not proof. Verify against the original document.'),
j('finance','Make an 8-week cash forecast','ChatGPT','Chat',20,'Weekly',[
'List your bank balance, expected receipts and payments by week.','Use the prompt.','Act on any week that goes below your safety level.'],
`Opening bank balance: [x]. Expected receipts by week: [list]. Expected payments by week (salaries, rent, suppliers, loans, tax): [list].
Build an 8-week cash table and flag weeks where cash drops below [x]. Suggest 3 actions for the worst week (collect, delay, finance).`,
'Receipts are realistic, not best case. Your accountant reviews big decisions.'),
j('finance','Explain your profit and loss in plain words','Claude','Chat',10,'Monthly',[
'Download your P&L for the month and the same month last year.','Upload with the prompt.','Take the 3 questions to your accountant.'],
`Here is my profit and loss for [period] and the same period last year: [attach].
Explain in plain words: where money came from, where it went, what got better, what got worse and the likely reason. Then give 3 questions I should ask my accountant.`,
'Your accountant confirms any conclusion before you act.'),
j('finance','Find which products or customers really make money','ChatGPT','Chat',20,'Quarterly',[
'Export sales by product (and by customer) with price, cost and units.','Use the prompt.','Decide what to push, re-price or drop.'],
`Here are my products with price, cost and units sold last quarter: [paste]. Rank them by total profit, not sales. Flag low-margin best-sellers and products that sell little and earn little. Suggest what to push, re-price or drop, with the profit effect.`,
'Costs include freight, wastage and discounts.'),
j('finance','Should I give this discount?','ChatGPT','Chat',5,'When asked',[
'Note the order value, discount asked and your margin.','Use the prompt.','Offer an alternative before a straight discount.'],
`A customer wants [x]% off an order of [amount]. My gross margin is [y]%.
Show how much extra volume I need to make the same profit, and give 3 alternatives to a straight discount (faster payment, bigger order, longer contract). Show the numbers.`,
'Use your real margin, not a guess.'),
j('finance','Write a price increase message','ChatGPT','Chat',10,'When prices change',[
'Note the new prices, date and the main reason.','Use the prompt.','Tell your biggest customers by phone first.'],
`My costs rose by about [x]%. Write a short, honest message telling regular customers prices go up by [y]% from [date], with one reason and one thing we are doing to help (lock-in period, smaller pack, early order). Under 80 words. Give WhatsApp and email versions.`,
'Numbers and dates are final. Big accounts hear it from a person first.'),
j('finance','Categorise bank statement lines','Claude','Chat',15,'Monthly',[
'Download the statement as CSV or PDF.','Upload with your category list.','Your bookkeeper checks the uncertain lines.'],
`Categorise each line of this bank statement [attach] into: [your categories, e.g. sales, rent, salaries, suppliers, transport, utilities, tax, loan, owner, other].
Add a CONFIDENCE column (high/low) and list all low-confidence lines separately with your best guess.`,
'Remove account numbers before uploading to a free tool. Your bookkeeper signs off.'),
j('finance','Prepare questions for your accountant','ChatGPT','Chat',10,'Before each meeting',[
'List what changed this quarter (new hires, big purchases, loans).','Use the prompt.','Send the list a day before the meeting.'],
`I'm meeting my accountant about [quarter/year end]. This period: [what changed].
List the questions I should ask about tax, cash, profit and anything I may be missing, in plain words, most important first. Note which documents to bring for each.`,
'Your accountant gives the advice; this just makes the meeting faster.'),
j('finance','Compare loan or finance offers','Claude','Chat',15,'When borrowing',[
'Collect the offer letters.','Upload with the prompt.','Ask the lender about anything flagged.'],
`Compare these finance offers [attach]: amount, interest rate, fees, total cost over the term, monthly payment, security, prepayment terms and penalties.
Table them side by side and flag any clause that could hurt me. Which is cheapest in total, and which is most flexible?`,
'Your accountant or adviser reviews before you sign.'),
j('finance','Draft a polite note on a disputed invoice','ChatGPT','Chat',10,'When it happens',[
'Paste the dispute message and the facts.','Attach invoice, delivery note and PO if you have them.','Propose one clear next step.'],
`A customer disputes invoice [number] for [amount], saying [claim]. Our documents show [facts].
Summarise their claim and our evidence side by side, then draft a calm reply that proposes a next step (a call, a credit note for the proven part, or a joint check). Under 100 words.`,
'Facts are checked against the invoice, delivery note and PO.'),
];
