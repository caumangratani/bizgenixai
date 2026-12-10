import type { MetadataRoute } from 'next';
import { caseStudies } from './case-studies/content';
import { articles } from './blog/articles';
import { EXTERNAL_CANONICAL } from './blog/canonicals';
import { guides } from './guides/content';
import { resources } from './resources/content';
import { videos, thumb } from './videos/content';
import { playbooks } from './playbooks/content';
import { editions } from './scale-with-ai/editions';
import { KIT_PAGES } from './tools/_kit/pages';
import { JOBS } from './tools/_kit/lib/jobs';
import { INDEXED_CITY_PAGES } from './ai-company/cities';

const BASE = 'https://bizgenix.ai';
// Last substantive update of the page group. Change it when those pages change.
const SITE_UPDATED = new Date('2026-12-09');
const CASE_STUDIES_UPDATED = new Date('2026-11-14');

const routes: { path: string; priority: number }[] = [
  { path: '', priority: 1 },
  { path: '/ai-automation', priority: 0.9 },
  { path: '/ai-consulting', priority: 0.9 },
  { path: '/custom-solutions', priority: 0.9 },
  { path: '/courses', priority: 0.9 },
  { path: '/products', priority: 0.8 },
  { path: '/products/growth-intelligence', priority: 0.9 },
  { path: '/products/ai-crm', priority: 0.9 },
  { path: '/products/voice-ai', priority: 0.8 },
  { path: '/products/bizchat', priority: 0.8 },
  { path: '/products/scaleos', priority: 0.8 },
  { path: '/ai-consultant-ahmedabad', priority: 0.8 },
  { path: '/industries/textile', priority: 0.8 },
  { path: '/industries/real-estate-construction', priority: 0.8 },
  { path: '/case-studies', priority: 0.8 },
  { path: '/blog', priority: 0.7 },
  { path: '/guides', priority: 0.7 },
  { path: '/tally', priority: 0.8 },
  { path: '/global', priority: 0.8 },
  { path: '/corporate-ai-training', priority: 0.9 },
  { path: '/proof/training', priority: 0.8 },
  { path: '/proof/solutions', priority: 0.8 },
  { path: '/scale-with-ai', priority: 0.9 },
  { path: '/resources', priority: 0.8 },
  { path: '/videos', priority: 0.8 },
  { path: '/playbooks', priority: 0.8 },
  { path: '/ai-trainer-india', priority: 0.9 },
  { path: '/ai-trainer-ahmedabad', priority: 0.8 },
  { path: '/about/umang-ratani', priority: 0.8 },
  { path: '/faq', priority: 0.8 },
  { path: '/pricing', priority: 0.8 },
  { path: '/ai-agent-development', priority: 0.9 },
  { path: '/tools/where-is-my-money-stuck', priority: 0.9 },
  { path: '/tools', priority: 0.7 },
  { path: '/tools/five-leak-score', priority: 0.9 },
  { path: '/industries/manufacturing', priority: 0.8 },
  { path: '/proof', priority: 0.8 },
  { path: '/ai-solutions-company-india', priority: 0.9 },
  { path: '/ai-solutions-company-gujarat', priority: 0.6 },
  { path: '/corporate-ai-training-gujarat', priority: 0.6 },
  { path: '/ai-automation-ahmedabad', priority: 0.6 },
  { path: '/ai-company', priority: 0.7 },
  ...INDEXED_CITY_PAGES.map(c => ({ path: `/ai-company/${c.slug}`, priority: 0.8 })),
  { path: '/press', priority: 0.5 },
  { path: '/tools/ai-readiness-score', priority: 0.9 },
  { path: '/tools/gst-reconciliation', priority: 0.9 },
  { path: '/tools/compliance-calendar', priority: 0.9 },
  { path: '/tools/tds-calculator', priority: 0.9 },
  { path: '/tools/ratio-analysis-calculator', priority: 0.9 },
  { path: '/tools/working-capital-calculator', priority: 0.9 },
  { path: '/tools/whatsapp-link-generator', priority: 0.9 },
  { path: '/tools/monthly-mis-builder', priority: 0.9 },
  ...KIT_PAGES.map(page => ({ path: `/tools/${page.slug}`, priority: 0.7 })),
  { path: '/tools/ai-jobs', priority: 0.7 },
  ...JOBS.map(job => ({ path: `/tools/ai-jobs/${job.slug}`, priority: 0.5 })),
  ...editions.map(e => ({ path: `/scale-with-ai/${e.slug}`, priority: 0.7 })),
  ...resources.map(r => ({ path: `/resources/${r.slug}`, priority: 0.6 })),
  { path: '/about', priority: 0.6 },
  { path: '/contact', priority: 0.6 },
  { path: '/privacy-policy', priority: 0.2 },
  { path: '/terms', priority: 0.2 },
  { path: '/data-deletion', priority: 0.2 },
];

// Never publish a lastmod in the future: search engines distrust the whole sitemap when they see one.
const notFuture = (d: Date) => (d.getTime() > Date.now() ? new Date() : d);

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = routes.map(({ path, priority }) => ({ url: `${BASE}${path}`, lastModified: SITE_UPDATED, priority }));
  const studies = caseStudies.map(study => ({ url: `${BASE}/case-studies/${study.slug}`, lastModified: CASE_STUDIES_UPDATED, priority: 0.6 }));
  const posts = articles.filter(article => !(article.slug in EXTERNAL_CANONICAL)).map(article => ({ url: `${BASE}/blog/${article.slug}`, lastModified: new Date(article.modified || article.date), priority: 0.7 }));
  const guidePages = guides.map(guide => ({ url: `${BASE}/guides/${guide.slug}`, lastModified: new Date(guide.updated), priority: 0.8 }));
  const videoPages = videos.map(video => ({
    url: `${BASE}/videos/${video.slug}`,
    lastModified: SITE_UPDATED,
    priority: 0.7,
    videos: [{ title: video.title, thumbnail_loc: thumb(video.youtubeId), description: video.summary.slice(0, 2000), player_loc: `https://www.youtube.com/embed/${video.youtubeId}`, duration: Math.min(video.durationSec, 28800), publication_date: video.published, family_friendly: 'yes' as const, live: 'no' as const }],
  }));
  const playbookPages = playbooks.map(item => ({ url: `${BASE}/playbooks/${item.slug}`, lastModified: new Date(item.checked), priority: 0.8 }));
  const claudeGuide = `${BASE}/resources/complete-claude-ai-guide`;
  return [...pages, ...guidePages, ...playbookPages, ...videoPages, ...posts, ...studies].map(entry => {
    const lastModified = entry.url === claudeGuide ? new Date('2026-12-08') : entry.lastModified;
    return lastModified ? { ...entry, lastModified: notFuture(new Date(lastModified)) } : entry;
  });
}
