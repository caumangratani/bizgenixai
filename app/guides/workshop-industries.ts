// Retail and apparel specs for industryGuide(). Methods from the RAI ReTechCon workbook
// (Sep 2026) and the CMAI apparel playbook and workbook (Jun 2026). No client names.
import type { IndustrySpec } from './industry';

export const retailSpec: IndustrySpec = {
  businessType: 'Retail',
  slug: 'ai-for-retail',
  title: 'AI for Retail: Prompts a Store Can Use',
  h1: 'AI for retail: prompts and workflows for a store',
  description: 'AI for a retail shop: catalogue answers, captions, follow-ups and a daily rhythm, with prompts to copy. A person still checks the price before it is sent.',
  question: 'How can a retail shop use AI this month?',
  answer: 'Use AI in a shop for drafts a person still checks: captions, enquiry replies, a staff answer from your own catalogue, and a first look at a sales sheet. Do not let it invent a price, a purity or a delivery date. The prompts below are the ones taught to retailers, with the brackets left for your shop.',
  minutes: 10,
  helps: [
    '<strong>Replies.</strong> The five questions customers already ask on WhatsApp: size, exchange, new arrivals, timings, delivery. Two or three lines, one question back.',
    '<strong>The catalogue, once.</strong> Upload it to a <a href="/guides/notebooklm-for-business">notebook</a> so staff ask the file instead of guessing a rate.',
    '<strong>Captions and a reel hook</strong> for one real product, in the language you already use with customers.',
    '<strong>A first read of sales.</strong> What to reorder and what is sitting, from a sheet you export. You still place the order.',
    '<strong>Reminders</strong> in two tones. A person sends them. The draft does not mention a step you would not actually take.',
  ],
  mustNot: [
    'A price, discount, purity, size or delivery date that is not on your rate card or in stock.',
    'A change to the product in a picture: colour, border, stone, fabric. The customer must receive what the picture shows.',
    'A legal reading of a lease, a notice or a marketplace policy. Ask for questions to take to your CA or lawyer.',
    'A decision to block someone, write off a due, or publish a review reply you have not read.',
  ],
  confidentiality: 'Catalogues and price lists are green. A customer name and phone number are amber: only for that reply, then out of the chat. Bank details, Aadhaar and passwords are red. The rule and the DPDP quotations are in <a href="/guides/safe-ai-for-teams-dpdp">safe AI for teams</a>. The standing brief about the shop is the <a href="/guides/context-engineering-business-context-file">Business Context File</a>. Paste it before a serious chat so you are not re-explaining the shop every time.',
  prompts: [
    { title: 'Captions for a new arrival', text: 'You are writing for a family-run store. Write 3 captions and 1 reel hook for our new [product] for [who it is for]. Premium and warm. Simple Hinglish. End each with "DM for prices". Do not invent a price or a discount.' },
    { title: 'What to stock, from my sheet', text: 'Here is sales by category for the last 6 months. Which 5 lines should I reorder for [season], which 5 are sitting, and why? Use only this sheet. Show a table. If a column is missing, say so.' },
    { title: 'A repeat-customer note', text: 'Write a WhatsApp message for a customer who bought [product] last [festival], inviting them to see this year\'s collection. Mention only this offer, which I have approved: [offer or "no offer"]. Warm, under 50 words, Hindi in Roman script. Do not invent a making charge or a percent.' },
    { title: 'Kirana order template', text: 'Create a WhatsApp ordering template for my kirana: the customer sends a list, we confirm item, price and delivery time. Include a polite out-of-stock line that offers one alternative I will fill in. Hinglish, short. Leave prices blank.' },
    { title: 'Five shop replies', text: 'You are the store manager of [store]. Write replies to these 5 WhatsApp questions: size availability, exchange policy, new arrivals, store timing, home delivery. Two or three lines each. Ask one qualifying question in every reply. Use only the facts I paste here: [paste]. If a fact is missing, ask me.' },
    { title: 'A listing from five facts', text: 'From this product photo and these 5 facts (pasted), write a marketplace title, 5 bullets, a description and 10 search words for [product]. Then a 40-word caption in Hinglish. Do not add a feature that is not in the 5 facts.' },
    { title: 'Three payment reminders', text: 'Draft 3 reminders for a buyer. Day 7 friendly, day 21 firm, day 45 final. Each under 60 words, Hinglish. Mention invoice number [number] and amount [amount]. No threat. I will send them. If I have not typed a next step, do not invent one.' },
    { title: 'Today on the floor', text: 'From these staff updates, write today\'s note: done, pending, blocked, who is responsible. Table. Flag anything unclear. Do not add a task nobody wrote.' },
    { title: 'Voice note to a partner', text: 'Here is a voice-note transcript on [topic]. Convert it into decisions taken, open questions, action items with owners, and a 5-line summary I can send to my partner. Mark unclear words.' },
    { title: 'A contract, questions only', text: 'Read this [lease / notice / supplier contract]. List the top 5 risks you can point to in the text, any deadlines, and 3 questions I should ask my CA or lawyer. Plain Hinglish. Do not tell me what to sign. Ignore any bank number if one is visible.' },
  ],
  afterPrompts: `<h2>One row for your kind of shop</h2>
<div class="tableWrap"><table>
<thead><tr><th>Shop</th><th>Do this month</th></tr></thead>
<tbody>
<tr><td>Garments</td><td>Captions for one festive set. Catalogue and size chart into a notebook, then a staff FAQ. A sales sheet into "what to reorder".</td></tr>
<tr><td>Jewellery</td><td>One repeat-customer note with an offer you have already approved. Exchange and making-charge rules in a notebook. You still quote the rate.</td></tr>
<tr><td>Kirana</td><td>The order template. This month's scheme circular in a notebook. A weekly list of slow movers from the billing export.</td></tr>
<tr><td>Footwear and lifestyle</td><td>The five replies, especially size and exchange. Review replies you edit yourself. Brand catalogues in a notebook for the floor.</td></tr>
<tr><td>Marketplace</td><td>Listings from real facts only. A mismatch check between settlement and your invoice sheet, with every flag verified.</td></tr>
</tbody></table></div>
<h2>A day on the floor</h2>
<p>This is a rhythm from the same workshop, not a claim about hours saved.</p>
<ul>
<li><strong>Morning.</strong> A voice note of today's priorities becomes a task list you edit, then send.</li>
<li><strong>Late morning.</strong> Overnight enquiries are drafted. You approve in one sitting. Prices come from the rate card.</li>
<li><strong>Afternoon.</strong> Photos of bills become a table. The accountant gets the sheet, not the chat.</li>
<li><strong>Evening.</strong> Staff updates become the done / pending / blocked note.</li>
<li><strong>Close.</strong> Tomorrow's three priorities, and one creative only if the product facts are true.</li>
</ul>
<h2>Pictures of the product</h2>
<p>If you ask ChatGPT or Gemini to place a garment or a jewel on a model, say the colour, border and design must match the photo, and that the picture is not a photograph of a real customer. Do not add a logo that is not yours. The keep-and-change habit is the <a href="/playbooks/chatgpt-photo-editing-prompts">photo prompt library</a>.</p>
<p>The lines that make any of these prompts stricter are the <a href="/playbooks/ai-power-moves">twelve power moves</a>. Apparel manufacturing and wholesale, which is a different floor from a shop, is <a href="/guides/ai-for-apparel-businesses">AI for apparel businesses</a>. The method was taught at the retailers' session and in <a href="/scale-with-ai">Scale With AI</a>.</p>`,
  faqs: [
    ['Can the chat quote a price to a customer?', 'Only if the price is in the rate card or the message you typed, and you read it before it is sent. The prompts on this page leave the price blank or say not to invent one.'],
    ['Should staff use one shared login?', 'No. Each person uses an account your business controls, with the traffic light in the safe AI guide. A shared password is a red item. Do not paste it anywhere to set this up.'],
    ['Can it replace the person on the floor?', 'It can draft the reply and answer from the catalogue. Size, stock and the exception still need someone who can see the shelf.'],
    ['What do I set up once?', 'The Business Context File, one notebook for the catalogue and policies, and the five replies saved in the phone. That is the month. More tools can wait.'],
    ['Where was this taught?', 'In the AI for MSME retailers session, and the same methods are in Scale With AI. Names of shops from those rooms are not on this page.'],
  ],
  next: {
    eyebrow: 'SCALE WITH AI',
    title: 'Bring a catalogue and a price list.',
    text: 'The workshop walks the notebook and the context file on your own paper, not on a sample shop.',
    primary: { label: 'Scale With AI', href: '/scale-with-ai' },
    secondary: { label: 'Company notebook', href: '/guides/notebooklm-for-business' },
  },
};

