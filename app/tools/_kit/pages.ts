// SEO copy for the free tools rebuilt from the 4 PM AI Owner Toolkit under /tools.
// Address map and page template: seo-aeo/4pm/4pm-change-list-2026-12-06.md ("Plan change" section).
// The toolkit itself stays at 4pmaiowner.bizgenix.ai (Umang, 6 Dec 2026); these pages carry their own wording.
// Facts only: no prices, no outside statistics. Next steps link to our own product and service pages.

export type KitPage = {
  slug: string;
  /** Catalog group on /tools (app/tools/catalog.ts). */
  group: 'gst-tax' | 'payroll-hr' | 'documents' | 'finance' | 'ai';
  name: string;
  /** Short line for the /tools card. */
  card: string;
  time: string;
  title: string;
  description: string;
  h1: string;
  /** Two-sentence answer under the H1. */
  lead: string;
  whatTitle: string;
  whatIntro: string;
  items: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  next: { label: string; href: string; cta: string };
  related: { label: string; href: string }[];
};

const PRIVACY_FAQ = { q: 'Is my data saved or sent anywhere?', a: 'No. The tool runs in your browser. Numbers you type and files you drop are read on your own device and are not uploaded to Bizgenix AI or anyone else.' };
const HUB = { label: 'All free tools', href: '/tools' };
const JOBS = { label: '101 AI jobs for business owners', href: '/tools/ai-jobs' };

