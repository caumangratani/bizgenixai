import type { Metadata } from 'next';
import { HAND_META } from './meta-overrides';
import { PRESS_SUBJECT_OF } from './press';

export const SITE_URL = 'https://bizgenix.ai';
export const DEFAULT_OG_IMAGE = { url: '/custom-solutions-hero.webp', width: 1450, height: 1088, alt: 'Bizgenix AI: AI automation and custom AI solutions' };

const BRAND_SUFFIX = ' | Bizgenix AI';

/** A title may use 61–65 characters only to keep "Bizgenix AI" or "Dr. CA Umang Ratani" intact. */
export const TITLE_LIMIT = 60;
export const TITLE_HARD_LIMIT = 65;
export const DESCRIPTION_LIMIT = 155;

/** Words a title or description must not end on. "Dr." and "CA" are included so a cut never stops on the honorific. */
const DANGLING = new Set(['and', 'or', 'for', 'the', 'a', 'an', 'of', 'to', 'with', 'in', '&', 'dr.', 'ca', 'dr']);

/** A period after one of these is not the end of a sentence. */
const ABBREV = /^(?:Dr|CA|Mr|Mrs|Ms|Prof|Sr|Jr|St|No|vs|Inc|Fig|etc|e\.g|i\.e|Pvt|Ltd|U\.S|U\.K|a\.m|p\.m)$/i;

const SEGMENT_SEPARATORS = [' | ', ' — ', ' – ', ' - '];

function squash(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

function lastWord(text: string): string {
  return text.trim().split(/\s+/).pop() ?? '';
}

/** True when the line ends on a dangling word, a separator, or a bare "Dr." */
export function endsBadly(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) return true;
  if (/[|,]$/.test(trimmed)) return true;
  if (/(?:\s|^)[-–—]$/.test(trimmed)) return true;
  if (/(?:^|\s)Dr\.?$/i.test(trimmed)) return true;
  const token = lastWord(trimmed).replace(/[.!?]+$/u, '');
  const bare = token.replace(/[.,:;]+$/u, '').toLowerCase();
  return DANGLING.has(bare) || DANGLING.has(token.toLowerCase());
}

function stripDangling(text: string): string {
  let current = text.replace(/[\s,;:|–—-]+$/u, '').trim();
  while (current && endsBadly(current)) {
    if (/(?:^|\s)Dr\.?$/i.test(current)) {
      current = current.replace(/(?:^|\s)Dr\.?$/i, '').replace(/[\s,;:|–—-]+$/u, '').trim();
      continue;
    }
    const parts = current.split(/\s+/);
    parts.pop();
    current = parts.join(' ').replace(/[\s,;:|–—-]+$/u, '').trim();
  }
  return current;
}

function keepsBrandOrByline(text: string): boolean {
  return text.includes('Bizgenix AI') || text.includes('Dr. CA Umang Ratani');
}

function lastSegmentCut(text: string): number {
  let best = -1;
  for (const separator of SEGMENT_SEPARATORS) {
    const index = text.lastIndexOf(separator);
    if (index > best) best = index;
  }
  return best;
}

/** If a cut lands inside "for Growing Teams", drop back to the word before "for". */
function dropPartialPhrase(head: string): string {
  const parts = head.split(/\s+/);
  if (parts.length < 3) return stripDangling(head);
  const prev = parts[parts.length - 2]?.replace(/[.,:;]+$/u, '').toLowerCase() ?? '';
  if (DANGLING.has(prev) || prev === 'dr.' || prev === 'dr') parts.pop();
  return stripDangling(parts.join(' '));
}

/** Cut at a word boundary. Never returns a mid-word slice or a dangling tail such as "for Growing". */
export function clipAtWord(text: string, max: number): string {
  const clean = squash(text);
  if (clean.length <= max) return stripDangling(clean) || clean;
  const cut = clean.slice(0, max).lastIndexOf(' ');
  if (cut <= 0) return '';
  const head = clean.slice(0, cut);
  return dropPartialPhrase(head);
}

/** Prefer a colon, comma, semicolon or dash when that leaves a complete phrase inside the limit. */
function cutAtNaturalBreak(text: string, limit: number): string {
  let best = '';
  const pattern = /(?::\s|;\s|,\s| — | – | - | \| )/g;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? -1;
    if (index < 20) continue;
    const head = stripDangling(text.slice(0, index));
    if (head.length >= 20 && head.length <= limit && head.length > best.length && !endsBadly(head)) best = head;
  }
  if (best) return best;
  let head = clipAtWord(text, limit);
  while (head.length > limit && head.includes(' ')) head = stripDangling(head.slice(0, head.lastIndexOf(' ')));
  return head;
}

/**
 * Query words first. A title already within 60 characters is returned unchanged.
 * Trailing " | ", " — " and " - " segments are dropped whole before any word is cut.
 * 61–65 is allowed only when that is what keeps "Bizgenix AI" or "Dr. CA Umang Ratani" in the line.
 */
