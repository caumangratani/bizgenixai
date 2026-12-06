'use client';
import { useState } from 'react';

export async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text); return; } catch {}
  const ta = document.createElement('textarea');
  ta.value = text; document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); } catch {}
  ta.remove();
}

export function CopyButton({ text, label = 'Copy prompt', className = 'btn-primary', testId = 'copy-prompt' }: { text: string; label?: string; className?: string; testId?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button type="button" className={className} data-testid={testId}
      onClick={async () => { await copyText(text); setCopied(true); setTimeout(() => setCopied(false), 1800); }}>
      {copied ? 'Copied ✓' : label}
    </button>
  );
}
