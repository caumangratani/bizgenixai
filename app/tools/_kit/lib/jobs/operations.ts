import { j, Job } from './types';
export const OPERATIONS: Job[] = [
j('operations','Compare supplier quotes side by side','Gemini or ChatGPT','Chat',10,'Each purchase',[
'Upload or paste the quotes.','Use the prompt.','Negotiate with the best two.'],
`Compare these supplier quotes [attach/paste]. Table them on: price per unit, tax, freight, delivery time, payment terms, warranty and minimum order. Work out the total landed cost for [quantity].
Tell me what to negotiate with the best two, and which terms to get in writing.`,
'Read the original quotes for anything the table missed.'),
j('operations','Write a purchase order from a WhatsApp message','ChatGPT','Chat',5,'Each order',[
'Paste the supplier\'s message or your rough list.','Use the prompt.','Check rates against the agreed price list before sending.'],
`Turn this into a purchase order: [paste]. Include: PO number [number], supplier, items with quantity, agreed rate and amount, delivery date and address, payment terms, and special instructions. Mark anything unclear with [CHECK].`,
'Rates and quantities match what you agreed. Remove every [CHECK].'),
j('operations','Find slow-moving and dead stock','Google Sheets + Gemini','Chat',15,'Monthly',[
'Export stock with quantity, value and last sale date.','Use the prompt.','Decide: discount, return, bundle or write off.'],
`Here is my stock list with item, quantity, value and last sale date: [paste].
Flag items with no sale in 90+ days and items holding more than [n] months of stock. Total the money tied up. Suggest an action for each group: bundle, discount, return to supplier or stop reordering.`,
'Physical count matches the system for the items you act on.'),
j('operations','Set reorder levels for your top items','ChatGPT','Chat',20,'Quarterly',[
'Export 6 months of sales for your top 30 items and supplier lead times.','Use the prompt.','Put the reorder level next to each item in your system.'],
`For each item, here are monthly sales for 6 months and the supplier lead time in days: [paste].
Suggest a reorder level and reorder quantity with a small safety buffer, and explain the method in one line. Flag seasonal items where an average would be wrong.`,
'Sense-check against what your storekeeper knows about each item.'),
j('operations','Map an order from enquiry to payment','Claude','Chat',20,'Once',[
'Write the steps an order goes through and roughly how long each takes.','Use the prompt.','Fix the biggest delay first.'],
`Here is how an order moves through my [type of business] from enquiry to payment: [steps with rough times and who does each].
Where is the biggest delay and why? Which steps are repeated or wait on one person (often the owner)? Suggest 3 cheap fixes and which could be done by AI with a person checking.`,
'Your team agrees the times are realistic.'),
j('operations','Write a daily checklist for opening or closing','ChatGPT','Chat',10,'Once',[
'Walk through opening or closing and note what you check.','Use the prompt.','Print it; ask the team to tick it daily for a week.'],
`Write a daily [opening/closing] checklist for my [type of business]. Things we check: [list]. Group by area, put safety and cash items first, and keep it to one page with tick boxes.`,
'Safety items reflect your local rules.'),
j('operations','Write a quality check sheet','Claude','Chat',15,'Per product or service',[
'List what "good" looks like and the usual faults.','Use the prompt.','Use it on the next 20 jobs and refine.'],
`Write a quality check sheet for [product/service] at my business. Good looks like: [describe]. Common faults: [list].
For each check: what to look at, pass/fail rule, and what to do if it fails. One page.`,
'The person who does the work agrees the rules.'),
j('operations','Read a delivery note or register page into a sheet','ChatGPT or Gemini','Chat',5,'Daily',[
'Photograph the page flat, in good light.','Use the prompt.','Paste into your sheet.'],
`Read this photo of a [delivery note/register page] [attach]. Turn it into a table with these columns: [columns]. Add a CHECK column for anything you can't read clearly. Don't guess numbers.`,
'Spot-check 3 rows against the paper every time.'),
j('operations','Plan delivery routes for the day','ChatGPT','Chat',10,'Daily',[
'List today\'s deliveries with area, time windows and size.','Use the prompt.','Your driver adjusts for traffic and local knowledge.'],
`Here are today's deliveries: [list: area, time window, size]. I have [n] vehicles that leave from [location] at [time].
Group them into routes that respect the time windows, put the order of stops, and flag any delivery that probably can't make its window.`,
'Drivers know the roads; their changes win. Use a maps app for the final route.'),
j('operations','Write a clear supplier complaint','ChatGPT','Chat',5,'When needed',[
'Note what went wrong with dates, quantities and photos.','Use the prompt.','Ask for a specific fix by a specific date.'],
`Write a firm, professional message to a supplier about [problem: short supply, late delivery, damaged goods]. Facts: [facts]. What we want: [replacement/credit/discount] by [date].
Under 120 words, no threats, include a clear next step.`,
'Facts match your records and photos.'),
j('operations','Schedule production or jobs for the week','Claude','Chat',20,'Weekly',[
'List orders with due dates, hours needed and which machine or person.','Use the prompt.','Review with your supervisor before sharing.'],
`Plan next week's jobs. Orders: [list with due date, hours, machine/person needed]. Capacity: [hours per machine/person per day].
Make a day-by-day schedule that meets due dates, flag any order that will be late, and suggest what to move or outsource.`,
'Your supervisor checks it against what is really possible on the floor.'),
j('operations','Write a maintenance schedule for equipment','ChatGPT','Chat',15,'Once',[
'List your machines, vehicles or equipment with age and usage.','Use the prompt.','Put the dates in a shared calendar.'],
`Create a simple maintenance schedule for: [list equipment with age and daily usage].
For each: daily, weekly, monthly and yearly checks in plain words, who does it, and warning signs to report. One table.`,
'Follow the manufacturer\'s manual where it differs.'),
j('operations','Run a weekly operations report','ChatGPT scheduled task','Agent',30,'Weekly',[
'Each Friday, paste or connect the week\'s numbers (orders, deliveries, complaints, stock-outs).','Set a scheduled task in ChatGPT (or a calendar reminder) to ask for the report.','Read it Monday morning; pick one action.'],
`Each week I'll give you: orders received, orders delivered on time, late deliveries with reasons, complaints, stock-outs. Compare with last week, list what changed, the likely reasons, and 3 actions ranked by impact. Keep it to one screen.`,
'The numbers come from your system, not memory.'),
j('operations','Prepare for a stock count','ChatGPT','Chat',15,'Before each count',[
'Note the areas, item groups and people available.','Use the prompt.','Count in pairs, as the book recommends.'],
`Plan a stock count for my [type of business]: areas [list], item groups [list], [n] people, [hours] available.
Give: who counts what (in pairs), the order to count in, how to record, how to handle items in transit or damaged, and how to investigate differences above [x].`,
'Two people at every count. Photograph damaged stock.'),
j('operations','Turn your best person\'s know-how into a guide','NotebookLM','Recipe',30,'Once per expert',[
'Record your best person explaining how they handle tricky cases.','Upload the transcripts and any notes to a notebook.','New staff ask the notebook first, then the expert.'],
`(Ask inside the notebook)
Write a "how we handle tricky cases" guide from these recordings. For each case: the situation, what the expert checks, what they decide and why, and when to call a person. Quote the source.`,
'The expert reviews the guide. Know-how is no longer locked in one head.'),
];
