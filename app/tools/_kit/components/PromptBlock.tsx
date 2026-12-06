'use client';
import { useState } from 'react';

export function PromptBlock({ prompt, note }: { prompt: string; note?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = prompt; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch {}
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <section className="mt-8 rounded-2xl border-2 border-sangam bg-sangam-50 p-4 sm:p-5" aria-label="Copy this prompt">
      <p className="kicker">Go further with AI</p>
      <h2 className="mt-1 text-lg font-bold">Copy this prompt into ChatGPT, Claude or Grok</h2>
      <p className="hint mt-1">
        {note ?? 'The prompt carries only what you see below. Read it before you paste, and remove anything you would not share.'}
      </p>
      <pre className="mt-3 max-h-72 overflow-auto whitespace-pre-wrap rounded-xl border border-line bg-white p-3 text-[13px] leading-relaxed text-ink">{prompt}</pre>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="btn-primary" onClick={copy} data-testid="copy-prompt">
          {copied ? 'Copied' : 'Copy prompt'}
        </button>
        <a className="btn-ghost" href="https://chatgpt.com/" target="_blank" rel="noopener">Open ChatGPT</a>
        <a className="btn-ghost" href="https://claude.ai/new" target="_blank" rel="noopener">Open Claude</a>
        <a className="btn-ghost" href="https://grok.com/" target="_blank" rel="noopener">Open Grok</a>
      </div>
      <p className="hint mt-2">A person still checks the answer before anything goes to a customer.</p>
    </section>
  );
}
