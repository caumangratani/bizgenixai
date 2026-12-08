// Reusable "AI for <business type>" guide. Add another industry by appending a spec.
// Do not add a thin page until Search Console shows impressions for that industry.
import type { Guide } from './content';
import { apparelSpec, retailSpec } from './workshop-industries';

export type IndustryPrompt = { title: string; text: string };

export type IndustrySpec = {
  businessType: string;
  slug: string;
  title: string;
  h1: string;
  description: string;
  question: string;
  answer: string;
  minutes: number;
  helps: string[];
  mustNot: string[];
  confidentiality: string;
  prompts: IndustryPrompt[];
  afterPrompts: string;
  faqs: [string, string][];
  next: Guide['next'];
};

const updated = '2026-12-08';

export function industryGuide(spec: IndustrySpec): Guide {
  const prompts = spec.prompts.map((item, index) => `<h3>${index + 1}. ${item.title}</h3>\n<pre>${item.text}</pre>`).join('\n');
  const html = `<h2>Where AI helps</h2>
<ul>${spec.helps.map(item => `<li>${item}</li>`).join('')}</ul>
<h2>Where it must not decide</h2>
<ul>${spec.mustNot.map(item => `<li>${item}</li>`).join('')}</ul>
<h2>What to strip before you paste</h2>
<p>${spec.confidentiality}</p>
<h2>${spec.prompts.length} prompts</h2>
${prompts}
${spec.afterPrompts}
<p><em>Checked 8 December 2026. This is general guidance for a ${spec.businessType} business, not a professional ruling, and it lists no prices.</em></p>`;
  return {
    slug: spec.slug,
    title: spec.title,
    h1: spec.h1,
    description: spec.description,
    question: spec.question,
    answer: spec.answer,
    date: updated,
    updated,
    tags: ['AI for business', spec.businessType],
    minutes: spec.minutes,
    byline: 'founder-team',
    html,
    faqs: spec.faqs,
    next: spec.next,
  };
}

