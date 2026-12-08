// Client-side prompt templates. No network call. The user's own words are placed into a fixed draft.

export const PROMPT_ROLES = ['Business owner', 'Chartered accountant', 'Accountant', 'HR lead'] as const;
export type PromptRole = (typeof PROMPT_ROLES)[number];

export const PROMPT_TONES = [
  { id: 'plain', label: 'Plain', line: 'Use short sentences and plain English.' },
  { id: 'formal', label: 'Formal', line: 'Use a formal, calm tone suitable for a letter.' },
  { id: 'whatsapp', label: 'Short WhatsApp', line: 'Keep it under 70 words, as a WhatsApp message.' },
  { id: 'firm', label: 'Firm but polite', line: 'Be clear and firm, and stay polite.' },
] as const;
export type ToneId = (typeof PROMPT_TONES)[number]['id'];

export type PromptField = { key: string; label: string; placeholder: string; long?: boolean };

export type PromptTask = { id: string; label: string; blurb: string; fields: PromptField[] };

export const PROMPT_TASKS: PromptTask[] = [
  { id: 'gst-notice', label: 'GST notice reply', blurb: 'A draft reply you can check before it is filed.', fields: [
    { key: 'section', label: 'Section or form on the notice', placeholder: 'Section 73, GSTR-3B for July 2026' },
    { key: 'period', label: 'Period', placeholder: 'July 2026' },
    { key: 'facts', label: 'What the notice says, in your words', placeholder: 'Difference between GSTR-1 and GSTR-3B', long: true },
    { key: 'reply', label: 'Facts you want in the reply', placeholder: 'The difference is a credit note reported in August', long: true },
  ] },
  { id: 'mis', label: 'MIS commentary', blurb: 'A short note on this month’s numbers for the owner.', fields: [
    { key: 'month', label: 'Month', placeholder: 'November 2026' },
    { key: 'sales', label: 'Sales, compared with last month', placeholder: 'Sales ₹48 lakh, down from ₹52 lakh' },
    { key: 'cash', label: 'Cash and dues', placeholder: 'Bank ₹6 lakh. Debtors ₹31 lakh. Overdue ₹9 lakh.' },
    { key: 'ask', label: 'The decision you need', placeholder: 'Which three debtors to call this week' },
  ] },
  { id: 'payment', label: 'Payment reminder', blurb: 'A reminder that names the invoice and the date.', fields: [
    { key: 'party', label: 'Who you are writing to', placeholder: 'Mehta Traders' },
    { key: 'invoice', label: 'Invoice and amount', placeholder: 'Invoice 214, ₹1,25,000, due 10 November' },
    { key: 'days', label: 'How late it is', placeholder: '28 days past the due date' },
    { key: 'ask', label: 'What you want them to do', placeholder: 'Pay this week or send a date' },
  ] },
  { id: 'tally', label: 'Tally month-end check', blurb: 'A checklist for closing the month in TallyPrime.', fields: [
    { key: 'month', label: 'Month', placeholder: 'November 2026' },
    { key: 'banks', label: 'Bank accounts to reconcile', placeholder: 'HDFC current, SBI cash credit' },
    { key: 'open', label: 'What is still open', placeholder: 'Two bank charges not posted. Stock not counted.' },
    { key: 'gst', label: 'GST and TDS status', placeholder: 'GSTR-1 filed. GSTR-3B not filed. TDS challan pending.' },
  ] },
  { id: 'payslip', label: 'Explain a payslip', blurb: 'A plain explanation of PF, ESI and take-home pay.', fields: [
    { key: 'month', label: 'Month', placeholder: 'November 2026' },
    { key: 'gross', label: 'Gross, deductions and net', placeholder: 'Gross ₹35,000. PF ₹2,400. PT ₹200. Net ₹32,400.' },
    { key: 'change', label: 'What changed from last month', placeholder: 'Two days of leave without pay' },
    { key: 'language', label: 'Language for the explanation', placeholder: 'English and Gujarati' },
  ] },
  { id: 'client', label: 'Client update', blurb: 'A status note to a client, with the numbers you supply.', fields: [
    { key: 'client', label: 'Who it is for', placeholder: 'The director of a trading firm' },
    { key: 'topic', label: 'Topic', placeholder: 'GST for November and the TDS challan' },
    { key: 'done', label: 'What is done', placeholder: 'GSTR-1 filed on 8 December. Books reconciled.' },
    { key: 'pending', label: 'What they must do', placeholder: 'Pay the GST from the cash ledger by the 20th' },
  ] },
  { id: 'excel', label: 'Excel formula', blurb: 'A formula for Indian rupees, lakh and crore, or a payroll sheet.', fields: [
    { key: 'goal', label: 'What the formula should do', placeholder: 'Amount in words in lakh and crore, with paise' },
    { key: 'cell', label: 'The cell that holds the number', placeholder: 'B12' },
    { key: 'layout', label: 'How the sheet is laid out', placeholder: 'One row per employee, gross in column G' },
  ] },
  { id: 'board', label: 'Board or lender note', blurb: 'One paragraph that states the decision and the assumptions.', fields: [
    { key: 'decision', label: 'The decision', placeholder: 'Whether to buy the second machine' },
    { key: 'numbers', label: 'The numbers', placeholder: 'Cost ₹18 lakh. Extra contribution ₹4.2 lakh a year. Payback 4.3 years.' },
    { key: 'assume', label: 'Assumptions to list', placeholder: 'Sales volume stays flat. No extra staff.' },
    { key: 'risk', label: 'The risk to name', placeholder: 'The customer who is 40% of sales' },
  ] },
];

const GUARD = 'Do not invent any figure, date, section or name. If something is missing, write [CHECK]. Do not ask me to paste a PAN, Aadhaar, GSTIN, UAN or bank account number. End with three checks a person must do before this is sent or filed.';

export function buildPrompts(input: { role: PromptRole; taskId: string; toneId: ToneId; values: Record<string, string> }): { chatgpt: string; claude: string; gemini: string } {
  const task = PROMPT_TASKS.find((item) => item.id === input.taskId) ?? PROMPT_TASKS[0];
  const tone = PROMPT_TONES.find((item) => item.id === input.toneId) ?? PROMPT_TONES[0];
  const facts = task.fields.map((field) => `${field.label}: ${input.values[field.key]?.trim() || '[CHECK]'}`).join('\n');
  const shared = `You are helping a ${input.role.toLowerCase()} in India.\nTask: ${task.label}.\n${tone.line}\n\nFacts, supplied by the user:\n${facts}\n\n${GUARD}`;
  return {
    chatgpt: `${shared}\n\nWrite the draft first. Then list the three checks.`,
    claude: `${shared}\n\nWork through the facts quietly, then give only the draft and the three checks. Do not add a preamble.`,
    gemini: `${shared}\n\nGive the draft first, in the tone asked for. After it, list what to check. Do not browse or add facts that are not above.`,
  };
}