export const KIT_PAGES: KitPage[] = [
  {
    slug: 'six-leak-check', group: 'ai', time: '2 minutes',
    name: 'The Six-Leak Check',
    card: 'Twelve quick answers show which of the six leaks costs your business most, and the three AI jobs to start with.',
    title: 'Six-Leak Check: Where Is Your Business Leaking? | Bizgenix AI',
    description: 'Free 2-minute leak check for business owners. Answer 12 questions to see which of six leaks costs you most and the three AI jobs to start with.',
    h1: 'The six-leak check: find where your business leaks first.',
    lead: 'Owner-run businesses lose time and money in six places: leads, cash, hours, control, visibility and knowledge. Answer 12 quick questions and see which leak is biggest for you, with the three AI jobs that fix it first.',
    whatTitle: 'The six leaks.',
    whatIntro: 'From the book The 4 PM AI Owner. Each leak has its own warning sign.',
    items: [
      { title: 'Leads', text: '"Enquiries wait. Quotes go quiet." Replies, follow-ups, reviews and proposals.' },
      { title: 'Cash', text: '"Sales are up. Cash is tight." Reminders, late payers, forecasts and price changes.' },
      { title: 'Hours', text: '"Everything waits for me." Inbox, meetings, replies, rotas and paperwork.' },
      { title: 'Control', text: '"Every exception comes to me." Quotes, discounts, bills, contracts and checks.' },
      { title: 'Visibility', text: '"I see the month after it ends." Weekly numbers, reports, margins and feedback.' },
      { title: 'Knowledge', text: '"Only I know how." SOPs, guides, training and your business context file.' },
    ],
    steps: [
      { title: 'Answer 12 questions', text: 'Pick Never, Sometimes or Often for each. Answer for how the business runs today, not how you want it to run.' },
      { title: 'See your biggest leak', text: 'Each leak is scored out of 4 from your own answers. The highest score is where to look first.' },
      { title: 'Start with three jobs', text: 'You get three ready AI jobs for that leak. Each has a prompt to fill in and a line on what a person still checks.' },
      { title: 'Ask a colleague to take it too', text: 'Compare answers with your deputy or accountant. Where you disagree is often where the leak hides.' },
    ],
    faqs: [
      { q: 'What are the six leaks in a business?', a: 'Leads (enquiries and quotes that go quiet), cash (sales up but cash tight), hours (everything waits for the owner), control (every exception comes to the owner), visibility (seeing the month only after it ends) and knowledge (only the owner knows how). They come from the book The 4 PM AI Owner by Dr. CA Umang Ratani.' },
      { q: 'How long does the leak check take?', a: 'About two minutes. There are 12 questions with three answers each.' },
      { q: 'Does the score measure money?', a: 'No. It shows where to look first, based on your own answers. Measure the money on your own records once you know which leak to check.' },
      PRIVACY_FAQ,
      { q: 'I used the 5-leak score before. What changed?', a: 'The newsletter\'s first edition used five leaks. The book groups them into six, adding knowledge. This check follows the book.' },
    ],
    next: { label: 'AI consulting', href: '/ai-consulting', cta: 'Talk to us about your biggest leak' },
    related: [HUB, JOBS, { label: 'Should AI do this job?', href: '/tools/should-ai-do-this-job' }, { label: 'AI consulting', href: '/ai-consulting' }, { label: 'About Dr. CA Umang Ratani', href: '/about/umang-ratani' }],
  },
  {
    slug: 'should-ai-do-this-job', group: 'ai', time: '10 seconds',
    name: 'Should AI Do This Job?',
    card: 'Five yes-or-no taps tell you whether to hand a job to AI today, as a draft only, or not at all.',
    title: 'Should AI Do This Job? A 5-Question Test | Bizgenix AI',
    description: 'Should AI do this job? Five yes-or-no taps tell a business owner to hand it over today, use AI for a draft only, or keep it by hand. Free, no signup.',
    h1: 'Should AI do this job? Answer five questions.',
    lead: 'AI works best on jobs that repeat, are mostly words or numbers, and pay back when done faster. Think of one job in your business, answer five yes-or-no questions, and get a clear verdict: start today, use AI for a draft with a person approving, or keep it by hand.',
    whatTitle: 'What the five questions check.',
    whatIntro: 'The test from the Scale With AI course. Each question rules a job in or out.',
    items: [
      { title: 'Does it repeat?', text: 'A job done every day, week or month is worth setting up once. A one-off usually is not.' },
      { title: 'Is it words or numbers?', text: 'Messages, documents, lists and sheets suit AI. For physical work, hand over the paperwork around it instead.' },
      { title: 'Does speed pay?', text: 'If doing it faster brings money in or saves real hours, the setup pays back.' },
      { title: 'Must every one be exactly right?', text: 'Then AI drafts and a named person approves every one before it goes out.' },
      { title: 'Is the know-how only in your head?', text: 'Write your rules on one page first. AI cannot guess what nobody has written down.' },
    ],
    steps: [
      { title: 'Pick one real job', text: 'Choose something your team did this week, such as payment reminders, quotes or replying to enquiries.' },
      { title: 'Tap yes or no five times', text: 'Answer honestly for that one job.' },
      { title: 'Read the verdict', text: 'You get one of four answers, with the reason and what to do next.' },
      { title: 'Find the ready job', text: 'Open the matching job in the 101 AI jobs and run it once on a real case.' },
    ],
    faqs: [
      { q: 'How do I know if a task can be done by AI?', a: 'Check five things: it repeats, it is mostly words or numbers, doing it faster pays, whether every one must be exactly right, and whether the know-how is written down. If it repeats, is words or numbers and speed pays, start today. If it must be exact or lives in your head, use AI for a draft and have a person approve.' },
      { q: 'What jobs should a business owner not give to AI?', a: 'Physical work, one-off jobs where speed is worth little, and anything that goes out without a person checking it when it must be exactly right. For those, use AI on the paperwork around the job, not the job itself.' },
      PRIVACY_FAQ,
      { q: 'Where does this test come from?', a: 'It is the five-question test taught in the Scale With AI course by Bizgenix AI, led by Dr. CA Umang Ratani.' },
    ],
    next: { label: 'Corporate AI training', href: '/corporate-ai-training', cta: 'Train your team to pick the right jobs' },
    related: [HUB, JOBS, { label: 'The six-leak check', href: '/tools/six-leak-check' }, { label: 'Manual-hours cost calculator', href: '/tools/manual-hours-cost-calculator' }, { label: 'Scale With AI events', href: '/scale-with-ai' }],
  },
  {
    slug: 'receivables-aging', group: 'finance', time: 'Drop one file',
    name: 'Receivables Aging Analyzer',
    card: 'Drop your outstanding-bills export from Tally or Excel and see who is 30, 60 and 90+ days late.',
    title: 'Receivables Aging Report from Tally or Excel, Free | Bizgenix AI',
    description: 'Free receivables aging report. Drop outstanding bills from Tally, Zoho or Excel and see who owes what at 0-30, 31-60, 61-90 and 90+ days. Nothing uploaded.',
    h1: 'Receivables aging analyzer: see who is late, by how much.',
    lead: 'A free debtors ageing report groups what customers owe by how late it is, with no sign-up: current, 30, 60 and 90+ days. Drop your outstanding-bills export from Tally or Excel and get the aging table in your browser.',
    whatTitle: 'What you get.',
    whatIntro: 'One file in, a table you can act on today.',
    items: [
      { title: 'Aging buckets by customer', text: 'Each party\'s dues split into current, 1-30, 31-60, 61-90 and 90+ days overdue.' },
      { title: 'Columns matched for you', text: 'We guess which column is the party, amount and due date. You can fix any that are wrong.' },
      { title: 'Totals and the late share', text: 'How much is overdue in all, and what share of it is over 90 days.' },
      { title: 'CSV download and an AI prompt', text: 'Download the table, or copy a ready prompt to plan the follow-ups with ChatGPT, Claude or Gemini.' },
    ],
    steps: [
      { title: 'Export your outstanding bills', text: 'From Tally, Zoho, QuickBooks or your own sheet, as Excel (.xlsx) or CSV. "Bills receivable" or "Outstanding receivables" both work.' },
      { title: 'Drop the file', text: 'Or press "Load sample data" to see how it works first.' },
      { title: 'Check the matched columns', text: 'Party, amount and due date. Fix any that are wrong.' },
      { title: 'Read and act', text: 'Start with the 90+ column. Then open the payment follow-up call list for this week\'s calls.' },
    ],
    faqs: [
      { q: 'What is a receivables aging report?', a: 'A table of what each customer owes, split by how long the bills have been unpaid, usually 0-30, 31-60, 61-90 and over 90 days. It shows which dues are getting old and need a call first.' },
      { q: 'How do I make an aging report from Tally?', a: 'Export the outstanding receivables or bills receivable report from Tally as Excel or CSV, then drop it into this tool. It reads the party, amount and due date and builds the aging table in your browser.' },
      PRIVACY_FAQ,
      { q: 'Does it work with Excel and Zoho files?', a: 'Yes. Any Excel (.xlsx) or CSV file with a party name, an amount and a bill or due date works. You can fix the column match if we guess wrong.' },
    ],
    next: { label: 'Growth Intelligence', href: '/products/growth-intelligence', cta: 'See Growth Intelligence for Tally' },
    related: [HUB, { label: 'Payment follow-up call list', href: '/tools/payment-follow-up-call-list' }, { label: 'Late-payment interest calculator', href: '/tools/late-payment-interest' }, { label: 'Where is my money stuck?', href: '/tools/where-is-my-money-stuck' }, { label: 'Growth Intelligence for Tally', href: '/products/growth-intelligence' }],
  },
  {
    slug: 'payment-follow-up-call-list', group: 'finance', time: 'Drop one file',
    name: 'Payment Follow-up Call List',
    card: 'Your outstanding list, ranked by amount and days late, with a WhatsApp reminder ready for each customer.',
    title: 'Payment Follow-up List with WhatsApp Reminders, Free | Bizgenix AI',
    description: 'Free payment follow-up list. Drop your outstanding bills and get a call list ranked by amount and days late, with a WhatsApp reminder for each customer.',
    h1: 'Who do I call today? Your payment follow-up list.',
    lead: 'Chase the overdue bills that matter most first: the biggest amounts that are the most days late. Drop your outstanding list and get a ranked call list for this week, with a polite WhatsApp reminder ready for each customer.',
    whatTitle: 'What you get.',
    whatIntro: 'A short list you can work down this week.',
    items: [
      { title: 'Ranked by what matters', text: 'Overdue parties ranked by amount times days late, so the top of the list is the cash that matters most.' },
      { title: 'A message for each', text: 'A reminder written for each customer with their amount and days overdue. Edit it before you send.' },
      { title: 'One-tap WhatsApp', text: 'Add a Phone column to your file and each reminder opens in WhatsApp with the number filled in.' },
      { title: 'A plan for the week', text: 'Call the top three, message the rest, and check again next week.' },
    ],
    steps: [
      { title: 'Load your outstanding bills', text: 'The same Excel or CSV file you would use for an aging report, or the sample.' },
      { title: 'Check the ranking', text: 'Overdue parties are ranked by amount times days late.' },
      { title: 'Add phone numbers', text: 'A "Phone" column in your file gives one-tap WhatsApp links. Include the country code.' },
      { title: 'Work down the list', text: 'Call the top three yourself. Send the rest the reminder from your own phone.' },
    ],
    faqs: [
      { q: 'Which customers should I chase for payment first?', a: 'Start with the bills that are both large and long overdue. This tool ranks each party by amount times days late, so the first names on the list are the cash that matters most this week.' },
      { q: 'How do I write a polite payment reminder on WhatsApp?', a: 'Name the invoice, the amount and the due date, ask for a payment date rather than an excuse, and keep it short. The tool drafts one for each customer that you can edit before sending.' },
      PRIVACY_FAQ,
      { q: 'Does it send the messages for me?', a: 'No. It opens WhatsApp with the message ready, and you press send from your own phone.' },
    ],
    next: { label: 'BizChat WhatsApp automation', href: '/products/bizchat', cta: 'Automate reminders with BizChat' },
    related: [HUB, { label: 'Receivables aging analyzer', href: '/tools/receivables-aging' }, { label: 'Late-payment interest calculator', href: '/tools/late-payment-interest' }, { label: 'BizChat WhatsApp automation', href: '/products/bizchat' }, { label: 'Growth Intelligence for Tally', href: '/products/growth-intelligence' }],
  },
  {
    slug: 'late-payment-interest', group: 'finance', time: '1 minute',
    name: 'Late-Payment Interest Calculator',
    card: 'Interest owed on an overdue bill at the rate in your terms, with wording for a polite notice.',
    title: 'Late Payment Interest Calculator for Overdue Bills | Bizgenix AI',
    description: 'Free late payment interest calculator. Enter the bill, due date and the rate in your terms to see interest owed to date, with wording for a polite notice.',
    h1: 'Free late-payment interest calculator.',
    lead: 'Work out the interest due on an overdue bill in India at the rate written in your terms. It is free, with no sign-up. Enter the amount, the due date and the rate, and get the interest to date.',
    whatTitle: 'What you get.',
    whatIntro: 'A number you can quote and a line you can send.',
    items: [
      { title: 'Days late', text: 'Counted from the due date to today, or to any date you pick.' },
      { title: 'Interest owed', text: 'Simple interest at the yearly rate you enter, for those days.' },
      { title: 'Total due', text: 'The bill plus interest, in the currency you choose.' },
      { title: 'Notice wording', text: 'A short, polite paragraph to copy into an email or WhatsApp.' },
    ],
    steps: [
      { title: 'Enter the bill', text: 'Amount and due date.' },
      { title: 'Enter your rate', text: 'The yearly interest rate written in your terms or agreement.' },
      { title: 'Pick the date', text: 'Today by default, or the date you expect payment.' },
      { title: 'Copy the wording', text: 'Edit it, then send it from your own email or phone.' },
    ],
    faqs: [
      { q: 'How is interest on a late payment calculated?', a: 'Simple interest is the bill amount times the yearly rate times the days late, divided by 365. Enter the rate from your own terms; this tool does not assume one for you.' },
      { q: 'Can I charge interest on late payments?', a: 'Usually only if your terms or agreement say so, and the rules differ by country and by type of business. Check with your accountant or lawyer before you claim it. This tool does the arithmetic, not the legal advice.' },
      PRIVACY_FAQ,
    ],
    next: { label: 'Growth Intelligence', href: '/products/growth-intelligence', cta: 'See where cash is stuck with Growth Intelligence' },
    related: [HUB, { label: 'Payment follow-up call list', href: '/tools/payment-follow-up-call-list' }, { label: 'Receivables aging analyzer', href: '/tools/receivables-aging' }, { label: 'Where is my money stuck?', href: '/tools/where-is-my-money-stuck' }],
  },
  {
    slug: 'margin-markup-calculator', group: 'finance', time: '1 minute',
    name: 'Margin and Markup Calculator',
    card: 'Switch between margin and markup, with or without GST, before you set a price.',
    title: 'Margin vs Markup Calculator, with GST | Bizgenix AI',
    description: 'Free margin and markup calculator. Enter your cost and a price, target margin or target markup, add GST if you like, and see both numbers side by side.',
    h1: 'Free profit margin calculator for India.',
    lead: 'Margin is profit as a share of the selling price; markup is profit as a share of cost, so a 25% markup is only a 20% margin. This free calculator works in rupees, with GST if the price needs it, and with no sign-up.',
    whatTitle: 'What you get.',
    whatIntro: 'The two numbers people mix up, side by side.',
    items: [
      { title: 'Price from margin', text: 'The selling price that gives the margin you want.' },
      { title: 'Price from markup', text: 'The selling price from a markup on cost.' },
      { title: 'Both views at once', text: 'Margin and markup for the same cost and price.' },
      { title: 'GST on top', text: 'The price the customer pays once GST is added.' },
    ],
    steps: [
      { title: 'Enter your cost', text: 'What one unit costs you.' },
      { title: 'Enter one more number', text: 'A selling price, a target margin or a target markup.' },
      { title: 'Add GST if needed', text: 'Pick the rate to see the customer price.' },
      { title: 'Check before you quote', text: 'Make sure the margin covers your overheads, not just the item cost.' },
    ],
    faqs: [
      { q: 'What is the difference between margin and markup?', a: 'Margin is profit divided by the selling price. Markup is profit divided by the cost. On a cost of 100 sold at 125, the markup is 25% but the margin is 20%.' },
      { q: 'How do I set a price for a target margin?', a: 'Divide the cost by one minus the margin. For a 20% margin on a cost of 100, the price is 100 / 0.8 = 125. The calculator does this for you.' },
      PRIVACY_FAQ,
    ],
    next: { label: 'Growth Intelligence', href: '/products/growth-intelligence', cta: 'Track margins weekly with Growth Intelligence' },
    related: [HUB, { label: 'Break-even calculator', href: '/tools/break-even-calculator' }, { label: 'GST calculator', href: '/tools/gst-calculator' }, { label: 'Growth Intelligence for Tally', href: '/products/growth-intelligence' }],
  },
  {
    slug: 'break-even-calculator', group: 'finance', time: '1 minute',
    name: 'Break-even Calculator',
    card: 'The units and sales you need each month to cover fixed costs, and how a price change moves it.',
    title: 'Break-even Calculator for Small Business | Bizgenix AI',
    description: 'Free break-even calculator for small businesses. Enter fixed costs, price and variable cost per unit to see the units and sales needed to cover costs.',
    h1: 'Business break-even point calculator.',
    lead: 'A business break-even point is the sales you need to cover fixed costs, after the variable cost of each unit. This free calculator needs no sign-up: enter monthly fixed costs, your price and the variable cost per unit.',
    whatTitle: 'Break-even analysis, in one number.',
    whatIntro: 'One number every owner should know by heart.',
    items: [
      { title: 'Break-even units', text: 'How many units a month cover your fixed costs.' },
      { title: 'Break-even sales', text: 'The same point in sales value.' },
      { title: 'Contribution per unit', text: 'What each sale leaves after its own variable cost.' },
      { title: 'What-if', text: 'Change the price or cost and watch the break-even move.' },
    ],
    steps: [
      { title: 'Enter fixed costs', text: 'Rent, salaries and other costs that do not change with sales, per month.' },
      { title: 'Enter price and variable cost', text: 'Per unit sold.' },
      { title: 'Read the break-even', text: 'Units and sales value per month.' },
      { title: 'Try changes', text: 'See what a small price rise or cost cut does before you decide.' },
    ],
    faqs: [
      { q: 'How do I calculate the break-even point?', a: 'Divide monthly fixed costs by the contribution per unit, which is the price minus the variable cost per unit. With fixed costs of 1,00,000 and a contribution of 250 per unit, you break even at 400 units a month.' },
      { q: 'What counts as a fixed cost?', a: 'Costs that stay the same whether you sell more or less in a month, such as rent, salaries, loan instalments and software subscriptions.' },
      PRIVACY_FAQ,
    ],
    next: { label: 'Growth Intelligence', href: '/products/growth-intelligence', cta: 'See your numbers every week' },
    related: [HUB, { label: 'Margin and markup calculator', href: '/tools/margin-markup-calculator' }, { label: 'Where is my money stuck?', href: '/tools/where-is-my-money-stuck' }, { label: 'Growth Intelligence for Tally', href: '/products/growth-intelligence' }],
  },
  {
    slug: 'gst-calculator', group: 'gst-tax', time: '30 seconds',
    name: 'GST Calculator',
    card: 'Add GST to a price or take it out, with the CGST and SGST split.',
    title: 'Free GST Calculator India: Add or Remove GST, CGST, SGST',
    description: 'Free GST calculator for India, no sign-up. Add or remove GST from a price, see the CGST and SGST split, at the rates in force since 22 Sep 2025.',
    h1: 'Free GST calculator for India, online.',
    lead: 'This GST calculator for India runs online in your browser, free, with no sign-up. Add GST to a base price, or remove GST from a price that already includes it (a reverse GST calculation), and see the CGST, SGST or IGST split.',
    whatTitle: 'GST inclusive and exclusive price.',
    whatIntro: 'The GST rates list for 2026 follows the rates in force since 22 September 2025. Confirm the rate for your HSN or SAC with your accountant.',
    items: [
      { title: 'Base price', text: 'The amount before GST.' },
      { title: 'GST amount', text: 'At the rate you pick.' },
      { title: 'CGST and SGST split', text: 'Half each, for a sale within the same state.' },
      { title: 'Total price', text: 'What the customer pays.' },
    ],
    steps: [
      { title: 'Enter the amount', text: 'Any price or bill value.' },
      { title: 'Pick the GST rate', text: 'Choose the rate that applies to your goods or services.' },
      { title: 'Inclusive or exclusive', text: 'Say whether the amount already includes GST.' },
      { title: 'Read the split', text: 'Base, GST, CGST, SGST and total.' },
    ],
    faqs: [
      { q: 'How do I remove GST from an inclusive price?', a: 'Divide the inclusive amount by one plus the GST rate. For 1,180 at 18%, the base is 1,180 / 1.18 = 1,000 and the GST is 180.' },
      { q: 'When is GST split into CGST and SGST?', a: 'For a sale within the same state, GST is split equally into CGST and SGST. For a sale to another state, the whole amount is IGST.' },
      { q: 'Which GST rates does the calculator use?', a: 'The common rates since the change of 22 September 2025: 0%, 5%, 18% and 40%, plus 3% for gold and jewellery and 12% for a few items. The rate for your item depends on its HSN or SAC code, so confirm it with your accountant.' },
      { q: 'Do I need to sign up to use this GST calculator?', a: 'No. It runs in your browser, and nothing you type is sent to Bizgenix AI.' },
      PRIVACY_FAQ,
    ],
    next: { label: 'Growth Intelligence', href: '/products/growth-intelligence', cta: 'See Growth Intelligence for Tally' },
    related: [HUB, { label: 'GST reconciliation tool', href: '/tools/gst-reconciliation' }, { label: 'Margin and markup calculator', href: '/tools/margin-markup-calculator' }, { label: 'Tally and finance guides', href: '/tally' }, { label: 'Business guides', href: '/guides' }],
  },
  {
    slug: 'speed-to-lead-calculator', group: 'ai', time: '1 minute',
    name: 'Speed-to-Lead Calculator',
    card: 'What slow replies to enquiries cost you each month, from your own numbers.',
    title: 'Speed-to-Lead Calculator: What Slow Replies Cost | Bizgenix AI',
    description: 'Free speed-to-lead calculator. Enter monthly enquiries, how many go cold, your close rate and average sale to see what slow replies cost you each month.',
    h1: 'Speed-to-lead calculator: what slow replies cost you.',
    lead: 'Every enquiry that goes cold before you reply is a sale you paid to attract and then lost. Enter your own enquiries, how many go cold, your close rate and average sale, and see the monthly and yearly cost, plus what replying faster could win back.',
    whatTitle: 'What you get.',
    whatIntro: 'Your own numbers, no outside statistics.',
    items: [
      { title: 'Enquiries lost', text: 'How many go cold each month before anyone replies.' },
      { title: 'Sales lost', text: 'Those enquiries times your own close rate.' },
      { title: 'Money lost', text: 'Per month and per year, at your average sale.' },
      { title: 'What faster replies win back', text: 'The gain if fewer enquiries go cold.' },
    ],
    steps: [
      { title: 'Count your enquiries', text: 'Calls, WhatsApp messages, website forms and portal leads in a typical month.' },
      { title: 'Estimate how many go cold', text: 'Those that got no reply in time, or never got one. Be honest.' },
      { title: 'Add close rate and average sale', text: 'From your own records.' },
      { title: 'Read the leak', text: 'Then decide whether an instant first reply is worth setting up.' },
    ],
    faqs: [
      { q: 'What is speed to lead?', a: 'The time between an enquiry arriving and your first real reply. The longer it takes, the more enquiries go cold or buy elsewhere.' },
      { q: 'How can a small business reply to every enquiry fast?', a: 'Set up an instant first reply on WhatsApp Business and your website form that thanks the customer and asks the questions you need to quote, then have a person reply properly the same day.' },
      PRIVACY_FAQ,
    ],
    next: { label: 'Bizgenix AI CRM', href: '/products/ai-crm', cta: 'Capture and follow up every lead' },
    related: [HUB, { label: 'Reply to every enquiry within 5 minutes (AI job)', href: '/tools/ai-jobs/reply-to-every-new-enquiry-within-5-minutes' }, { label: 'Bizgenix AI CRM', href: '/products/ai-crm' }, { label: 'Voice AI', href: '/products/voice-ai' }],
  },
  {
    slug: 'manual-hours-cost-calculator', group: 'ai', time: '2 minutes',
    name: 'Manual-Hours Cost Calculator',
    card: 'What hand-typed, repeat work costs your business per month and per year.',
    title: 'Manual Work Cost Calculator: Repeat Tasks per Year | Bizgenix AI',
    description: 'Free manual work cost calculator. List repeat tasks typed by hand, add hours, people and hourly cost, and see what they cost per month and year.',
    h1: 'Manual-hours cost calculator.',
    lead: 'Repeat work typed by hand, such as data entry, copy-paste reports and reminders, costs more than it looks because it happens every week. List those tasks with hours, people and hourly cost and see the monthly and yearly total before you decide what to automate.',
    whatTitle: 'What you get.',
    whatIntro: 'A clear number to weigh against the cost of automating.',
    items: [
      { title: 'Cost per task', text: 'Hours per week times people times hourly cost.' },
      { title: 'Monthly and yearly total', text: 'All the repeat work added up.' },
      { title: 'The biggest task', text: 'Where automating pays back first.' },
      { title: 'A prompt to plan it', text: 'Copy a ready prompt to plan the first automation with an AI assistant.' },
    ],
    steps: [
      { title: 'List the repeat tasks', text: 'Things typed or copied by hand every week.' },
      { title: 'Add hours and people', text: 'Hours per week for each task and how many people do it.' },
      { title: 'Add the hourly cost', text: 'Salary plus overheads, divided by working hours.' },
      { title: 'Pick the first one', text: 'Start with the costliest task that repeats the most.' },
    ],
    faqs: [
      { q: 'How do I calculate the cost of manual work?', a: 'Multiply the hours per week by the number of people and their hourly cost, then by about 4.33 for a month or 52 for a year. Add up every repeat task.' },
      { q: 'Which manual tasks should I automate first?', a: 'The ones that repeat most often, take the most hours and follow clear rules, such as data entry, reminders and weekly reports. Keep a person approving anything that reaches a customer or your accounts.' },
      PRIVACY_FAQ,
    ],
    next: { label: 'Custom AI solutions', href: '/custom-solutions', cta: 'Automate your costliest task' },
    related: [HUB, { label: 'Should AI do this job?', href: '/tools/should-ai-do-this-job' }, { label: 'AI automation', href: '/ai-automation' }, { label: 'Custom AI solutions', href: '/custom-solutions' }],
  },
];

export const kitPage = (slug: string) => KIT_PAGES.find(page => page.slug === slug);