const charteredAccountants = industryGuide({
  businessType: 'Chartered accountants',
  slug: 'ai-for-chartered-accountants',
  title: 'AI for CAs: Safe Uses and Prompts',
  h1: 'AI for chartered accountants and accounting teams: safe uses, limits and 15 prompts',
  description: 'Where CAs and accounting teams can use AI, what to keep out of it, and 15 prompts for reconciliations, notices, MIS and client emails.',
  question: 'Where can a chartered accountant use AI?',
  answer: 'Use it to draft, summarise, check and explain. Keep it away from anything you must decide yourself: a filed return, a legal position, or a number that has no source in the books or the portal. The 15 prompts below are for reconciliations, notices, MIS notes and client emails, with the identifying details stripped out first.',
  minutes: 9,
  helps: [
    '<strong>Drafting.</strong> A client email in plain words, a follow-up, a data request, a board note.',
    '<strong>Summarising.</strong> A notice, a contract, a long mail, with the clause quoted back.',
    '<strong>Checking.</strong> A list of exceptions you already exported: duplicates, odd amounts, rows that do not match.',
    '<strong>Explaining.</strong> Why a number moved, in words an owner can read, after you have checked the number.',
  ],
  mustNot: [
    'A return you are about to file, or a figure that will go on it, unless you have tied it to a source.',
    'A legal position, a tax opinion, or a reply to a notice that states the law. Ask for questions and a summary. You decide.',
    'Any number it did not read from a file you provided. If the source is missing, the right output is "not in the file".',
  ],
  confidentiality: 'Follow your professional duties and the engagement letter. As a working rule, remove PAN, Aadhaar, bank account and card numbers, and replace client and employee names with initials or a code when the name is not required. Do not paste passwords or one-time codes. Read the data settings of the plan before you upload a working paper. The setup for the chat itself is <a href="/resources/complete-claude-ai-guide">how business owners use ChatGPT, Claude and Gemini</a>. Formulas sit on <a href="/guides/ai-for-excel">AI for Excel</a>.',
  prompts: [
    { title: 'Client email in plain words', text: 'Rewrite this note for a business owner who is not an accountant. Keep every figure and date. Short sentences. No jargon, or explain the one term you must keep: [paste note].' },
    { title: 'Notice summary', text: 'Read this notice. List the section cited, the amount, the due date, and what it asks us to produce. Quote the line for each. Do not say whether the demand is correct. [paste or attach, with PAN removed].' },
    { title: 'Reconciliation exceptions', text: 'These rows did not match between the books and the portal file. Columns: [list]. Group them into: amount differs, missing on portal, missing in books, duplicate, wrong GSTIN. Do not decide which side is right. [paste the exception rows only].' },
    { title: 'Ledger query list', text: 'From this ledger extract, list the questions I should ask the client: round amounts, missing narrations, related parties if I have marked them, and gaps in dates. Quote the row. Do not propose a journal entry.' },
    { title: 'MIS commentary', text: 'Here are this month and last month for the MIS lines we use: [paste]. Write five sentences for the owner. If a figure is missing, say so. Do not suggest a cause I did not write down.' },
    { title: 'Audit checklist from a process note', text: 'Turn this description of how [process] works into a checklist an article assistant can tick: what to obtain, what to match, what to ask. Mark anything I did not specify as "ask".' },
    { title: 'Engagement letter, a draft check', text: 'Read this draft engagement letter. List what is missing for a normal job of this type: scope, period, fees line, responsibilities, limits. Do not rewrite the legal clauses. I will edit it.' },
    { title: 'An Excel formula', text: 'Columns: [names]. I need [result]. Give the formula, a one-paragraph explanation, and a hand-check. Sample rows are fake: [paste 3 rows].' },
    { title: 'Working paper review', text: 'Here is a list of tests I say I have done, and the file names. Point out tests with no file against them, and files I listed but did not tie to a test. Do not say the audit is complete.' },
    { title: 'GST mismatch, explained', text: 'I have already reconciled. These are the only exceptions: [paste]. Write a short note to the client that explains each exception in plain words and says what we need from them. Do not add exceptions.' },
    { title: 'Ageing follow-up', text: 'These customers are overdue. Columns: name, amount, days, last promise. Draft a polite follow-up for each, firmer as the days rise. I will send them. Do not invent a promise date.' },
    { title: 'Year-end data request', text: 'Write a data-request list for a [trading] client for the year ended 31 March [year]: confirmations, stock, bank, GST, TDS, loans. Group it so a junior can chase it. Leave amounts blank.' },
    { title: 'Board note', text: 'Turn these checked figures into a one-page note for a board that meets quarterly: sales, margin, cash, debtors, one risk. [paste]. No forecast unless I have typed the assumption.' },
    { title: 'Staff SOP', text: 'Write a numbered SOP for how this office prepares [report] each month, from the steps I dictate here: [paste]. Include the check at the end and the common mistake.' },
    { title: 'Questions to verify before you advise', text: 'I am about to answer a client on [topic]. List the questions I should be able to answer from the Act, the rules or a portal advisory before I reply. Do not answer the tax question yourself.' },
  ],
  afterPrompts: `<h2>Tools that do the matching</h2>
<p>Run the match before you ask a model to explain it. <a href="/tools/gst-reconciliation">GST reconciliation</a> compares GSTR-2B with the purchase register in the browser. <a href="/tools/receivables-aging">Receivables ageing</a> sorts who is late. The monthly pack is the <a href="/guides/monthly-mis-report-format">MIS report format</a>. How an assistant can sit beside Tally is covered in <a href="/guides/ai-in-accounting-for-tally-businesses">AI in accounting for Tally businesses</a>, <a href="/guides/tally-mcp-ai-assistant">Tally with MCP</a> and <a href="/guides/connect-tally-to-ai-mcp">connect Tally to AI</a>. Software that reads the books and prepares decisions for the owner is a different choice: <a href="/products/growth-intelligence">Growth Intelligence</a>, the Chief Value Officer for businesses on Tally, explained in <a href="/guides/chief-value-officer">what a Chief Value Officer does</a>.</p>`,
  faqs: [
    ['Can a CA put client data into ChatGPT or Claude?', 'Only with a basis for sharing it, and after you remove what the task does not need: PAN, Aadhaar, account numbers, and names where a code will do. Follow your engagement letter and the confidentiality duties of the profession. This page is not a ruling.'],
    ['Will the model file the return?', 'No. A draft is not a filed return. You check every figure against the books and the portal, and you sign what you file.'],
    ['Can it explain a GST mismatch to a client?', 'It can turn your own findings into plain sentences. It should not invent the reason. The match itself is the GSTR-2B reconciliation, done before the email.'],
    ['Can it read Tally?', 'Not by itself. Export the report, or use a connector you have authorised. See the Tally and AI guides linked above.'],
    ['Is this a substitute for the working papers?', 'No. Keep the source, the prompt and the reply with the file. The reply is a draft until you have ticked it.'],
  ],
  next: {
    eyebrow: 'A TOOL THAT STAYS ON YOUR COMPUTER',
    title: 'Match GSTR-2B to the purchase register first.',
    text: 'The free tool runs in the browser. AI comes after, when you want a plain-language note on the exceptions you already found.',
    primary: { label: 'Open GST reconciliation', href: '/tools/gst-reconciliation' },
    secondary: { label: 'AI in accounting for Tally businesses', href: '/guides/ai-in-accounting-for-tally-businesses' },
  },
});

export const industryGuides: Guide[] = [
  charteredAccountants,
  industryGuide(retailSpec),
  industryGuide(apparelSpec),
];
