export type ToolStatus = 'live' | 'soon';
export type Tool = {
  slug: string;
  name: string;
  category: CategoryId;
  blurb: string;
  status: ToolStatus;
};
export type CategoryId = 'cash' | 'gst' | 'sales' | 'ai' | 'pricing';

export const CATEGORIES: { id: CategoryId; name: string; line: string }[] = [
  { id: 'cash', name: 'Collections and cash', line: 'Know who owes you, chase it politely, and see your cash ahead.' },
  { id: 'gst', name: 'GST and documents', line: 'Quotes, invoices and GST maths without a template hunt.' },
  { id: 'sales', name: 'Sales and leads', line: 'See what slow replies and silent customers cost you.' },
  { id: 'ai', name: 'AI for business owners', line: 'Find the first job to hand to AI, and the prompts to do it.' },
  { id: 'pricing', name: 'Pricing and margins', line: 'Check margins, break-even and discounts before you decide.' },
];

export const TOOLS: Tool[] = [
  // Collections and cash
  { slug: 'receivables-aging', name: 'Receivables Aging Analyzer', category: 'cash', status: 'live', blurb: 'Drop your outstanding-bills CSV and see who is 30, 60, 90+ days late.' },
  { slug: 'overdue-chase-list', name: 'Overdue Invoice Chase List', category: 'cash', status: 'live', blurb: 'A ranked call-and-message list for this week, with one-tap WhatsApp.' },
  { slug: 'top-debtors', name: 'Top Debtors and Concentration Risk', category: 'cash', status: 'live', blurb: 'Who owes the most, and what happens if your top 3 pay late.' },
  { slug: 'whatsapp-payment-reminder', name: 'WhatsApp Payment-Reminder Builder', category: 'cash', status: 'live', blurb: 'Polite, firm and final reminders, ready to send on WhatsApp.' },
  { slug: 'late-payment-interest', name: 'Late-Payment Interest Calculator', category: 'cash', status: 'live', blurb: 'Interest owed on an overdue bill at the rate you set.' },
  // GST and documents
  { slug: 'gst-quotation-generator', name: 'GST Quotation Generator', category: 'gst', status: 'live', blurb: 'A quote with your logo, GST by place of supply, and one step to a tax invoice.' },
  { slug: 'gst-invoice-generator', name: 'GST Invoice Generator', category: 'gst', status: 'live', blurb: 'Tax invoice with your logo, UPI QR, CGST/SGST or IGST, and amount in words.' },
  { slug: 'gst-calculator', name: 'GST Calculator (add or remove)', category: 'gst', status: 'live', blurb: 'Add GST to a price or take it out, with the CGST/SGST split.' },
  { slug: 'sales-register-gst-summary', name: 'Sales Register GST Summary', category: 'gst', status: 'live', blurb: 'Totals by GST rate, month, B2B vs B2C and state from your sales CSV.' },
  { slug: 'gstin-validator', name: 'GSTIN Validator', category: 'gst', status: 'live', blurb: 'Checks format, state code and check digit of a GSTIN.' },
  // Sales and leads
  { slug: 'speed-to-lead-calculator', name: 'Speed-to-Lead Calculator', category: 'sales', status: 'live', blurb: 'What slow replies to enquiries cost you each month.' },
  // AI
  { slug: 'which-job-to-hand-to-ai-first', name: 'Which Job to Hand to AI First?', category: 'ai', status: 'live', blurb: 'A 2-minute quiz that ranks your repeat jobs for AI.' },
  { slug: 'manual-hours-cost-calculator', name: 'Manual-Hours Cost Calculator', category: 'ai', status: 'live', blurb: 'What hand-typed, repeat work costs you per month and year.' },
  { slug: 'owner-prompt-library', name: 'Owner Prompt Library', category: 'ai', status: 'live', blurb: 'Copy-paste prompts for collections, sales, hiring and more.' },
  // Pricing
  { slug: 'margin-markup-calculator', name: 'Margin and Markup Calculator', category: 'pricing', status: 'live', blurb: 'Switch between margin and markup, with or without GST.' },
  { slug: 'break-even-calculator', name: 'Break-even Calculator', category: 'pricing', status: 'live', blurb: 'Units and sales needed to cover your fixed costs.' },
];

export const LIVE_TOOLS = TOOLS.filter((t) => t.status === 'live');
// The quiz and prompt library were replaced by /quiz/ and the AI Jobs Vault; their old pages still work but are not listed.
export const MONEY_TOOLS = LIVE_TOOLS.filter((t) => t.slug !== 'which-job-to-hand-to-ai-first' && t.slug !== 'owner-prompt-library');
export const toolBySlug = (slug: string) => TOOLS.find((t) => t.slug === slug);

export const NEWSLETTER_URL = 'https://www.linkedin.com/newsletters/the-4-pm-ai-owner-7532683253367894016/';
export const BIZGENIX_URL = 'https://bizgenix.ai';
