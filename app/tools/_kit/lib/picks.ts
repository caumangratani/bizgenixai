import { jobBySlug, type Leak, type Job } from './jobs';

const need = (slugs: string[]): Job[] => slugs.map((s) => { const j = jobBySlug(s); if (!j) throw new Error(`picks.ts: no job "${s}"`); return j; });

// Three jobs to start with for each leak (our pick).
const LEAK_SLUGS: Record<Leak, string[]> = {
  leads: ['reply-to-every-new-enquiry-within-5-minutes', 'follow-up-quotes-that-went-quiet', 'ask-happy-customers-for-a-google-review'],
  cash: ['plan-this-week-s-payment-follow-ups', 'reply-to-we-will-pay-next-week-again', 'make-an-8-week-cash-forecast'],
  hours: ['turn-a-team-meeting-into-clear-actions', 'sort-your-inbox-into-urgent-routine-and-junk', 'find-the-5-interruptions-you-should-hand-off'],
  control: ['draft-a-quotation-from-your-price-list', 'should-i-give-this-discount', 'check-supplier-bills-before-you-pay'],
  visibility: ['read-the-weekly-numbers-in-5-minutes', 'explain-your-profit-and-loss-in-plain-words', 'find-which-products-or-customers-really-make-money'],
  knowledge: ['write-an-sop-from-a-voice-note', 'write-your-business-context-file-once', 'turn-your-best-person-s-know-how-into-a-guide'],
};
export const leakStarters = (l: Leak) => need(LEAK_SLUGS[l]);

// Two statements per leak for the Six-Leak check. Answers: 0 never, 1 sometimes, 2 often.
export const LEAK_QUESTIONS: { leak: Leak; text: string }[] = [
  { leak: 'leads', text: 'A new enquiry waits more than an hour for its first reply.' },
  { leak: 'leads', text: 'A quote goes out and nobody follows it up.' },
  { leak: 'cash', text: 'Customers pay later than the terms we agreed.' },
  { leak: 'cash', text: 'I am not sure of the exact amount we are owed today.' },
  { leak: 'hours', text: 'People wait outside my door, or in my WhatsApp, for answers.' },
  { leak: 'hours', text: 'I do work in the evening that someone else could have done.' },
  { leak: 'control', text: 'A discount or exception is given that is not on any written page.' },
  { leak: 'control', text: 'We pay a supplier bill without matching it to the order and the delivery.' },
  { leak: 'visibility', text: 'I learn how the month went only after it ends.' },
  { leak: 'visibility', text: 'I could not say what we sold yesterday.' },
  { leak: 'knowledge', text: 'If one key person were away for a month, part of the work would stop.' },
  { leak: 'knowledge', text: 'A new joiner asks questions that only I can answer.' },
];

// Three jobs to do first, by kind of business (our pick, in order).
export const TRADES: { id: string; name: string; line: string; slugs: string[] }[] = [
  { id: 'trader', name: 'Trader or distributor', line: 'Quotes, collections and stock.', slugs: ['draft-a-quotation-from-your-price-list', 'plan-this-week-s-payment-follow-ups', 'set-reorder-levels-for-your-top-items'] },
  { id: 'manufacturer', name: 'Manufacturer', line: 'Order status, supplier bills and the weekly report.', slugs: ['write-a-where-is-my-order-update', 'check-supplier-bills-before-you-pay', 'run-a-weekly-operations-report'] },
  { id: 'shop', name: 'Shop or online store', line: 'Customer questions, listings and repeat buyers.', slugs: ['write-replies-to-your-20-most-common-questions', 'write-product-or-service-descriptions', 'revive-old-customers-who-stopped-ordering'] },
  { id: 'clinic', name: 'Clinic', line: 'Appointments, reviews and patient questions.', slugs: ['send-appointment-confirmations-and-reminders', 'ask-happy-customers-for-a-google-review', 'write-replies-to-your-20-most-common-questions'] },
  { id: 'coaching', name: 'Coaching or training institute', line: 'Enquiries, quizzes and parent or student updates.', slugs: ['reply-to-every-new-enquiry-within-5-minutes', 'create-a-quick-training-quiz', 'write-a-whatsapp-broadcast-people-actually-read'] },
  { id: 'realestate', name: 'Real estate', line: 'Fast replies, follow-ups and lead sorting.', slugs: ['reply-to-every-new-enquiry-within-5-minutes', 'follow-up-quotes-that-went-quiet', 'score-and-sort-this-week-s-leads'] },
  { id: 'ca', name: 'CA or consultant', line: 'Proposals, fees due and client questions.', slugs: ['write-a-proposal-from-a-short-brief', 'plan-this-week-s-payment-follow-ups', 'build-an-faq-assistant-from-your-own-documents'] },
  { id: 'restaurant', name: 'Restaurant or café', line: 'Reviews, rotas and opening checklists.', slugs: ['reply-to-every-review-good-and-bad', 'make-a-staff-rota-that-s-fair', 'write-a-daily-checklist-for-opening-or-closing'] },
  { id: 'salon', name: 'Salon or spa', line: 'Bookings, lapsed customers and reviews.', slugs: ['send-appointment-confirmations-and-reminders', 'revive-old-customers-who-stopped-ordering', 'ask-happy-customers-for-a-google-review'] },
  { id: 'agency', name: 'Agency or studio', line: 'Proposals, meeting actions and invoices due.', slugs: ['write-a-proposal-from-a-short-brief', 'turn-a-team-meeting-into-clear-actions', 'plan-this-week-s-payment-follow-ups'] },
];
export const tradeJobs = (id: string) => need(TRADES.find((t) => t.id === id)?.slugs ?? []);
// Fail the build early if a slug is wrong.
TRADES.forEach((t) => need(t.slugs)); (Object.keys(LEAK_SLUGS) as Leak[]).forEach((l) => need(LEAK_SLUGS[l]));
