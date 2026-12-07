'use client';
import { useEffect, useMemo, useState } from 'react';
import { buildPrompt, chatGptUrl, findBlanks } from '@/app/tools/_kit/lib/blanks';
import { useBiz, BizCard } from './Business';
import { copyText } from './CopyButton';
import { Star } from './Favs';

export default function JobRunner({ title, prompt, slug }: { title: string; prompt: string; slug: string }) {
  const { biz } = useBiz();
  const blanks = useMemo(() => findBlanks(prompt), [prompt]);
  const fillable = blanks.filter((b) => b.kind !== 'attach');
  const attach = blanks.filter((b) => b.kind === 'attach');
  const [values, setValues] = useState<Record<string, string>>({});
  const [note, setNote] = useState('');
  const [url, setUrl] = useState('');
  // eslint-disable-next-line react-hooks/set-state-in-effect -- reads a browser-only value after hydration, on purpose
  useEffect(() => { setUrl(window.location.href); }, []);
  const final = useMemo(() => buildPrompt(prompt, values, biz), [prompt, values, biz]);
  const gpt = chatGptUrl(final);
  const prefilled = gpt.includes('?q=');
  const copyThen = async (msg: string) => { await copyText(final); setNote(msg); setTimeout(() => setNote(''), 6000); };
  const checker = `Another AI wrote the draft below for this job: "${title}".\nAct as a strict checker who has to sign it. Do not rewrite it yet.\n1. List every mistake.\n2. List every claim that may be false or that I cannot prove.\n3. List every number, date, name and promise I must verify against my own records.\n4. Say what a customer could misread.\nThen give a corrected version.\n\nDRAFT:\n[paste the draft here]`;
  const share = `https://wa.me/?text=${encodeURIComponent(`"${title}": a free AI job for business owners. It has the prompt and what you still check. No signup. ${url}`)}`;

  return (
    <section className="mt-5 rounded-2xl border-2 border-sangam bg-sangam-50 p-4 sm:p-5" aria-label="Do this job now" data-testid="job-runner">
      <p className="kicker">Do it now</p>
      <h2 className="mt-1 text-lg font-bold">{fillable.length ? `Fill ${fillable.length === 1 ? 'the blank' : `${fillable.length} blanks`}, then open it in your AI` : 'Open it in your AI'}</h2>
      {fillable.length > 0 && (
        <div className="mt-3 grid gap-3">
          {fillable.map((b) => (
            <label key={b.key} className="block">
              <span className="label">{b.label}</span>
              {b.kind === 'long'
                ? <textarea className="input min-h-24" value={values[b.key] ?? ''} onChange={(e) => setValues({ ...values, [b.key]: e.target.value })} data-testid="blank" />
                : <input className="input" value={values[b.key] ?? ''} onChange={(e) => setValues({ ...values, [b.key]: e.target.value })} data-testid="blank" />}
            </label>
          ))}
        </div>
      )}
      {attach.length > 0 && (
        <p className="mt-3 rounded-xl border border-line bg-white p-3 text-sm"><b>In the chat, also attach:</b> {attach.map((a) => a.label).join('; ')}.</p>
      )}
      <p className="hint mt-3">Use customer codes, not names. Leave out phone numbers and bank details. Blanks you skip stay in [brackets] for you to edit in the chat.</p>

      <div className="mt-3 flex flex-wrap gap-2">
        <a className="btn-primary" href={gpt} target="_blank" rel="noopener" data-testid="open-chatgpt"
          onClick={() => copyThen(prefilled ? 'Opened in ChatGPT with your prompt typed in. It is also copied, in case you need to paste.' : 'This prompt is long, so it is copied. Paste it into ChatGPT.')}>
          Open in ChatGPT
        </a>
        <a className="btn-ghost" href="https://claude.ai/new" target="_blank" rel="noopener" data-testid="open-claude" onClick={() => copyThen('Copied. Paste it into Claude.')}>Copy, open Claude</a>
        <a className="btn-ghost" href="https://gemini.google.com/app" target="_blank" rel="noopener" data-testid="open-gemini" onClick={() => copyThen('Copied. Paste it into Gemini.')}>Copy, open Gemini</a>
        <button type="button" className="btn-ghost" onClick={() => copyThen('Copied.')} data-testid="copy-prompt">Copy prompt</button>
      </div>
      {note && <p className="mt-2 text-sm font-semibold text-sangam-dark" role="status">{note}</p>}

      <details className="mt-4">
        <summary className="cursor-pointer text-sm font-semibold">See the full prompt</summary>
        <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-line bg-white p-3 text-[13px] leading-relaxed" data-testid="job-prompt">{final}</pre>
      </details>

      <div className="mt-4 rounded-xl border border-line bg-white p-3" data-testid="second-check">
        <p className="text-sm font-bold">Got the draft? Check it with a second AI.</p>
        <p className="hint mt-1">One AI makes, another checks. Paste the draft into a different assistant with this checker prompt.</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <a className="btn-ghost !py-2" href="https://gemini.google.com/app" target="_blank" rel="noopener" data-testid="check-gemini" onClick={async () => { await copyText(checker); setNote('Checker prompt copied. Paste it into Gemini, then paste the draft under it.'); }}>Copy checker, open Gemini</a>
          <a className="btn-ghost !py-2" href="https://claude.ai/new" target="_blank" rel="noopener" onClick={async () => { await copyText(checker); setNote('Checker prompt copied. Paste it into Claude, then paste the draft under it.'); }}>Copy checker, open Claude</a>
        </div>
      </div>

      <div className="mt-4"><BizCard compact /></div>

      <div className="mt-4 flex flex-wrap gap-2">
      <a className="btn-ghost w-full sm:w-auto" href={share} target="_blank" rel="noopener" data-testid="share-whatsapp">Send this job to an owner on WhatsApp</a>
      <Star slug={slug} withLabel />
      </div>
    </section>
  );
}
