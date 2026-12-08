import Attribution from './Attribution';
import Clarity from './Clarity';
import Analytics from './Analytics';
import type { Metadata } from 'next';
import './globals.css';
import { organizationJsonLd } from './seo';
export const metadata: Metadata = {
  metadataBase: new URL('https://bizgenix.ai'),
  title: { default: 'Bizgenix AI | AI Products & Custom AI Systems for Businesses', template: '%s' },
  description: 'Bizgenix AI is an applied-AI company in Ahmedabad: five AI products and custom AI systems for owner-led Indian businesses, plus training and events.',
  applicationName: 'Bizgenix AI',
  icons: {
    // 192px PNG (22 KB). The old /favicon.svg was 700 KB because it embeds a full-size bitmap; every page paid for it.
    icon: [{ url: '/favicon-192.png', type: 'image/png', sizes: '192x192' }],
    shortcut: ['/favicon-192.png'],
    apple: [{ url: '/favicon-192.png', type: 'image/png', sizes: '192x192' }],
  },
  openGraph: {
    type: 'website',
    siteName: 'Bizgenix AI',
    locale: 'en_IN',
    url: '/',
    title: 'Bizgenix AI | AI Products & Custom AI Systems for Businesses',
    description: 'Bizgenix AI is an applied-AI company in Ahmedabad: five AI products and custom AI systems for owner-led Indian businesses, plus training and events.',
    images: [{
      url: '/custom-solutions-hero.webp',
      width: 1450,
      height: 1088,
      alt: 'Bizgenix AI business transformation platform',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bizgenix AI | AI Products & Custom AI Systems for Businesses',
    description: 'Bizgenix AI is an applied-AI company in Ahmedabad: five AI products and custom AI systems for owner-led Indian businesses, plus training and events.',
    images: ['/custom-solutions-hero.webp'],
  },
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en-IN"><body><Attribution /><Clarity /><Analytics />{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} /></body></html>}