export function fitTitle(title: string): string {
  const clean = squash(title);
  if (clean.length <= TITLE_LIMIT) return clean;

  let current = clean;
  while (current.length > TITLE_LIMIT) {
    const index = lastSegmentCut(current);
    if (index < 12) break;
    const head = current.slice(0, index).trim();
    const tail = current.slice(index).replace(/^\s+(?:[|—–-])\s+/, '').trim();
    if (!head) break;
    // A short stub such as "ScaleOS" should not replace the descriptive phrase after the separator.
    if (head.length < 18 && tail.length > head.length) break;
    current = head;
  }

  if (current.length <= TITLE_LIMIT && !endsBadly(current)) return current;
  // 61–65 only when a cut back to 60 would drop the brand or the byline.
  if (current.length <= TITLE_HARD_LIMIT && keepsBrandOrByline(current) && !endsBadly(current)) {
    const tighter = cutAtNaturalBreak(current, TITLE_LIMIT);
    const losesByline = current.includes('Dr. CA Umang Ratani') && !tighter.includes('Dr. CA Umang Ratani');
    const losesBrand = current.includes('Bizgenix AI') && !tighter.includes('Bizgenix AI');
    if (losesByline || losesBrand) return current;
  }

  const cut = cutAtNaturalBreak(current, TITLE_LIMIT);
  if (cut && cut.length <= TITLE_LIMIT && !endsBadly(cut)) return cut;
  let fallback = cut;
  while (fallback && (fallback.length > TITLE_LIMIT || endsBadly(fallback)) && fallback.includes(' ')) {
    fallback = stripDangling(fallback.slice(0, fallback.lastIndexOf(' ')));
  }
  return fallback || cut;
}

function abbreviationPeriod(text: string, periodIndex: number): boolean {
  const token = text.slice(0, periodIndex).split(/\s+/).pop() ?? '';
  if (/\d$/.test(token) && /\d/.test(text[periodIndex + 1] ?? '')) return true;
  return ABBREV.test(token);
}

/** Answer first, 155 characters or fewer. A real sentence end wins. "Dr.", "CA.", "e.g.", "i.e.", "Pvt." and "Ltd." are not sentence ends. */
export function fitDescription(description: string): string {
  const clean = squash(description);
  if (clean.length <= DESCRIPTION_LIMIT) return clean;

  let last = -1;
  const window = clean.slice(0, DESCRIPTION_LIMIT);
  for (let i = 0; i < window.length; i++) {
    const mark = window[i];
    if (mark !== '.' && mark !== '!' && mark !== '?') continue;
    const next = clean[i + 1];
    if (next !== undefined && !/\s/.test(next)) continue;
    if (mark === '.' && abbreviationPeriod(clean, i)) continue;
    if (i >= 40) last = i;
  }
  if (last >= 40) return clean.slice(0, last + 1);

  let head = cutAtNaturalBreak(clean, DESCRIPTION_LIMIT - 1).replace(/[.!?]+$/u, '').trim();
  head = stripDangling(head);
  while (head && `${head}.`.length > DESCRIPTION_LIMIT && head.includes(' ')) {
    head = stripDangling(head.slice(0, head.lastIndexOf(' ')));
  }
  if (!head) return clean.slice(0, DESCRIPTION_LIMIT).replace(/\s+\S*$/, '').trim();
  return /[.!?]$/.test(head) ? head : `${head}.`;
}

/** Hand-written finals live in meta-overrides.ts. The fitter only runs when a page has no final of its own. */
export function finalTitle(path: string, title: string): string {
  return fitTitle(HAND_META[path]?.title ?? title);
}

export function finalDescription(path: string, description: string): string {
  return fitDescription(HAND_META[path]?.description ?? description);
}

/** Add the brand suffix only when the total stays at 60 characters. */
export function withBrand(title: string): string {
  const base = title.replace(/\s*\|\s*Bizgenix AI\s*$/i, '').trim();
  const branded = `${base}${BRAND_SUFFIX}`;
  return branded.length <= 60 ? branded : fitTitle(base);
}

/** Person and publisher for tool JSON-LD. The person is Umang Ratani; the organisation is Bizgenix AI. */
export const toolCreatorPerson = {
  '@type': 'Person',
  name: 'Umang Ratani',
  honorificPrefix: 'Dr. CA',
  url: 'https://www.umangratani.com',
  jobTitle: 'Founder & CEO',
  worksFor: { '@type': 'Organization', name: 'Bizgenix AI', url: `${SITE_URL}/` },
};

export const toolPublisher = {
  '@type': 'Organization',
  name: 'Bizgenix AI',
  url: `${SITE_URL}/`,
};

export function withToolAttribution(node: Record<string, unknown>): Record<string, unknown> {
  const type = node['@type'];
  const types = Array.isArray(type) ? type : [type];
  const isApp = types.some(item => item === 'WebApplication' || item === 'SoftwareApplication');
  const isHowTo = types.some(item => item === 'HowTo');
  if (!isApp && !isHowTo) return node;
  const person = { '@id': `${SITE_URL}/#founder` };
  const publisher = { '@id': `${SITE_URL}/#organization` };
  if (!isApp) return { ...node, creator: person, author: person, publisher };
  return {
    ...node,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any (web browser)',
    isAccessibleForFree: true,
    inLanguage: 'en-IN',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    creator: person,
    author: person,
    publisher,
  };
}

