'use client';

import { useState } from 'react';
import './promptCopy.css';

function decode(html: string) {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
}

function PromptPre({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const value = text.replace(/\s+$/, '');
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const area = document.createElement('textarea');
      area.value = value;
      document.body.appendChild(area);
      area.select();
      try { document.execCommand('copy'); } catch { /* clipboard unavailable */ }
      area.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div className="promptCopy">
      <pre>{text}</pre>
      <button type="button" onClick={copy} data-testid="copy-prompt">{copied ? 'Copied' : 'Copy'}</button>
    </div>
  );
}

/** Renders stored HTML and turns each <pre> into a copyable prompt, matching the playbook prompt blocks. */
export default function HtmlWithCopy({ html, className }: { html: string; className?: string }) {
  const parts = html.split(/(<pre>[\s\S]*?<\/pre>)/g);
  return (
    <div className={className}>
      {parts.map((part, index) => {
        const match = part.match(/^<pre>([\s\S]*?)<\/pre>$/);
        if (match) return <PromptPre key={index} text={decode(match[1])} />;
        if (!part) return null;
        return <div key={index} dangerouslySetInnerHTML={{ __html: part }} />;
      })}
    </div>
  );
}
