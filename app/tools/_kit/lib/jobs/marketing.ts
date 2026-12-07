import { j, Job } from './types';
export const MARKETING: Job[] = [
j('marketing','Write a month of posts that sound like you','Claude Projects','Recipe',30,'Monthly',[
'Create a Claude Project. Upload 10 of your own past posts or messages you liked, plus your Context File.','Paste the prompt below.','Edit each post in your words before you schedule it.'],
`Using my past posts in this project as the voice to copy, write 12 posts for next month for my [type of business] in [city].
Mix: 4 that teach customers something useful, 3 behind-the-scenes, 3 answers to real customer questions ([list questions]), 2 with a clear offer.
Each under 80 words, one idea, one next step. No hype words, no hashtags walls, no claims I can't prove.`,
'You rewrite anything that does not sound like you, and every claim is provable. Generic posts are the AI flop owners report most.'),
j('marketing','Turn one customer question into 5 pieces of content','ChatGPT','Chat',10,'Weekly',[
'Pick the question customers asked most this week.','Use the prompt below.','Film the video script on your phone; post the rest across the week.'],
`Customers keep asking: "[question]". We are a [type of business].
Create: a 45-second video script I can say to camera, a LinkedIn post, a short X post, a WhatsApp status line, and a 3-question FAQ entry for our website. Same honest answer in all five.`,
'The answer is correct for your current products and policies.'),
j('marketing','Ask happy customers for a Google review','WhatsApp Business + ChatGPT','Recipe',15,'After every job or order',[
'Get your Google review link from your Business Profile.','Use the prompt to write the message; save it as a WhatsApp quick reply.','Send it within 24 hours of a job going well.'],
`Write a short message asking a happy customer for a Google review of my [type of business]. Include the link [link].
Polite, no pressure, under 40 words. Give one version for after a delivery and one for after a service visit.`,
'Never offer rewards for reviews, and never write reviews yourself; platforms ban both.'),
j('marketing','Reply to every review, good and bad','ChatGPT','Chat',5,'Weekly',[
'Copy this week\'s new reviews.','Paste with the prompt.','Post the replies yourself; take bad ones offline by phone.'],
`Write replies to these reviews of my [type of business]: [paste reviews].
Good reviews: thank them, mention one specific thing they said, under 30 words. Bad reviews: calm, take responsibility where fair, no excuses, offer a named person and a phone call, under 60 words.`,
'Do not admit to things that are not true. A person reads the full complaint before replying.'),
j('marketing','Update your Google Business Profile','Gemini','Chat',20,'Monthly',[
'List your services, hours, areas served and one recent job or product.','Use the prompt below.','Paste the description and posts into your profile.'],
`Write a Google Business Profile description (under 750 characters) for my [type of business] in [city], using only these facts: [services, hours, areas, years in business].
Then write 4 short update posts for this month: one offer, one tip, one recent job, one FAQ. Plain words customers would search for.`,
'Hours, services, areas and phone number are current everywhere they appear.'),
j('marketing','Write product or service descriptions','ChatGPT','Chat',15,'When you add products',[
'List each product with key facts (size, material, use, price band).','Use the prompt below.','Check every fact against the spec sheet.'],
`Here are our products with key facts: [paste].
For each, write a 40–60 word description: who it is for, the main benefit, one proof point, and one line on care, use or delivery. Plain English. Do not add any fact I didn't give you.`,
'Every claim matches the spec sheet. Nothing invented.'),
j('marketing','Plan a festive or seasonal campaign','ChatGPT','Chat',20,'Each season',[
'Note the season or festival, your offer, and your budget.','Use the prompt below.','Pick one channel and do it properly instead of five badly.'],
`Plan a [season/festival] campaign for my [type of business] in [city]. Budget about [amount]. Offer: [offer].
Give: the main message in one line, a 3-week calendar (what to post or send, which day, which channel), 3 WhatsApp broadcast messages, and how I will know it worked (one number to track).`,
'Offer terms are final and stock can cover them.'),
j('marketing','Write a WhatsApp broadcast people actually read','ChatGPT','Chat',10,'Each broadcast',[
'Write what you want to say in rough words.','Use the prompt.','Send only to customers who agreed to hear from you.'],
`Turn this into a WhatsApp broadcast for my customers: [rough message].
Under 60 words, starts with what is in it for them, one clear action, one line on how to stop receiving messages. Give 2 versions: friendly and short.`,
'Only send to people who opted in. Offer details and dates are right.'),
j('marketing','Spot what customers are complaining about online','Grok','Chat',10,'Monthly',[
'Open Grok with search on.','Use the prompt with your product category.','Turn the top complaint into a post, product fix or offer.'],
`Search recent posts and discussions about [product category] in [country/region]. What are customers complaining about most this month? Group into themes, give examples with links, and suggest 5 ideas a small [type of business] could act on.`,
'Open the linked posts. Trends from social media are signals, not facts.'),
j('marketing','Make a simple poster or flyer','Canva or ChatGPT images','Chat',20,'When needed',[
'Write the headline, offer, date and contact details.','Use the prompt to get the copy and layout, then build it in Canva (or ask an image tool).','Print one test copy and read it from 2 metres away.'],
`Write the text for a one-page flyer for my [type of business]: headline under 8 words, 3 short benefit lines, the offer [offer], date [date], and contact [contact].
Then describe a simple layout: what goes at the top, middle and bottom, and which one thing should be biggest.`,
'Spelling of names, phone numbers and prices. AI images can garble text; check every word.'),
j('marketing','Write your website\'s home page','Claude','Chat',30,'Once, then yearly',[
'Paste your current home page text (or notes) and your Context File.','Use the prompt below.','Ask two customers if it describes you correctly.'],
`Rewrite the home page for my [type of business] in [city]. Facts: [what we do, for whom, areas, proof such as years or number of customers you can prove].
Sections: headline that says what we do and for whom, 3 reasons to choose us, how it works in 3 steps, FAQs (5), and a clear call to action. Plain words a customer would search for. Mark any claim I need to prove with [PROVE].`,
'Remove every [PROVE] you cannot back with your own numbers.'),
j('marketing','Answer the questions people ask AI about your trade','ChatGPT','Chat',30,'Quarterly',[
'Ask the prompt below to list the questions buyers ask.','Write honest answers on your website FAQ page.','Each month, ask an assistant "who is a good [trade] in [city]?" and note if you appear.'],
`List the 20 questions people most often ask when choosing a [type of business] in [city]. Group them by stage: just looking, comparing, ready to buy.
For each, draft a short honest answer for our FAQ page using our facts: [paste facts]. Mark answers that need a number or proof I must add.`,
'Answers are true for your business. Contact details are consistent everywhere.'),
j('marketing','Repurpose one long video or talk into many posts','NotebookLM or Claude','Chat',15,'After each talk or video',[
'Upload the transcript or video link (NotebookLM can take a YouTube link).','Use the prompt below.','Post one piece a day for a week.'],
`From this transcript, pull out: 5 short quotable lines, 3 practical tips with a one-line explanation each, one 150-word LinkedIn post, and one 6-slide carousel outline (one idea per slide). Use only what was actually said.`,
'Quotes are exact. Nothing is added that was not said.'),
j('marketing','Write a monthly customer newsletter','ChatGPT','Recipe',20,'Monthly',[
'Collect 3 things from this month: a tip, a new product or job, and one customer question.','Use the prompt.','Send it from your email tool to customers who opted in.'],
`Write a short monthly email for customers of my [type of business]. Include: one useful tip about [topic], one update ([update]), one answer to a customer question ([question]), and one soft offer. Under 250 words, subject line options (3), friendly and plain.`,
'Opt-in list only; unsubscribe link present; offer details right.'),
j('marketing','Check a competitor\'s offer and position yours','ChatGPT','Chat',15,'Quarterly',[
'Screenshot a competitor\'s price list, page or ad.','Upload it with the prompt.','Change one thing in your own offer, not ten.'],
`Here is a screenshot of a competitor's offer: [attach]. We sell [our offer] at [our price].
Compare: price, what is included, who it is aimed at, the promise they make. Where are we stronger, where weaker? Suggest 3 honest ways to position our offer, without copying theirs.`,
'Do not copy their text or claims. Your comparison must be fair and true.'),
];
