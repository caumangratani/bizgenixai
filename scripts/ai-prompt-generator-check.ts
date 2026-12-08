import { buildPrompts, PROMPT_TASKS } from '../app/tools/_kit/lib/prompts/build';

let failed = 0;
function check(name: string, ok: boolean, detail = '') {
  if (ok) console.log(`ok  ${name}`);
  else { failed += 1; console.error(`FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
}

check('eight tasks', PROMPT_TASKS.length === 8, String(PROMPT_TASKS.length));
const prompts = buildPrompts({
  role: 'Chartered accountant',
  taskId: 'gst-notice',
  toneId: 'formal',
  values: { section: 'Section 73', period: 'July 2026', facts: '', reply: 'Credit note in August' },
});
check('three drafts', Boolean(prompts.chatgpt && prompts.claude && prompts.gemini));
check('user fact is in the draft', prompts.chatgpt.includes('Credit note in August') && prompts.gemini.includes('Section 73'));
check('blank field becomes a check mark', prompts.claude.includes('[CHECK]'));
check('no PAN request', prompts.chatgpt.includes('Do not ask me to paste a PAN'));
check('models differ', prompts.chatgpt !== prompts.claude && prompts.claude !== prompts.gemini);

if (failed) { console.error(`${failed} failed`); process.exit(1); }
console.log('AI prompt checks passed');
