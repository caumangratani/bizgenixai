import { j, Job } from './types';
export const SERVICE: Job[] = [
j('service','Build an FAQ assistant from your own documents','NotebookLM','Recipe',30,'Once, then daily use',[
'Create a notebook and upload your price list, policies, product sheets and past answers.','Ask it customer questions; it answers only from your documents and shows the source.','Share it with your front-desk team as their first stop.'],
`(Ask inside the notebook)
A customer asks: "[question]". Answer only from the uploaded documents, in under 60 words, in friendly plain English. Quote the source. If the documents don't answer it, say "I need to check with the team" and tell me what is missing.`,
'Answers cite your documents. Gaps found become new FAQ entries. A person answers anything not covered.'),
j('service','Write replies to your 20 most common questions','ChatGPT','Chat',30,'Once, then refresh quarterly',[
'List the 20 questions your team answers most.','Use the prompt.','Save the answers as WhatsApp quick replies or email templates.'],
`These are the questions customers of my [type of business] ask most: [paste list].
Write a short, friendly answer for each (under 50 words), using our facts: [prices, timings, policies]. Mark any question where a person should answer instead, and why.`,
'Every answer is accurate for current prices and policies.'),
j('service','Draft a reply to an angry customer','Claude','Chat',5,'When it happens',[
'Paste the complaint exactly as written.','Add what actually happened (facts only).','Call the customer if you can; use the draft for the written follow-up.'],
`A customer sent this complaint: [paste]. What actually happened: [facts].
Draft a reply that: acknowledges how they feel in one line, states the facts without blame, says exactly what we will do and by when, and names the person who will call. Under 90 words. No ticket numbers, no templates feel.`,
'A named person sends it. Never auto-send complaint replies.'),
j('service','Sort customer feedback into themes','ChatGPT','Chat',15,'Monthly',[
'Collect reviews, complaints and comments from the month.','Remove names and phone numbers.','Paste with the prompt; fix the top theme this month.'],
`Here is this month's customer feedback (names removed): [paste].
Group it into themes with a count for each, quote one example per theme, give the likely root cause, and one fix we can make this month. Rank by how much each theme hurts repeat business.`,
'Data is anonymised. Counts match the feedback you pasted.'),
j('service','Send appointment confirmations and reminders','Google Calendar + Zapier','Agent',60,'Runs before every appointment',[
'Keep appointments in Google Calendar with the customer\'s phone or email in the event.','In Zapier, send a confirmation 48 hours before and a reminder the morning of.','Flag anyone who doesn\'t confirm so a person can call.'],
`(Message text for the automation)
Write a 48-hour confirmation and a same-day reminder for appointments at my [type of business]. Include date, time, address, what to bring, and how to reschedule. Under 40 words each, friendly. Customer replies "YES" to confirm.`,
'Check the first 10 messages by hand, and a person calls anyone who doesn\'t confirm. (One owner on Reddit reported no-shows falling from about 12% to 3%; their figure, not ours.)'),
j('service','Write a follow-up after every job or delivery','ChatGPT','Recipe',15,'After every job',[
'Use the prompt to write the message once.','Save it as a template in WhatsApp Business or your email tool.','Send it within 24 hours of each job.'],
`Write a follow-up message for after we finish a job or delivery. It thanks the customer, asks if everything is as expected, tells them who to call if not, and includes our review link [link]. Under 50 words. Give a WhatsApp and an email version.`,
'Send only after the job is truly finished. Any problem reported gets a call, not another message.'),
j('service','Translate replies for customers in their language','ChatGPT or Gemini','Chat',2,'When needed',[
'Write your reply in English.','Use the prompt with the customer\'s language.','If you can, have a staff member who speaks it read it first.'],
`Rewrite this message for a customer who reads [language]. Same meaning and tone, simple everyday words, not formal textbook language: [paste message]. Then give a back-translation into English so I can check the meaning.`,
'Check the back-translation. Important terms (price, dates, warranty) are exactly right.'),
j('service','Make a returns and refunds policy page','Claude','Chat',20,'Once',[
'Note how you actually handle returns today.','Use the prompt.','Have your accountant or lawyer read it if refunds are large.'],
`Write a clear returns and refunds policy for my [type of business], based on how we actually work: [notes].
Include: what can be returned, time limit, condition, how refunds are paid and how long they take, exceptions, and who to contact. Plain English, under 300 words, then a 2-line summary for WhatsApp.`,
'It matches what you really do and the consumer law where you sell.'),
j('service','Answer a technical or product question fast','NotebookLM','Chat',5,'When asked',[
'Upload the product manual or spec sheets to a notebook once.','Ask the customer\'s question.','Send the answer with the page reference.'],
`A customer asks: "[question about product]". Answer from the manuals only, in plain words a non-expert understands, under 80 words. Give the page or section. If the manuals don't cover it, say so.`,
'Safety, warranty and compatibility answers are checked by a person who knows the product.'),
j('service','Write a "where is my order" update','ChatGPT','Chat',3,'When asked',[
'Check the real status first.','Use the prompt with the facts.','Send it with a date you can keep.'],
`Write a short update for a customer asking where their order is. Facts: ordered [date], status [status], new expected date [date], reason [reason]. Apologise once if late, give the new date, and say what we will do if it slips again. Under 50 words.`,
'Status and new date come from your system or supplier, not a guess.'),
j('service','Turn complaints into a weekly fix list','Google Sheets + ChatGPT','Recipe',30,'Weekly',[
'Log every complaint in a sheet: date, type, what happened, fixed or not.','Each Friday paste the week\'s rows into the prompt.','Assign one owner per fix.'],
`Here is this week's complaint log: [paste rows].
Give me: complaints by type with counts, anything repeated from last week ([paste last week's summary]), the 3 fixes that would prevent the most complaints, and a suggested owner for each by role.`,
'Each fix has a named owner and a date. Check next week whether it happened.'),
j('service','Write a welcome message for new customers','ChatGPT','Recipe',10,'Every new customer',[
'Use the prompt once.','Save it as a WhatsApp quick reply or email template.','Send on the day of the first order.'],
`Write a welcome message for new customers of my [type of business] in [city]: thanks, what happens next, who to contact (name and number), how to pay, and one useful tip. Under 80 words.`,
'Contact and payment details are correct.'),
j('service','Check every reply before it goes out','Claude','Chat',2,'For important replies',[
'Paste your draft reply and the customer\'s message.','Use the prompt.','Fix what it flags, then send.'],
`Check my reply before I send it. Customer's message: [paste]. My reply: [paste].
Does it answer every question they asked? Is anything unclear, rude, or a promise we might not keep? Suggest a tighter version under the same length. Don't change facts.`,
'You decide the final words. The AI checks; it doesn\'t send.'),
j('service','Write a script for a difficult phone call','ChatGPT','Chat',5,'Before hard calls',[
'Note the situation and what you want from the call.','Use the prompt.','Make the call yourself.'],
`I need to call a customer about [situation: a delay, a mistake, a price change]. I want [outcome].
Give me a short script: how to open, the facts to share, one question to ask, how to handle anger, and how to agree a next step. Kind and direct.`,
'Facts are confirmed before the call. Note what was agreed afterwards.'),
];
