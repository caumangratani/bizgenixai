// Renders every sitemap URL and fails when a title or description is over the limit,
// ends on a dangling word, "|", "-", "," or "Dr.", or is cut mid-word.
// Writes reports/titles-descriptions.tsv. Start the site first, or set SEO_ORIGIN.
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { once } from 'node:events';

const DANGLING = new Set(['and', 'or', 'for', 'the', 'a', 'an', 'of', 'to', 'with', 'in', '&', 'dr.', 'ca', 'dr']);
const origin = process.env.SEO_ORIGIN || 'http://127.0.0.1:3456';

function decode(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function lastWord(text) {
  return text.trim().replace(/[.!?]+$/u, '').split(/\s+/).pop()?.replace(/[.,:;]+$/u, '').toLowerCase() ?? '';
}

function problems(title, description) {
  const found = [];
  const keeps = title.includes('Bizgenix AI') || title.includes('Dr. CA Umang Ratani');
  if (!title) found.push('missing title');
  if (!description) found.push('missing description');
  if (title.length > 65 || (title.length > 60 && !keeps)) found.push(`title length ${title.length}`);
  if (description.length > 155) found.push(`description length ${description.length}`);
  for (const [label, text] of [['title', title], ['description', description]]) {
    const trimmed = text.trim();
    if (/[|,]$/.test(trimmed) || /(?:\s|^)[-–—]$/.test(trimmed) || /(?:^|\s)Dr\.?$/i.test(trimmed)) found.push(`${label} ends with a separator or Dr.`);
    if (DANGLING.has(lastWord(trimmed))) found.push(`${label} ends on “${lastWord(trimmed)}”`);
    if (/[A-Za-z]-$/.test(trimmed)) found.push(`${label} ends mid-word`);
  }
  return found;
}

function meta(html) {
  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? '';
  const description = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i)?.[1]
    ?? html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["'][^>]*>/i)?.[1]
    ?? '';
  return { title: decode(title).replace(/\s+/g, ' ').trim(), description: decode(description).replace(/\s+/g, ' ').trim() };
}

async function pathsFromSitemap() {
  const response = await fetch(`${origin}/sitemap.xml`);
  if (!response.ok) throw new Error(`sitemap ${response.status}`);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => {
    const url = new URL(decode(match[1]));
    return url.pathname === '' ? '/' : url.pathname.replace(/\/$/, '') || '/';
  });
}

async function listen(port) {
  const child = spawn('./node_modules/.bin/next', ['start', '-p', String(port)], { stdio: ['ignore', 'pipe', 'pipe'] });
  let log = '';
  child.stdout.on('data', chunk => { log += chunk; });
  child.stderr.on('data', chunk => { log += chunk; });
  const ready = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`next start did not listen\n${log}`)), 60000);
    const watch = () => {
      if (/Ready|started server|Local:/i.test(log)) {
        clearTimeout(timer);
        resolve();
      }
    };
    child.stdout.on('data', watch);
    child.stderr.on('data', watch);
    child.on('exit', code => {
      clearTimeout(timer);
      reject(new Error(`next start exited ${code}\n${log}`));
    });
  });
  await ready;
  return child;
}

const started = process.env.SEO_ORIGIN ? null : await listen(3456);
try {
  const paths = [...new Set(await pathsFromSitemap())];
  const failures = [];
  const rows = [];
  let cursor = 0;
  async function worker() {
    while (cursor < paths.length) {
      const path = paths[cursor++];
      const response = await fetch(`${origin}${path === '/' ? '/' : path}`);
      const html = await response.text();
      const { title, description } = meta(html);
      const found = response.ok ? problems(title, description) : [`HTTP ${response.status}`];
      if (path.startsWith('/scale-with-ai/') && !description.includes('Dr. CA Umang Ratani')) found.push('edition description omits Dr. CA Umang Ratani');
      const bannedFinanceTitle = ['Virtual', 'CFO'].join(' ');
      if (path === '/guides/outsourced-finance-lead' && new RegExp(bannedFinanceTitle, 'i').test(`${title} ${description}`)) found.push('uses the banned finance-lead title');
      if (path === '/tools' && (!html.includes('Built by') || !html.includes('Founder, Bizgenix AI'))) found.push('tools hub is missing the byline');
      if (path.startsWith('/guides/') && path.split('/').length === 3) {
        const steps = html.match(/aria-labelledby="next-steps-title"[\s\S]*?<\/section>/);
        const stepLinks = steps ? [...steps[0].matchAll(/<a\s/g)].length : 0;
        if (stepLinks !== 3) found.push(`next steps ${stepLinks}`);
        const more = html.match(/aria-labelledby="more-guides-title"[\s\S]*?<\/section>/);
        const cards = more ? [...more[0].matchAll(/<h3><a\s/g)].length : 0;
        if (cards > 8) found.push(`related cards ${cards}`);
      }
      if (path === '/' && !html.includes('gi.bizgenix.ai')) found.push('footer missing gi.bizgenix.ai');
      if (found.length) failures.push(`${path}: ${found.join('; ')} | ${title} | ${description}`);
      rows.push({ path, title, description });
    }
  }
  await Promise.all(Array.from({ length: 8 }, worker));
  rows.sort((a, b) => a.path.localeCompare(b.path));
  mkdirSync('reports', { recursive: true });
  const tsv = ['url\ttitle\tdescription\ttitle_chars\tdescription_chars', ...rows.map(row => {
    const cell = value => value.replace(/[\t\n\r]+/g, ' ');
    return `https://bizgenix.ai${row.path === '/' ? '' : row.path}\t${cell(row.title)}\t${cell(row.description)}\t${row.title.length}\t${row.description.length}`;
  })].join('\n') + '\n';
  writeFileSync('reports/titles-descriptions.tsv', tsv);
  if (failures.length) {
    console.error(failures.join('\n'));
    console.error(`${failures.length} of ${rows.length} URLs failed`);
    process.exit(1);
  }
  console.log(`${rows.length} URLs passed. Wrote reports/titles-descriptions.tsv`);
} finally {
  if (started) {
    started.kill('SIGTERM');
    await once(started, 'exit');
  }
}
