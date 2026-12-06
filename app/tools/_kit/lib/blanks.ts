// Turn the [brackets] in a prompt into fields the owner fills in on the page.
export type Blank = { key: string; label: string; kind: 'short' | 'long' | 'attach' };
const RE = /\[([^\[\]]{2,160})\]/g;
export function findBlanks(prompt: string): Blank[] {
  const seen = new Set<string>(); const out: Blank[] = [];
  for (const m of prompt.matchAll(RE)) {
    const raw = m[1].trim();
    if (seen.has(raw) || raw === 'CHECK' || raw === 'NEED') continue;
    seen.add(raw);
    const low = raw.toLowerCase();
    const kind = /^(attach|upload)/.test(low) ? 'attach' : (/^paste/.test(low) || raw.length > 38) ? 'long' : 'short';
    const label = raw.replace(/^(paste|attach|upload)\s*:?\s*/i, '');
    out.push({ key: raw, label: label.charAt(0).toUpperCase() + label.slice(1), kind });
  }
  return out;
}
export type Biz = { name: string; sells: string; place: string; tone: string };
export const EMPTY_BIZ: Biz = { name: '', sells: '', place: '', tone: '' };
export function bizLine(b: Biz): string {
  const parts: string[] = [];
  if (b.name.trim()) parts.push(`My business is ${b.name.trim()}.`);
  if (b.sells.trim()) parts.push(`We sell ${b.sells.trim()}.`);
  if (b.place.trim()) parts.push(`We are based in ${b.place.trim()}.`);
  if (b.tone.trim()) parts.push(`Write in a ${b.tone.trim()} tone.`);
  return parts.join(' ');
}
export function buildPrompt(prompt: string, values: Record<string, string>, biz: Biz): string {
  const body = prompt.replace(RE, (all, raw: string) => {
    const v = values[raw.trim()]?.trim();
    return v ? v : all;
  });
  const about = bizLine(biz);
  return about ? `${about}\n\n${body}` : body;
}
// chatgpt.com/?q= opens ChatGPT with the prompt already typed in. Long prompts are copied instead.
export function chatGptUrl(p: string): string {
  const q = encodeURIComponent(p);
  return q.length <= 6000 ? `https://chatgpt.com/?q=${q}` : 'https://chatgpt.com/';
}
