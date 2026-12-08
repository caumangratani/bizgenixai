import { SITE_URL } from '../../seo';

/** Person creator for a tool page. honorificPrefix is "Dr. CA"; worksFor Bizgenix AI. */
export function toolCreatorNode(path: string) {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}${path}#creator`,
    name: 'Umang Ratani',
    honorificPrefix: 'Dr. CA',
    url: 'https://www.umangratani.com/',
    jobTitle: 'Founder, Bizgenix AI',
    worksFor: { '@type': 'Organization', name: 'Bizgenix AI', '@id': `${SITE_URL}/#organization` },
  };
}

export function toolAppNode(opts: {
  path: string;
  name: string;
  description: string;
  applicationCategory: 'BusinessApplication' | 'FinanceApplication';
  featureList: string[];
}) {
  return {
    '@type': 'WebApplication',
    name: opts.name,
    url: `${SITE_URL}${opts.path}`,
    applicationCategory: opts.applicationCategory,
    operatingSystem: 'Any (runs in the browser)',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR' },
    description: opts.description,
    featureList: opts.featureList,
    creator: { '@id': `${SITE_URL}${opts.path}#creator` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}
