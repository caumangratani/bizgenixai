import type { Fn, Job } from './types';

export type Leak = 'leads' | 'cash' | 'hours' | 'control' | 'visibility' | 'knowledge';
// The Six Leaks from the book The 4 PM AI Owner (chapter 6).
export const LEAKS: { id: Leak; name: string; says: string; line: string }[] = [
  { id: 'leads', name: 'Leads', says: 'Enquiries wait. Quotes go quiet.', line: 'Replies, follow-ups, reviews, posts and proposals.' },
  { id: 'cash', name: 'Cash', says: 'Sales are up. Cash is tight.', line: 'Reminders, late payers, forecasts and price changes.' },
  { id: 'hours', name: 'Hours', says: 'Everything waits for me.', line: 'Inbox, meetings, replies, rotas and paperwork.' },
  { id: 'control', name: 'Control', says: 'Every exception comes to me.', line: 'Quotes, discounts, bills, contracts and checks.' },
  { id: 'visibility', name: 'Visibility', says: 'I see the month after it ends.', line: 'Weekly numbers, reports, margins and feedback.' },
  { id: 'knowledge', name: 'Knowledge', says: 'Only I know how.', line: 'SOPs, guides, training and your Context File.' },
];
const CODE: Record<string, Leak> = { L: 'leads', C: 'cash', H: 'hours', X: 'control', V: 'visibility', K: 'knowledge' };
// One letter per job, in the order the jobs are written in each function file.
const BY_FN: Record<Fn, string> = {
  finance: 'CCCHXXCVVXCHVCC',
  marketing: 'LLLLLLLLVLLLLLL',
  operations: 'XHCXKKXHHHHKVXK',
  owner: 'HVKXVHHHXHHVKK',
  people: 'HHXKKKHXHXKKH',
  service: 'KHHVHLHXKHVLXH',
  sales: 'LLXLLLLLLLLLLLV',
};
export function buildLeakMap(jobs: Job[]): Record<string, Leak> {
  const seen: Partial<Record<Fn, number>> = {};
  const out: Record<string, Leak> = {};
  for (const jb of jobs) {
    const i = seen[jb.fn] ?? 0; seen[jb.fn] = i + 1;
    out[jb.slug] = CODE[BY_FN[jb.fn][i]] ?? 'hours';
  }
  return out;
}
// The eight jobs to try first (hand-picked; the site does not track usage).
export const STARTERS = [
  'plan-this-week-s-payment-follow-ups',
  'reply-to-every-new-enquiry-within-5-minutes',
  'read-the-weekly-numbers-in-5-minutes',
  'turn-a-team-meeting-into-clear-actions',
  'compare-supplier-quotes-side-by-side',
  'write-an-sop-from-a-voice-note',
  'ask-happy-customers-for-a-google-review',
  'draft-a-reply-to-an-angry-customer',
];