type PageMetaInput = {
  title: string;
  description: string;
  /** Path beginning with "/", e.g. "/about". */
  path: string;
  type?: 'website' | 'article';
  image?: { url: string; width?: number; height?: number; alt?: string };
  publishedTime?: string;
  index?: boolean;
};

/**
 * One place for per-page metadata. A page-level `openGraph` object replaces the
 * root one, so every page must carry its own image and URL or shared links lose
 * their preview.
 */
export function pageMeta({ title, description, path, type = 'website', image = DEFAULT_OG_IMAGE, publishedTime, index = true }: PageMetaInput): Metadata {
  const fittedTitle = finalTitle(path, title);
  const fittedDescription = finalDescription(path, description);
  return {
    title: fittedTitle,
    description: fittedDescription,
    alternates: { canonical: path },
    robots: index ? undefined : { index: false, follow: true },
    openGraph: {
      title: fittedTitle,
      description: fittedDescription,
      type,
      url: path,
      siteName: 'Bizgenix AI',
      locale: 'en_IN',
      images: [image],
      ...(type === 'article' && publishedTime ? { publishedTime, authors: ['Umang Ratani'] } : {}),
    },
    twitter: { card: 'summary_large_image', title: fittedTitle, description: fittedDescription, images: [image.url] },
  };
}

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': `${SITE_URL}/#organization`,
      name: 'Bizgenix AI Solutions Pvt Ltd',
      legalName: 'Bizgenix AI Solutions Private Limited',
      alternateName: ['Bizgenix AI', 'Bizgenix AI Solutions Pvt Ltd'],
      taxID: '24AANCB9672M1ZX',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/bizgenixlogo.webp`,
      image: `${SITE_URL}/custom-solutions-hero.webp`,
      description: 'AI automation and AI development company in Ahmedabad building AI agents, workflow and WhatsApp automation, CRM, voice AI, custom AI solutions and corporate AI training for Indian businesses.',
      email: 'info@bizgenix.ai',
      telephone: '+91-87806-71906',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'G-13, Silver Radiance-2, Science City Road, Sola',
        addressLocality: 'Ahmedabad',
        addressRegion: 'Gujarat',
        postalCode: '380060',
        addressCountry: 'IN',
      },
      geo: { '@type': 'GeoCoordinates', latitude: 23.0767474, longitude: 72.5080332 },
      // Google Business Profile (CID 6603256618122939709). Hours match the profile as read on 10 Dec 2026: Mon-Fri 10:30-18:00 IST.
      hasMap: 'https://www.google.com/maps?cid=6603256618122939709',
      openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:30', closes: '18:00' }],
      areaServed: ['India', 'United States', 'United Kingdom', 'United Arab Emirates', 'Singapore', 'Australia', 'Canada'].map(name => ({ '@type': 'Country', name })),
      foundingDate: '2025',
      foundingLocation: { '@type': 'Place', name: 'Ahmedabad, Gujarat, India' },
      founder: { '@id': `${SITE_URL}/#founder` },
      sameAs: ['https://www.google.com/maps?cid=6603256618122939709', 'https://www.linkedin.com/company/bizgenix-ai-solutions/', 'https://www.instagram.com/bizgenix.ai/', 'https://www.crunchbase.com/organization/bizgenix-ai', 'https://clutch.co/profile/bizgenix-ai', 'https://www.sortlist.com/agency/bizgenix-ai'],
      knowsAbout: ['AI automation', 'Custom AI solutions', 'AI consulting', 'AI agents', 'WhatsApp automation', 'Voice AI', 'AI CRM', 'Corporate AI training', 'Business analytics on Tally data', 'AI for textile manufacturing', 'AI for real estate and construction'],
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#founder`,
      name: 'Umang Ratani',
      alternateName: ['Dr. CA Umang Ratani', 'Dr. CA Umang R. Ratani', 'CA Umang Ratani', 'Dr Umang Ratani'],
      honorificPrefix: 'Dr.',
      jobTitle: 'Founder and CEO, Bizgenix AI',
      description: 'Chartered accountant, TEDx speaker and AI trainer. Founder and CEO of Bizgenix AI and lead trainer of Scale With AI, which has run one-day AI workshops in Ahmedabad, Surat, Mumbai and Vadodara.',
      knowsAbout: ['AI implementation for business', 'Corporate AI training', 'AI education', 'AI agents', 'AI automation', 'Business strategy', 'Finance and accounting'],
      worksFor: { '@id': `${SITE_URL}/#organization` },
      url: `${SITE_URL}/about/umang-ratani`,
      image: `${SITE_URL}/people/dr-ca-umang-ratani.jpg`,
      subjectOf: PRESS_SUBJECT_OF,
      sameAs: ['https://www.linkedin.com/in/umangratani/', 'https://www.umangratani.com/', 'https://www.umangratani.com/story.html', 'https://www.instagram.com/umangratani.ai/', 'https://www.youtube.com/@umangratani', 'https://x.com/umangratani'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Bizgenix AI',
      url: `${SITE_URL}/`,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-IN',
    },
  ],
};
