'use client';
// app/tools/_kit/EmbedBadge.tsx — "Embed this tool" box shown under every free tool (SEO desk, 10 Dec 2026).
// Gives site owners a small HTML badge that links back to the tool page. Plain text link, no script, no iframe,
// no tracking beyond UTM parameters. The link is followed (no rel="nofollow") because it points to a real tool.
import { useState } from 'react';

const SITE = 'https://bizgenix.ai';

export function badgeHtml(path: string, name: string): string {
  const url = `${SITE}${path}?utm_source=embed&utm_medium=badge&utm_campaign=free-tools`;
  const label = `Free ${name} by Bizgenix AI`.replace(/[<>"]/g, '');
  return `<a href="${url}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border:1px solid #1E6138;border-radius:999px;color:#1E6138;background:#fff;font:600 14px/1.2 system-ui,sans-serif;text-decoration:none">${label} →</a>`;
}

export default function EmbedBadge({ path, name }: { path: string; name: string }) {
  const html = badgeHtml(path, name);
  const [copied, setCopied] = useState(false);
  return (
    <section className="embedBadge" aria-labelledby="embed-badge-title">
      <h2 id="embed-badge-title">Embed this tool on your site</h2>
      <p>Useful to your readers or clients? Paste this link button on your website, blog or resource page. It opens the free tool on bizgenix.ai.</p>
      <div className="embedBadgePreview" dangerouslySetInnerHTML={{ __html: html }} />
      <pre className="embedBadgeCode"><code>{html}</code></pre>
      <button type="button" onClick={() => { void navigator.clipboard?.writeText(html).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }); }}>
        {copied ? 'Copied' : 'Copy HTML'}
      </button>
    </section>
  );
}
