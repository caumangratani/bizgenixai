import { SITE_URL } from '../../seo';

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
    applicationCategory: 'BusinessApplication' as const,
    operatingSystem: 'Any (web browser)',
    isAccessibleForFree: true,
    inLanguage: 'en-IN',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    description: opts.description,
    featureList: opts.featureList,
    creator: { '@id': `${SITE_URL}/#founder` },
    author: { '@id': `${SITE_URL}/#founder` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}
