import { j, Job } from './types';
export const SALES: Job[] = [
j('sales','Reply to every new enquiry within 5 minutes','WhatsApp Business + ChatGPT','Recipe',30,'Every enquiry',[
'Ask ChatGPT to write your first reply using the prompt below.','Save it in WhatsApp Business as a greeting message and as a quick reply (type / to use it).','Each morning, check who got the auto-reply but no real answer yet.'],
`Write a first reply for new enquiries to my business. We are a [type of business] in [city] selling [products/services] to [type of customer].
The reply must: thank them by name if known, answer the question we get most ([top question]), and ask the 3 things I need before I can quote: [list them].
Under 60 words. Warm, plain English, no hard sell. Give me 3 versions: one for WhatsApp, one for email, one for a website form.`,
'Prices, delivery times and promises in the reply are ones you can keep. A person replies properly the same day.'),
j('sales','Turn a messy enquiry into a clean quote request','ChatGPT','Chat',5,'Every enquiry',[
'Copy the customer\'s message, voice-note transcript or email thread.','Paste it with the prompt below.','Send the customer the questions it lists before you quote.'],
`Here is an enquiry from a customer: [paste message].
Pull out: what they want, quantity, deadline, location, budget if mentioned, and anything unclear.
Then list the questions I must ask before I can give a firm quote. Keep the questions short enough for one WhatsApp message.`,
'Nothing in the summary was guessed. Anything marked unclear gets asked, not assumed.'),
j('sales','Draft a quotation from your price list','Claude Projects','Recipe',20,'Every quote',[
'Create a Claude Project called "Quotes". Upload your price list, standard terms and one good past quote.','Paste the prompt below into the project instructions.','For each new request, paste the customer\'s requirement and ask for a quote.'],
`You prepare quotations for my business. Use only the price list and terms in this project.
For each request I paste: list the line items with quantity, unit price and amount, tax as per our terms, delivery time, validity and payment terms, then a 3-line covering message.
If an item is not on the price list, say so and do not invent a price. Flag any discount above [x]% for my approval.`,
'Every rate, tax line and delivery date before the quote goes out. You approve any discount.'),
j('sales','Follow up quotes that went quiet','ChatGPT','Chat',10,'Weekly',[
'List quotes sent more than 3 days ago with no reply (customer, item, amount, date sent).','Paste the list with the prompt below.','Send the day-3, day-7 and day-14 messages from your own phone.'],
`I sent these quotations and heard nothing back: [paste list: customer, what was quoted, amount, date sent].
For each, write a day-3, day-7 and day-14 follow-up for WhatsApp. Each must add something useful (a delivery slot, a spec answer, a small alternative), never just "any update?". Under 45 words each.`,
'Any offer or discount mentioned is approved by you. Stop following up when they say no.'),
j('sales','Score and sort this week\'s leads','Google Sheets + Gemini','Recipe',30,'Weekly',[
'Keep leads in one Google Sheet: name, source, what they asked, date, last contact.','Open the sheet, click Gemini in Sheets (or paste the rows into any assistant) and use the prompt below.','Call the top five first on Monday.'],
`Here are this week's leads: [paste rows or use the sheet].
Score each lead from 1 to 5 on how likely they are to buy soon, using: clear need, budget mentioned, deadline, fit with what we sell ([what we sell]).
Give a table: lead, score, one-line reason, next step. Sort highest first. Mark any lead waiting more than 48 hours for a reply.`,
'The score is a guide, not a verdict. Small and new customers still get an answer (check who waited).'),
j('sales','Prepare for a sales meeting in 10 minutes','ChatGPT','Chat',5,'Before each meeting',[
'Note who you are meeting, their business and what they asked about.','Paste with the prompt below the evening before.','Read the objections section out loud once.'],
`Tomorrow I meet [name, role] from [type of company] about [product/service].
Give me: 5 sharp questions to understand their need, 3 objections they are likely to raise with a short honest answer for each, the one thing I should not say, and a one-line close that asks for a clear next step.`,
'Every claim about your product is true and you can back it up.'),
j('sales','Write a proposal from a short brief','Claude','Chat',15,'Every proposal',[
'Write 5–10 lines on what the client needs, or paste their requirement.','Upload one past proposal you liked as the format to copy.','Use the prompt below, then edit scope and price yourself.'],
`Using the attached proposal as my format, write a proposal for [client type] who needs [requirement].
Sections: their problem in their words, what we will do, what is not included, timeline, price as [price or "leave blank"], terms, and why us in 3 lines.
Plain English, no buzzwords, under 2 pages. Mark anything you assumed with [CHECK].`,
'Scope, exclusions and price. Remove every [CHECK] before sending.'),
j('sales','Handle "your price is too high"','ChatGPT','Chat',5,'When it happens',[
'Paste the customer\'s exact words and your price.','Add your real margin so it does not suggest a loss.','Pick the reply that keeps the relationship.'],
`A customer says our price of [amount] for [item] is too high; a competitor quoted [amount if known]. My margin is about [x]%.
Give 4 honest replies: explain the value, offer a smaller option, offer better terms instead of a discount, and a polite walk-away. Under 50 words each. Show the profit effect of any discount you suggest.`,
'You never go below the margin you set. A person decides on any discount.'),
j('sales','Revive old customers who stopped ordering','Google Sheets + ChatGPT','Recipe',30,'Monthly',[
'Export customers with last order date and usual order size.','Filter those who have not ordered for 2× their usual gap.','Paste them with the prompt below and send personal messages yourself.'],
`These customers used to order regularly but have stopped: [paste: name, usual product, usual gap, last order date].
For each, write a short personal message that checks in and gives one useful reason to talk (new stock, a fix to an old problem, a seasonal reminder). No discount unless I add one. Under 40 words each.`,
'Names and past orders are right. Remove personal data before pasting into a free tool.'),
j('sales','Ask for referrals at the right moment','ChatGPT','Chat',10,'After every good job',[
'Pick customers who praised you in the last month.','Use the prompt to write one message per customer.','Send it from your own number within a week of the praise.'],
`Write a short message asking a happy customer for a referral. Context: they said [what they said] after we [what we did].
Ask if they know one other [type of business/person] who has the same problem. Make it easy to say no. Under 45 words. Give 2 versions: WhatsApp and email.`,
'Never offer payment for referrals without written terms. Thank them whether or not they refer.'),
j('sales','Research a big prospect before you call','Grok or ChatGPT search','Chat',10,'Before key calls',[
'Note the company name and city.','Use a search-enabled assistant with the prompt below.','Open the sources it lists and confirm the key facts.'],
`Research [company name] in [city/country] for a sales call. Find: what they sell, size, recent news or hiring, likely problems we could solve with [our product/service], and who usually decides.
List sources with links. Then give me 3 opening lines that refer to something real about them.`,
'Open every source. Never quote a fact you have not confirmed.'),
j('sales','Catch every enquiry in one sheet automatically','Zapier or Make','Agent',60,'Runs on every enquiry',[
'Connect your website form, email and Facebook leads to one Google Sheet with Zapier or Make.','Add an AI step that writes a one-line summary and a suggested first reply in two new columns.','A person sends the reply; the sheet shows who is still waiting.'],
`(AI step inside the automation)
Summarise this enquiry in one line: what they want, how urgent, and any deadline. Then draft a first reply under 60 words that thanks them and asks for [the details we need]. Do not quote prices.
Enquiry: {{message}}`,
'The automation only drafts. A person sends. Check the sheet daily for anything older than 24 hours.'),
j('sales','Write a sales script for your team','Claude','Chat',20,'Once, then refresh quarterly',[
'Paste notes from your best salesperson or your own best call.','Use the prompt below.','Role-play it with the team once and adjust the words they would actually say.'],
`Turn these notes on how our best salesperson sells [product] into a simple call script: [paste notes].
Include: opening line, 4 discovery questions, how to present the price, answers to the 5 most common objections, and how to close. Keep it in plain spoken English; mark lines that should be said in the customer's language.`,
'The team says it sounds like them. No promises the business cannot keep.'),
j('sales','Build a simple upsell list','ChatGPT','Chat',15,'Quarterly',[
'Export last quarter\'s orders (customer, products bought).','Remove customer names; keep a code.','Paste with the prompt and pick 3 offers to try.'],
`Here are last quarter's orders by customer code and product: [paste].
Find products often bought together, customers who buy only one product from a pair, and give me 5 upsell or cross-sell offers with the message to send. Show how many customers each offer fits.`,
'Offers make sense for the customer, not just the margin. Numbers match your sales report.'),
j('sales','Win-loss review of the last 10 quotes','ChatGPT','Chat',20,'Monthly',[
'List your last 10 quotes: won or lost, price, reason if known.','Paste with the prompt.','Change one thing next month and track it.'],
`Here are our last 10 quotations with outcome, value, time to reply and reason given: [paste].
Find patterns: why we win, why we lose, and whether speed of reply or price mattered more. Give 3 changes to try next month and how to measure each.`,
'Reasons come from customers, not guesses. Ask lost customers one question if you can.'),
];
