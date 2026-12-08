'use client';

import { useState } from 'react';
import { maskSensitive } from '../lib/mask';
import { copyText } from './CopyButton';

export type PromptItem = { title: string; body: string };

const LIMIT = 1500;

function openHref(kind: 'chatgpt' | 'claude' | 'gemini', text: string): string {
  if (kind === 'gemini' || text.length > LIMIT) {
    if (kind === 'claude') return 'https://claude.ai/new';
    if (kind === 'gemini') return 'https://gemini.google.com/app';
    return 'https://chatgpt.com/';
  }
  const q = encodeURIComponent(text);
  if (kind === 'claude') return `https://claude.ai/new?q=${q}`;
  return `https://chatgpt.com/?q=${q}`;
}

export function PromptPack({ prompts, names = [] }: { prompts: PromptItem[]; names?: string[] }) {
  const [mask, setMask] = useState(true);
  const [copied, setCopied] = useState('');
  const prepared = prompts.map((item) => ({ ...item, text: mask ? maskSensitive(item.body, names) : item.body }));

  return (
    <section className="ba-card ba-prompts" aria-label="AI prompt pack">
      <p className="ba-kicker">Prompt pack</p>
      <h2>Copy a prompt into the AI you already use</h2>
      <p className="ba-note">AI drafts. You check the numbers and the law before you use it.</p>
      <label className="ba-check">
        <input type="checkbox" checked={mask} onChange={(event) => setMask(event.target.checked)} />
        Hide names, PAN and GSTIN
      </label>
      {prepared.map((item) => (
        <details key={item.title}>
          <summary>{item.title}</summary>
          <pre>{item.text}</pre>
          <p className="ba-hint">{item.text.length.toLocaleString('en-IN')} characters{item.text.length > LIMIT ? '. This one is long: copy it, then paste. The link opens a new tab.' : ''}</p>
          <div className="ba-actions">
            <button type="button" className="ba-btn" onClick={async () => { await copyText(item.text); setCopied(item.title); window.setTimeout(() => setCopied(''), 1600); }}>
              {copied === item.title ? 'Copied' : 'Copy'}
            </button>
            <a className="ba-ghost" href={openHref('chatgpt', item.text)} target="_blank" rel="noopener noreferrer">Open in ChatGPT</a>
            <a className="ba-ghost" href={openHref('claude', item.text)} target="_blank" rel="noopener noreferrer">Open in Claude</a>
            <a className="ba-ghost" href={openHref('gemini', item.text)} target="_blank" rel="noopener noreferrer" onClick={() => { void copyText(item.text); }}>Open in Gemini</a>
          </div>
        </details>
      ))}
    </section>
  );
}
