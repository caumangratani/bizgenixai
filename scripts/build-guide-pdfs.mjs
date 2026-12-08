// Rebuild the branded guide PDFs. Requires a production build and Google Chrome.
// Usage: npm run build && node scripts/build-guide-pdfs.mjs
// Set PDF_ORIGIN if a server is already running, otherwise this starts `next start`.
import { spawn } from 'node:child_process';
import { mkdir, stat, rm } from 'node:fs/promises';
import { resolve } from 'node:path';

const pages = [
  ['/guides/notebooklm-for-business', 'notebooklm-for-business.pdf'],
  ['/guides/context-engineering-business-context-file', 'context-engineering-business-context-file.pdf'],
  ['/playbooks/ai-power-moves', 'ai-power-moves.pdf'],
  ['/guides/claude-skills-for-business', 'claude-skills-for-business.pdf'],
  ['/guides/safe-ai-for-teams-dpdp', 'safe-ai-for-teams-dpdp.pdf'],
  ['/guides/ai-for-retail', 'ai-for-retail.pdf'],
  ['/guides/ai-for-apparel-businesses', 'ai-for-apparel-businesses.pdf'],
  ['/guides/how-to-make-ai-videos-for-business', 'how-to-make-ai-videos-for-business.pdf'],
  ['/guides/claude-vs-chatgpt-vs-gemini-for-business', 'claude-vs-chatgpt-vs-gemini-for-business.pdf'],
  ['/guides/ai-for-excel', 'ai-for-excel.pdf'],
  ['/guides/ai-for-chartered-accountants', 'ai-for-chartered-accountants.pdf'],
  ['/playbooks/chatgpt-photo-editing-prompts', 'chatgpt-photo-editing-prompts.pdf'],
  ['/resources/complete-claude-ai-guide', 'how-business-owners-use-chatgpt-claude-gemini.pdf'],
];

const chrome = process.env.CHROME || '/usr/local/bin/google-chrome';
const port = process.env.PDF_PORT || '3471';
const origin = process.env.PDF_ORIGIN || `http://127.0.0.1:${port}`;
const outDir = resolve('public/downloads');

function printPdf(url, target) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(chrome, [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--no-pdf-header-footer',
      `--user-data-dir=/tmp/chrome-pdf-${process.pid}-${Date.now()}`,
      '--virtual-time-budget=10000',
      `--print-to-pdf=${target}`,
      url,
    ], { stdio: 'ignore' });
    let settled = false;
    let last = 0;
    const finish = (error) => {
      if (settled) return;
      settled = true;
      clearInterval(watch);
      clearTimeout(timer);
      child.kill('SIGKILL');
      if (error) reject(error);
      else resolvePromise();
    };
    const watch = setInterval(async () => {
      try {
        const info = await stat(target);
        if (info.size > 2000 && info.size === last) finish();
        last = info.size;
      } catch { /* file not written yet */ }
    }, 500);
    const timer = setTimeout(() => finish(new Error(`Timed out printing ${url}`)), 45000);
    child.on('error', finish);
  });
}

async function waitFor(url) {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch { /* server still starting */ }
    await new Promise(r => setTimeout(r, 500));
  }
  throw new Error(`Server did not answer at ${url}`);
}

let server;
if (!process.env.PDF_ORIGIN) {
  server = spawn('npx', ['next', 'start', '-p', port], { stdio: 'inherit' });
  await waitFor(`${origin}/guides/notebooklm-for-business`);
}

await mkdir(outDir, { recursive: true });
try {
  for (const [path, file] of pages) {
    const target = resolve(outDir, file);
    await rm(target, { force: true });
    await printPdf(`${origin}${path}`, target);
    const info = await stat(target);
    console.log(`${file} ${info.size}`);
  }
} finally {
  if (server) server.kill('SIGTERM');
}