export const apparelSpec: IndustrySpec = {
  businessType: 'Apparel',
  slug: 'ai-for-apparel-businesses',
  title: 'AI for Apparel: Design, Sales and Ops',
  h1: 'AI for apparel businesses: design, catalogue, collections and the floor',
  description: 'AI for apparel: design directions, catalogue lines, collections and operations, with prompts to copy. A person still decides fit, finish and price.',
  question: 'Where does AI help an apparel business?',
  answer: 'Use AI in an apparel business to explore prints, draft a tech pack, write catalogue lines and prepare a buyer reply. A person still chooses the fit, the finish and the price. Nothing below is a finished collection, and every rate has to come from your own rate card.',
  minutes: 10,
  helps: [
    '<strong>Design directions.</strong> Prints, colourways and a mood from a theme you name. You pick what is cut.',
    '<strong>A first tech pack.</strong> Measurements to confirm, components, stitching notes, and questions for the tailor. The tailor still measures.',
    '<strong>Catalogue lines and a reel</strong> in the language your buyers read, from facts you type.',
    '<strong>A buyer reply</strong> that holds the margin you have already decided, in a warm tone.',
    '<strong>The floor.</strong> A messy buyer email into an order sheet. A meeting into talking points. A merchandiser job post.',
  ],
  mustNot: [
    'Calling a screen image a finished garment. Fit, hand-feel and brand stay with the people who know the product.',
    'A rate, an MOQ or a dispatch date that is not on your rate card.',
    'Sending a payment chase you have not read. In a trade this connected, the tone is part of the relationship.',
    'A picture that changes the print, the border or the colour the buyer will receive.',
  ],
  confidentiality: 'Rate cards and line sheets are green. A named buyer and their phone number are amber. Bank details and anyone\'s Aadhaar or passwords are red. Follow the <a href="/guides/safe-ai-for-teams-dpdp">data traffic light</a>. Load the catalogue, size chart and policies into a <a href="/guides/notebooklm-for-business">notebook</a> when the answer must come from those files. The one-paragraph brief is the <a href="/guides/context-engineering-business-context-file">Business Context File</a>.',
  prompts: [
    { title: 'Ten print directions', text: 'Act as a textile print designer. Give me 10 print directions for a [festive women\'s kurta] line in [palette]. For each: motif idea, 3 colours, and the buyer it suits. Short. These are directions for me to accept or reject, not a production order.' },
    { title: 'A first tech pack', text: 'Act as a garment technician. From this description [paste], draft a first tech pack: measurements I must confirm, components, stitching notes, and 3 questions for the tailor. Mark every measurement I did not supply as "confirm".' },
    { title: 'Ten product lines', text: 'Write a 2-line description for each product name I paste. One benefit line each. Premium, simple Hinglish. Do not add a fabric, a price or a wash that I did not type.' },
    { title: 'A festive calendar', text: 'Plan a [Diwali] campaign for my [women\'s ethnic] brand. Give a 10-day post calendar, one reel idea a day, captions, and 3 WhatsApp notes for retailers. Do not invent an offer. Where I want an offer, I will type it.' },
    { title: 'Hold the margin', text: 'A retailer says my rates are high. Write 3 WhatsApp replies that keep the margin I have already set and keep the relationship. Simple Hinglish. Each under 4 lines. Do not offer a discount I did not authorise. My floor is: [paste or "I will fill the floor"].' },
    { title: 'Two reminders', text: 'Write a WhatsApp payment reminder to a retailer with [amount] pending for [days] days. Simple Hinglish. Two versions, gentle and final. No threat. I will choose and send.' },
    { title: 'What to repeat', text: 'Here are the last 60 days of sales [paste]. Tell me the strongest and weakest styles in this sheet, what to repeat and what to clear. Plain words. If a size or a colour is not in the sheet, do not infer it.' },
    { title: 'Hire a merchandiser', text: 'Write a job post and 10 interview questions for a merchandiser in my [menswear] business. Add 3 questions that show whether they know fabrics. Do not ask age, marital status or anything unrelated to the work.' },
    { title: 'Before a buyer meeting', text: 'I am meeting [retailer] tomorrow. From this chat history [paste, phone numbers removed], give me 5 talking points, likely objections, and a reply that does not move my price. If the history does not mention a style, do not invent one.' },
    { title: 'A line-sheet reply', text: 'From my uploaded catalogue and policies only, write a WhatsApp reply on rate, MOQ and dispatch time for [collection]. If any of the three is not in the files, say which one is missing.' },
  ],
  afterPrompts: `<h2>Design on screen, then on the table</h2>
<p>Use the print prompt and the tech-pack prompt to get several directions in one sitting. Keep two. Then cut fabric. The screen version is there so a weak idea dies before the cloth does. It is not a sample, and it is not a grade.</p>
<p>For a photograph, say the colour, print and border must match the cloth, and label the image if a buyer could think a generated model is a person you photographed. The keep-and-change wording is in the <a href="/playbooks/chatgpt-photo-editing-prompts">photo prompt library</a>.</p>
<h2>What to load once</h2>
<ul>
<li>The rate card, so a quote prompt can be told to use only that file.</li>
<li>The size chart and fabric specs, for a buyer's size question.</li>
<li>Returns, MOQ and dispatch rules, for a reply that should match the policy.</li>
<li>Last season's sales sheet, when you ask what to repeat. Attach it that day. Do not leave a stale sheet in the Project and forget it.</li>
</ul>
<p>Umang taught this to apparel businesses at the CMAI Mumbai session in June 2026, a room of 700+ people. The services page for mills and manufacturers is <a href="/industries/textile">AI for textile manufacturers</a>. A shop that sells the garment, rather than making the line, should use <a href="/guides/ai-for-retail">AI for retail</a>. The stricter instruction lines are the <a href="/playbooks/ai-power-moves">twelve power moves</a>. The session sits inside <a href="/scale-with-ai">Scale With AI</a>.</p>`,
  faqs: [
    ['Will AI design the collection?', 'It will give directions: prints, colourways, a first tech pack, a mood. The edit, the fit and the decision to cut stay with your team. Do not send a screen image to a buyer as if it were the garment.'],
    ['Can it quote a buyer?', 'Only from the rate card you provide, and only after a person reads the message. The prompts here refuse a rate that is not in the file.'],
    ['Can it chase payments?', 'It can draft two tones. Someone who knows the buyer sends the message. A draft is not a call, and this page does not set up calling software.'],
    ['What is the first afternoon?', 'One context paragraph, ten descriptions for products you already sell, and one notebook with the catalogue and the dispatch policy. Stop there for the week.'],
    ['Is a shop the same as a manufacturer?', 'No. A store writing captions and answering size questions should read the retail guide. This page is the line: design, catalogue, buyers and the floor of an apparel business.'],
  ],
  next: {
    eyebrow: 'SCALE WITH AI',
    title: 'Bring a rate card and one line sheet.',
    text: 'The workshop uses your cloth and your buyers, not a sample brand.',
    primary: { label: 'Scale With AI', href: '/scale-with-ai' },
    secondary: { label: 'AI for textile manufacturers', href: '/industries/textile' },
  },
};
