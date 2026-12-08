import assert from 'node:assert/strict';
import test from 'node:test';
import { articles } from '../app/blog/articles.ts';
import { caseStudies } from '../app/case-studies/content.ts';
import { guides } from '../app/guides/content.ts';
import { playbooks } from '../app/playbooks/content.ts';
import { resources } from '../app/resources/content.ts';
import { editions } from '../app/scale-with-ai/editions.ts';
import { endsBadly, finalDescription, finalTitle, withBrand } from '../app/seo.ts';
import { videos } from '../app/videos/content.ts';
import { KIT_PAGES } from '../app/tools/_kit/pages.ts';

function problems(path: string, title: string, description: string): string[] {
  const found: string[] = [];
  const keeps = title.includes('Bizgenix AI') || title.includes('Dr. CA Umang Ratani');
  if (title.length > 65 || (title.length > 60 && !keeps)) found.push(`title ${title.length}`);
  if (description.length > 155) found.push(`description ${description.length}`);
  if (endsBadly(title)) found.push(`title ends “${title.slice(-24)}”`);
  if (endsBadly(description)) found.push(`description ends “${description.slice(-24)}”`);
  if (/[A-Za-z]-$/.test(title) || /[A-Za-z]-$/.test(description)) found.push('mid-word hyphen');
  if (found.length) found.unshift(path);
  return found;
}

test('every content route’s title and description stay inside the rules', () => {
  const rows: { path: string; title: string; description: string }[] = [];
  for (const guide of guides) {
    const path = `/guides/${guide.slug}`;
    rows.push({ path, title: finalTitle(path, withBrand(guide.title)), description: finalDescription(path, guide.description) });
  }
  for (const item of playbooks) {
    const path = `/playbooks/${item.slug}`;
    rows.push({ path, title: finalTitle(path, withBrand(item.title)), description: finalDescription(path, item.answer) });
  }
  for (const video of videos) {
    const path = `/videos/${video.slug}`;
    const raw = video.title.length + 8 <= 60 ? `${video.title} (Video)` : video.title;
    rows.push({ path, title: finalTitle(path, withBrand(raw)), description: finalDescription(path, video.answer) });
  }
  for (const resource of resources) {
    const path = `/resources/${resource.slug}`;
    rows.push({ path, title: finalTitle(path, withBrand(resource.title)), description: finalDescription(path, resource.description) });
  }
  for (const edition of editions) {
    const path = `/scale-with-ai/${edition.slug}`;
    rows.push({ path, title: finalTitle(path, withBrand(`${edition.name}, ${edition.dateText}`)), description: finalDescription(path, edition.lead) });
  }
  for (const article of articles) {
    const path = `/blog/${article.slug}`;
    rows.push({ path, title: finalTitle(path, withBrand(article.title)), description: finalDescription(path, article.description) });
  }
  for (const study of caseStudies) {
    const path = `/case-studies/${study.slug}`;
    rows.push({ path, title: finalTitle(path, withBrand(`${study.client}: ${study.title}`)), description: finalDescription(path, study.summary) });
  }
  for (const page of KIT_PAGES) {
    const path = `/tools/${page.slug}`;
    rows.push({ path, title: finalTitle(path, page.title), description: finalDescription(path, page.description) });
  }
  const failed = rows.flatMap(row => problems(row.path, row.title, row.description));
  assert.deepEqual(failed, []);
});
