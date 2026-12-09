// New guides, 10 Dec 2026 (SEO, AEO & GEO Desk). Register in app/guides/content.ts with
//   import { batch20261210Guides } from './batch-2026-12-10';  and  guides.push(...batch20261210Guides);
// Rules: no rival names, no prices for custom work, approved figures only (2,100+ trained, 110+ AI solutions,
// 60+ organisations, 20+ industries). Voice languages: only those confirmed in
// seo/content/2026-12-10/research/VOICE-LANGUAGES-2026-12-10.md. Growth Intelligence is a Virtual CVO.
import type { Guide } from './content';

const voiceNext: Guide['next'] = {
  eyebrow: 'BIZGENIX AI VOICE AGENT',
  title: 'Hear it on a call in your language',
  text: 'Tell us the call type and the languages your customers speak. We will show a live conversation and the record it creates in your CRM.',
  primary: { label: 'Schedule a live demo', href: '/contact?intent=product&product=voice-ai#contact-form' },
  secondary: { label: 'See the Voice AI agent', href: '/products/voice-ai' },
};

const giNext: Guide['next'] = {
  eyebrow: 'GROWTH INTELLIGENCE',
  title: 'Get the dashboard without building it',
  text: 'Growth Intelligence is our Virtual CVO for businesses on Tally. It reads your books read-only and prepares three decisions a week, with the money attached.',
  primary: { label: 'Book a Growth Intelligence demo', href: '/contact?intent=product&product=growth-intelligence#contact-form' },
  secondary: { label: 'Build your monthly MIS free', href: '/tools/monthly-mis-builder' },
};

const waNext: Guide['next'] = {
  eyebrow: 'WHATSAPP AUTOMATION',
  title: 'Want replies to go out without anyone typing them?',
  text: 'BizChat and our WhatsApp automation answer enquiries, send reminders and update your CRM on the official WhatsApp Business Platform, with a person approving anything sensitive.',
  primary: { label: 'Talk to us about WhatsApp automation', href: '/contact?intent=product&product=bizchat#contact-form' },
  secondary: { label: 'See BizChat', href: '/products/bizchat' },
};

