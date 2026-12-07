export type Fn = 'sales' | 'marketing' | 'service' | 'finance' | 'people' | 'operations' | 'owner';
export type Level = 'Chat' | 'Recipe' | 'Agent';
export type Job = {
  slug: string; fn: Fn; title: string; tool: string; level: Level;
  setup: number; freq: string; steps: string[]; prompt: string; check: string;
};
export const FUNCTIONS: { id: Fn; name: string; line: string }[] = [
  { id: 'sales', name: 'Sales', line: 'Enquiries, quotes, follow-ups and proposals.' },
  { id: 'marketing', name: 'Marketing', line: 'Posts, reviews, offers and being found.' },
  { id: 'service', name: 'Customer service', line: 'Questions, complaints and keeping customers.' },
  { id: 'finance', name: 'Finance and collections', line: 'Getting paid, bills, cash and margins.' },
  { id: 'people', name: 'People and HR', line: 'Hiring, onboarding, training and reviews.' },
  { id: 'operations', name: 'Operations', line: 'SOPs, suppliers, stock, scheduling and quality.' },
  { id: 'owner', name: "Owner's desk", line: 'Your inbox, decisions, meetings and the week ahead.' },
];
export const LEVELS: { id: Level; line: string }[] = [
  { id: 'Chat', line: 'Paste into a chat assistant. Works in minutes.' },
  { id: 'Recipe', line: 'Saved once (a project, template or sheet), then reused every time.' },
  { id: 'Agent', line: 'Runs on a trigger or schedule. A person approves before it counts.' },
];
const slugify = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export function j(fn: Fn, title: string, tool: string, level: Level, setup: number, freq: string, steps: string[], prompt: string, check: string): Job {
  return { slug: slugify(title), fn, title, tool, level, setup, freq, steps, prompt, check };
}
