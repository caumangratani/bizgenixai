// Page copy for the 101 AI job pages under /tools/ai-jobs, built from the job data in ./lib/jobs.
import { FUNCTIONS, JOBS, LEVELS, jobBySlug, leakInfo, type Fn, type Job } from './lib/jobs';

export { JOBS, jobBySlug, leakInfo };

/** Our own page that runs this kind of job every week, for the "next step" button. */
export const NEXT_BY_FN: Record<Fn, { label: string; href: string; cta: string }> = {
  sales: { label: 'Bizgenix AI CRM', href: '/products/ai-crm', cta: 'Capture and follow up every lead' },
  marketing: { label: 'AI automation', href: '/ai-automation', cta: 'Put your marketing jobs on autopilot' },
  service: { label: 'BizChat WhatsApp automation', href: '/products/bizchat', cta: 'Answer customers on WhatsApp with BizChat' },
  finance: { label: 'Growth Intelligence', href: '/products/growth-intelligence', cta: 'See where cash is stuck with Growth Intelligence' },
  people: { label: 'Corporate AI training', href: '/corporate-ai-training', cta: 'Train your team to run jobs like this' },
  operations: { label: 'ScaleOS', href: '/products/scaleos', cta: 'Run tasks and approvals in ScaleOS' },
  owner: { label: 'Custom AI solutions', href: '/custom-solutions', cta: 'Have us build this as a system' },
};

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export function jobCopy(job: Job) {
  const leak = leakInfo(job.slug);
  const fn = FUNCTIONS.find(f => f.id === job.fn)!;
  const level = LEVELS.find(l => l.id === job.level)!;
  const title = [`${job.title}: Free AI Prompt | Bizgenix AI`, `${job.title} with AI | Bizgenix AI`, `${job.title} | Bizgenix AI`, job.title]
    .find(t => t.length <= 60) ?? job.title.slice(0, 60).replace(/\s+\S*$/, '');
  const description = [
    `${job.title} with AI. A free, ready ${job.tool} prompt for business owners: fill the blanks, run it, and see what a person still checks before it goes out.`,
    `${job.title} with AI. A free, ready ${job.tool} prompt: fill the blanks, run it, and see what a person still checks before it goes out.`,
    `${job.title} with AI. A free, ready prompt: fill the blanks, run it, and see what a person still checks before it goes out.`,
    `${job.title} with AI. A free, ready prompt with setup steps and what a person still checks.`,
    `${job.title}: a free, ready AI prompt with the steps and the check a person still does.`,
  ].find(d => d.length <= 155) ?? `${job.title}: a free, ready AI prompt.`;
  const lead = `A ready AI job for the ${leak.name.toLowerCase()} leak ("${leak.says}"): ${lower(job.title)} with ${job.tool}, in about ${job.setup} minutes of setup. Fill the blanks below, open the prompt in ChatGPT, Claude or Gemini, and check the result before it goes out.`;
  const items = [
    { title: 'The tool', text: `${job.tool}. ${level.line}` },
    { title: 'Setup and rhythm', text: `About ${job.setup} minutes to set up once. Then ${job.freq.toLowerCase()}.` },
    { title: 'What you still check', text: job.check },
    { title: 'Which leak it fixes', text: `${leak.name}: ${leak.line}` },
  ];
  const steps = job.steps.map((text, i) => ({ title: `Step ${i + 1}`, text }));
  const faqs = [
    { q: `How do I ${lower(job.title)} with AI?`, a: job.steps.join(' ') },
    { q: 'Which AI tool should I use for this job?', a: `This job is written for ${job.tool}. The prompt also works in ChatGPT, Claude or Gemini: fill the blanks and press the button for the assistant you use.` },
    { q: 'What should a person check before using the result?', a: `${job.check} AI drafts and a named person approves. Try it on a few real past cases before you rely on it.` },
    { q: 'Is my business information safe?', a: 'The blanks you fill stay in your browser. Text goes to an AI assistant only when you press the button to open it there. Use customer codes instead of names, and leave out phone numbers and bank details.' },
  ];
  const peers = JOBS.filter(x => x.fn === job.fn);
  const pos = peers.findIndex(x => x.slug === job.slug);
  const related = [1, 2, 3].map(k => peers[(pos + k) % peers.length]).filter(x => x.slug !== job.slug);
  return { leak, fn, level, title, description, lead, items, steps, faqs, related, next: NEXT_BY_FN[job.fn] };
}