export const batch20261210Guides: Guide[] = [
  {
    slug: 'ai-voice-agent-indian-languages',
    title: 'AI Voice Agent in Hindi, Gujarati and Indian Languages',
    h1: 'AI voice agent and AI calling agent in Hindi, Gujarati and other Indian languages',
    description: 'What an AI voice agent or AI calling agent does for an Indian business, which Indian languages it can speak, and a 50-call test to run before you buy one.',
    question: 'What is an AI voice agent, and can it speak my customers’ language?',
    answer: 'An AI voice agent, also called an AI calling agent, is software that answers and makes phone calls, understands what the caller says, replies in natural speech and records the outcome, such as a booked visit or a payment promise. The Bizgenix AI Voice Agent speaks English, Hindi, mixed Hindi-English (Hinglish) and Gujarati, and the platform also covers Marathi, Tamil, Telugu, Kannada and Malayalam among 40+ listed languages. Test your own language on your own calls before you go live.',
    date: '2026-12-10',
    updated: '2026-12-10',
    tags: ['Voice AI', 'AI Calling Agent', 'Hindi', 'Gujarati', 'Indian languages'],
    minutes: 8,
    byline: 'founder-team',
    html: `
<h2>What an AI voice agent does on a call</h2>
<p>An AI voice agent listens, understands the reply, answers from the script and knowledge you approve, and writes the result into your system. It handles the calls that slip when your team is busy:</p>
<ul>
<li><strong>Inbound enquiries.</strong> Every call is answered, including at night and on Sundays, and the caller’s need is captured.</li>
<li><strong>Outbound follow-up.</strong> New leads are called within minutes, not the next day.</li>
<li><strong>Qualification.</strong> The agent asks the questions your salesperson would ask and saves the answers as data, not a recording nobody hears.</li>
<li><strong>Bookings and reminders.</strong> Site visits, demos and appointments are booked; payment, renewal and appointment reminders go out on schedule.</li>
<li><strong>Hand-off.</strong> When a caller asks something outside the script, the call or the note goes to a named person.</li>
</ul>
<p>An “AI voice agent” and an “AI calling agent” are the same thing for most buyers. Some vendors use “AI calling agent” for outbound campaigns and “voice agent” for inbound support. Ask which call directions are included.</p>

<h2>Which Indian languages it can speak</h2>
<p>Language is where most voice projects in India succeed or fail. Callers in Ahmedabad, Pune or Chennai answer more openly in their own language, and many switch languages in one sentence.</p>
<div class="tableWrap"><table>
<thead><tr><th>Language</th><th>Status for the Bizgenix AI Voice Agent</th></tr></thead>
<tbody>
<tr><td>English</td><td>Supported</td></tr>
<tr><td>Hindi</td><td>Supported</td></tr>
<tr><td>Hinglish (Hindi and English mixed)</td><td>Supported</td></tr>
<tr><td>Gujarati</td><td>Supported</td></tr>
<tr><td>Marathi, Tamil, Telugu, Kannada, Malayalam</td><td>Covered by the voice platform; confirm on your own sample calls in a demo</td></tr>
<tr><td>Other languages and accents</td><td>The platform lists 40+ languages and regional accents; ask for yours and test it</td></tr>
</tbody></table></div>
<p>Whatever the list says, test three things in your language: your customers’ names, your product and place names, and a caller who mixes two languages. A language that is “supported” but mispronounces your best customer’s surname is not ready.</p>

<h2>Hindi and Hinglish calls</h2>
<p>Most Hindi-speaking callers do not speak textbook Hindi. They say “payment kal tak ho jayega” or “site visit Sunday ko rakh do”. Write your script in the language your customers actually use, include common English business words, and check that the agent understands both “haan” and “yes” as the same answer.</p>

<h2>Gujarati calls</h2>
<p>For Gujarat businesses, a Gujarati-first agent is often the difference between a caller who stays and one who hangs up in the first ten seconds. Test it with mixed Gujarati and Hindi, with local place names, and with numbers spoken both ways (“be lakh” and “two lakh”). Our <a href="/guides/gujarati-voice-ai-agent">Gujarati voice AI agent guide</a> has a fuller checklist.</p>

<h2>What it should not do alone</h2>
<p>Negotiation, complaints, legal or medical advice, and any promise outside the approved script. A well-run setup tells callers they are speaking with an AI assistant and offers a person when the question needs judgement.</p>

<h2>The 50-call test before you buy</h2>
<ol>
<li>Pick one call type, for example new-enquiry follow-up.</li>
<li>Write the script, the questions to ask and the hand-off rules.</li>
<li>Run 50 real calls in the languages your customers use, including mixed-language callers.</li>
<li>Check every call: was the information captured correctly, was the next action right, and did unclear calls reach a person?</li>
<li>Count failed calls as well as completed ones. Call volume alone is not a result.</li>
</ol>
<p>Extend the agent to the next call type only when it gets the captured details right on most calls and hands off the rest cleanly.</p>

<h2>What it costs to run</h2>
<p>Expect three parts: a software subscription, talk time per minute and phone-number rental. Integration with your CRM or ERP may be scoped separately. Ask for all three in writing, and ask how minutes are counted. The Bizgenix AI Voice Agent subscription is published on our <a href="/pricing">pricing page</a>.</p>

<h2>How the Bizgenix AI Voice Agent works</h2>
<p>The <a href="/products/voice-ai">Bizgenix AI Voice Agent</a> handles inbound and outbound calls, qualifies leads, books visits and writes each outcome to your CRM, sheet or calendar. It can hand a call to a person by rule, and every call has a transcript. It is one of five Bizgenix AI products, from a team that has built 110+ AI solutions for 60+ organisations. If you want the agent inside a larger workflow, such as a WhatsApp follow-up after the call, see <a href="/ai-agent-development">AI agent development</a> or <a href="/ai-automation">AI automation</a>.</p>
`,
    faqs: [
      ['What is an AI voice agent?', 'Software that holds a phone conversation: it understands what the caller says, replies in natural speech, captures the details and triggers the next step, such as a booking or a CRM update.'],
      ['Is an AI calling agent different from an AI voice agent?', 'Usually not. Some vendors use “calling agent” for outbound calls and “voice agent” for inbound support. Ask which call directions are included in the plan.'],
      ['Which languages does the Bizgenix AI Voice Agent speak?', 'English, Hindi, Hinglish (mixed Hindi and English) and Gujarati. The voice platform also covers Marathi, Tamil, Telugu, Kannada and Malayalam among 40+ listed languages and accents. Test your language on your own sample calls in a demo before go-live.'],
      ['Can an AI voice agent understand Hinglish?', 'Yes, the Bizgenix AI Voice Agent handles mixed Hindi and English. Test it with the phrases your customers actually use, including English business words inside Hindi sentences.'],
      ['Can it speak Gujarati?', 'Yes. Test pronunciation of your customers’ names, local place names and numbers spoken in Gujarati and English before you deploy it.'],
      ['Will customers know they are talking to AI?', 'They should. A good setup says it is an AI assistant at the start and offers a person when the question needs one.'],
      ['What happens when the agent cannot answer?', 'It follows the hand-off rule you set: transfer the call, or end politely and send the note to a named person with the caller’s details.'],
      ['Can it update our CRM or Google Sheet?', 'Yes. Call summaries, outcomes and lead status can be written to a CRM, ERP, sheet or calendar, depending on the software and its APIs.'],
    ],
    next: voiceNext,
  },
  {
    slug: 'mis-dashboard-for-small-business',
    title: 'MIS Dashboard for a Small Business: What to Track',
    h1: 'MIS dashboard for a small business: what to track, in Excel or software',
    description: 'What an MIS dashboard for a small Indian business should show, the 12 numbers to track, Excel or software, and how to build one from Tally in a week.',
    question: 'What should an MIS dashboard show the owner of a small business?',
    answer: 'An MIS dashboard is one screen that shows the owner the numbers that need a decision this week: sales against target, gross margin, cash in the bank, money stuck with customers, money owed to suppliers and stock. Twelve numbers are enough for most small businesses. Start in Excel from your Tally reports; move to software when updating it by hand takes more than an hour a week.',
    date: '2026-12-10',
    updated: '2026-12-10',
    tags: ['MIS Reporting', 'MIS Dashboard', 'Tally', 'Growth Intelligence'],
    minutes: 8,
    byline: 'founder-team',
    html: `
<h2>MIS report and MIS dashboard: the difference</h2>
<p>An <a href="/guides/monthly-mis-report-format">MIS report</a> is the monthly pack: several pages of tables, explanations and variances. An MIS dashboard is the one screen on top of it that shows what changed and what needs attention. The report explains; the dashboard points. Most owners read the dashboard every week and the full report once a month.</p>

<h2>The 12 numbers a small-business MIS dashboard should show</h2>
<div class="tableWrap"><table>
<thead><tr><th>Area</th><th>Number</th><th>Why the owner looks at it</th></tr></thead>
<tbody>
<tr><td>Sales</td><td>Sales this month against target and last month</td><td>Is the month on track?</td></tr>
<tr><td>Sales</td><td>Top 5 customers’ share of sales</td><td>Dependence on a few buyers</td></tr>
<tr><td>Margin</td><td>Gross margin %</td><td>Are prices and purchase costs still working?</td></tr>
<tr><td>Margin</td><td>Expenses against budget</td><td>Which head is running ahead</td></tr>
<tr><td>Profit</td><td>Operating profit for the month</td><td>Did the month make money?</td></tr>
<tr><td>Cash</td><td>Cash and bank balance today</td><td>What you can actually pay</td></tr>
<tr><td>Cash</td><td>Next 4 weeks: money in and money out</td><td>Whether a gap is coming</td></tr>
<tr><td>Customers</td><td>Receivables and overdue above 60 days</td><td>Money stuck with customers</td></tr>
<tr><td>Customers</td><td>Debtor days</td><td>How long customers take to pay</td></tr>
<tr><td>Suppliers</td><td>Payables due in the next 15 days</td><td>What must be paid soon</td></tr>
<tr><td>Stock</td><td>Stock value and slow-moving stock</td><td>Money stuck in the godown</td></tr>
<tr><td>Cycle</td><td>Cash cycle in days</td><td>Debtor days plus stock days minus creditor days, in one number</td></tr>
</tbody></table></div>
<p>Add one or two numbers that only your business has, such as orders in hand for a manufacturer or site collections for a builder. Do not add more than that. A dashboard with 40 numbers is a report.</p>

<h2>Excel or software?</h2>
<div class="tableWrap"><table>
<thead><tr><th></th><th>Excel dashboard</th><th>MIS software or BI tool</th></tr></thead>
<tbody>
<tr><td>Best for</td><td>One company, one person updating it</td><td>Several companies, branches or users</td></tr>
<tr><td>Data</td><td>Exported from Tally each week or month</td><td>Connected to Tally or the ERP</td></tr>
<tr><td>Effort</td><td>An hour or more per update</td><td>Set up once, refreshes itself</td></tr>
<tr><td>Risk</td><td>Copy-paste mistakes, old versions</td><td>Wrong mapping at set-up, if not checked</td></tr>
<tr><td>When to move</td><td colspan="2">When updating takes more than an hour a week, or when you need it daily</td></tr>
</tbody></table></div>

<h2>How to build one from Tally in a week</h2>
<ol>
<li><strong>Day 1.</strong> Pick the 12 numbers above and write where each comes from in Tally (Profit &amp; Loss, Bills Receivable, Bills Payable, Stock Summary, Cash/Bank books).</li>
<li><strong>Day 2.</strong> Export last month’s reports to Excel and build the input sheet. Our free <a href="/tools/monthly-mis-builder">Monthly MIS builder</a> does this from typed figures.</li>
<li><strong>Day 3.</strong> Build the one-screen view: number, target, last month, and an arrow or colour for “needs attention”. Never colour alone: add the word.</li>
<li><strong>Day 4.</strong> Check every number against Tally once. A dashboard nobody trusts is not read.</li>
<li><strong>Day 5.</strong> Read it with your accountant and write three actions with owners and dates.</li>
</ol>

<h2>What to do when the dashboard shows a problem</h2>
<p>Every red number needs a question, an owner and a date. “Debtor days up from 48 to 61” becomes “Call the five largest overdue customers by Friday; Ramesh owns it”. Our <a href="/guides/mis-report-in-tally">MIS report in Tally</a> guide shows the monthly pack behind it, and <a href="/tools/where-is-my-money-stuck">Where is my money stuck?</a> turns five figures into the cash cycle.</p>

<h2>When a dashboard is not enough</h2>
<p>A dashboard shows the number. Someone still has to read it every week and decide. <a href="/products/growth-intelligence">Growth Intelligence</a> is our Virtual CVO for businesses on Tally: it reads the books read-only, shows cash, receivables, payables and stock, and prepares three decisions a week. Read <a href="/guides/chief-value-officer">what a Chief Value Officer does</a> to see the role it fills.</p>
`,
    faqs: [
      ['What is an MIS dashboard?', 'One screen that shows the few numbers an owner must act on this week: sales against target, margin, cash, receivables, payables and stock, each with a comparison and a clear signal when it needs attention.'],
      ['What is the difference between an MIS report and an MIS dashboard?', 'The MIS report is the monthly pack with tables, explanations and variances. The dashboard is the summary screen on top of it that shows what changed and needs a decision.'],
      ['Can I make an MIS dashboard in Excel?', 'Yes. Export the Tally reports, keep one input sheet and one dashboard sheet, and check each number against Tally once. Move to software when updating it takes more than an hour a week.'],
      ['How many KPIs should a small business track?', 'About twelve, plus one or two that only your business has. More than that turns a dashboard back into a report.'],
      ['How often should an owner look at the MIS dashboard?', 'Weekly for cash, receivables and payables; monthly for margin, expenses and profit.'],
      ['Is Growth Intelligence an MIS dashboard?', 'It includes one, but its job is wider: it reads your Tally books every week and prepares the decisions, acting as a Virtual CVO (Chief Value Officer).'],
    ],
    next: giNext,
  },
  {
    slug: 'create-whatsapp-link',
    title: 'How to Create a WhatsApp Link (wa.me) With a Message',
    h1: 'How to create a WhatsApp link with a pre-filled message, and a QR code',
    description: 'Create a WhatsApp chat link (wa.me) with a pre-filled message, turn it into a QR code, and write a greeting and away message that make customers reply.',
    question: 'How do I create a WhatsApp link for my business?',
    answer: 'A WhatsApp link is https://wa.me/ followed by your full number with the country code and no plus sign, spaces or zero, for example https://wa.me/919800000000. Add ?text= and a URL-encoded message to pre-fill what the customer sends. Our free WhatsApp link generator builds the link, a QR code and a suggested greeting in one step.',
    date: '2026-12-10',
    updated: '2026-12-10',
    tags: ['WhatsApp', 'WhatsApp link', 'Free tool', 'WhatsApp automation'],
    minutes: 6,
    byline: 'founder-team',
    html: `
<h2>The WhatsApp link format</h2>
<p>WhatsApp’s click-to-chat link has two parts:</p>
<ul>
<li><strong>The number:</strong> <code>https://wa.me/</code> followed by the country code and the number. For India that is 91 and the 10-digit mobile number: <code>https://wa.me/919800000000</code>. No plus sign, no spaces, no leading zero.</li>
<li><strong>The message (optional):</strong> <code>?text=</code> followed by the message, URL-encoded. Spaces become <code>%20</code>. Example: <code>https://wa.me/919800000000?text=Hi%2C%20I%20want%20a%20quote</code>.</li>
</ul>
<p>The link opens a chat with your number and the message typed in. The customer still taps send. You can make it yourself, or use the <a href="/tools/whatsapp-link-generator">free WhatsApp link generator</a>, which encodes the message for you.</p>

<h2>Where to use a WhatsApp link</h2>
<ul>
<li>The contact button on your website and Google Business Profile.</li>
<li>Instagram and LinkedIn bios.</li>
<li>Email signatures and quotations.</li>
<li>A QR code on your shop counter, visiting card, packaging or exhibition stand.</li>
<li>Ads that end in a chat rather than a form.</li>
</ul>

<h2>Write a pre-filled message that tells you what they want</h2>
<p>The default “Hi” tells you nothing. A pre-filled message should name the product or page, so you know where the chat came from. Use a different message on each page or QR code: “Hi, I saw the 2BHK at Satellite on your website. Is it available?” is better than “Hi”. You can then count chats by source.</p>

<h2>Greeting and away messages</h2>
<p>On the WhatsApp Business app you can set a greeting message for first-time chats and an away message for after hours. Keep both short:</p>
<ul>
<li><strong>Greeting:</strong> thank them, say who will reply and by when, and ask one question that helps you answer faster.</li>
<li><strong>Away message:</strong> give your hours, when they will hear back, and a link for urgent needs.</li>
</ul>
<p>Write them in the language your customers use. The generator suggests a greeting, an away message and three quick replies in English, Hindi, Hinglish or Gujarati.</p>

<h2>When a link is not enough</h2>
<p>A link brings the chat. Someone still has to answer it. If chats wait hours for a reply, or the same five questions come every day, that is a job for <a href="/products/bizchat">BizChat</a> or a <a href="/ai-agent-development">WhatsApp AI agent</a>: it answers on the official WhatsApp Business Platform, captures the lead into your CRM and hands anything sensitive to a person. Our <a href="/guides/whatsapp-automation-for-business">WhatsApp automation guide</a> explains the options.</p>
`,
    faqs: [
      ['How do I create a WhatsApp link?', 'Write https://wa.me/ followed by your number with the country code and no plus sign or spaces, for example https://wa.me/919800000000. Add ?text= and an encoded message to pre-fill the chat.'],
      ['Can I add a message to a WhatsApp link?', 'Yes. Add ?text= and the URL-encoded message. The message appears typed in the chat box; the customer taps send.'],
      ['Does a WhatsApp link work with WhatsApp Business?', 'Yes. The wa.me link works for personal and WhatsApp Business numbers, on phones and on WhatsApp Web.'],
      ['How do I make a WhatsApp QR code?', 'Turn the wa.me link into a QR code. The free generator on this site makes a PNG and an SVG you can print.'],
      ['Is the WhatsApp link generator free?', 'Yes. It runs in your browser, needs no sign-up, and does not store or send your number.'],
      ['Can WhatsApp reply to customers automatically?', 'The WhatsApp Business app has basic greeting and away messages. For replies based on the question, lead capture and reminders, you need an automation on the official WhatsApp Business Platform, such as BizChat.'],
    ],
    next: waNext,
  },
];
