// Press coverage of sessions led by our founder and CEO, Dr. CA Umang Ratani.
// Source of record: SEO workspace FACTS.md §2a (all four CMAI links checked live on 2 Dec 2026) and the
// Dainik Jagran print clipping in the photo library (10-Press-and-Social-Posts). The reports name
// him, not the company, so on our pages we say "our founder and CEO" (Umang, 2 Dec 2026), and the
// schema hangs them on the Person node, never on the Organization.

export const CMAI_PRESS = [
  { publisher: 'Indian Textile Journal', date: '5 June 2026', iso: '2026-06-05', headline: 'CMAI hosts AI Masterclass to guide clothing businesses into the digital era', url: 'https://indiantextilejournal.com/cmai-hosts-ai-masterclass-to-guide-clothing-businesses-into-the-digital-era/' },
  { publisher: 'InFashion Business', date: '5 June 2026', iso: '2026-06-05', headline: 'CMAI hosts AI Masterclass for 600+ industry professionals, accelerating digital transformation in apparel sector', url: 'https://infashionbusiness.com/home/news_details/7967' },
  { publisher: 'Screen Print India', date: '6 June 2026', iso: '2026-06-06', headline: 'CMAI Organises AI Masterclass for Apparel Industry, Launches CMAI Connect Mobile', url: 'https://www.screenprintindia.com/cmai-organises-ai-masterclass-for-apparel-industry-launches-cmai-connect-mobile/' },
  { publisher: 'Indian Apparel', date: '5 June 2026', iso: '2026-06-05', headline: 'CMAI Hosts Exclusive AI Masterclass To Help Apparel Businesses Transition From Traditional To AI-Powered Enterprises', url: 'https://www.indian-apparel.com/apparel-and-textile-news/national-news/cmai-ai-masterclass-apparel-businesses/' },
];

export const JAGRAN_HEADLINE = 'एआइ से बदलेगा कारोबार का तरीका, जो आज सीखेगा वही कल बाजार पर राज करेगा';

export const PRESS_EVENTS = [
  { title: 'CMAI AI masterclass, Mumbai', text: 'In June 2026 the trade press covered the Clothing Manufacturers Association of India’s AI masterclass, “Traditional Business Se AI-Powered Business Tak” (3 June 2026, Yogi Sabhagruh, Dadar, Mumbai), which 600+ apparel professionals attended. Our founder and CEO, Dr. CA Umang Ratani, led the session.' },
  { title: 'AI Summit, Gurugram', text: 'Dainik Jagran reported on the AI Summit held on 7 September 2026 at The Taj Grand Banquet, Sohna Road, Gurugram, organised by Gurgaon Vyapar Mandal with Dainik Jagran, where he showed traders and business owners practical uses of AI. Print report, Gurugram city page, 9 September 2026.' },
];

export const PRESS_QUOTE = {
  text: 'Through his deep expertise, practical insights, and engaging presentation style, Dr. CA Ratani has today inspired entrepreneurs and helped us to better understand the transformative power of AI.',
  by: 'Nirav Sanghvi, Chairman, Membership & Growth committee, CMAI, as quoted in the reports above',
};

/** schema.org subjectOf for the founder's Person node. */
export const PRESS_SUBJECT_OF = [
  ...CMAI_PRESS.map(a => ({ '@type': 'NewsArticle', headline: a.headline, url: a.url, datePublished: a.iso, publisher: { '@type': 'Organization', name: a.publisher } })),
  { '@type': 'NewsArticle', headline: JAGRAN_HEADLINE, inLanguage: 'hi', datePublished: '2026-09-09', publisher: { '@type': 'Organization', name: 'Dainik Jagran' }, description: 'Print report on the Gurugram city page about the AI Summit of 7 September 2026, organised by Gurgaon Vyapar Mandal with Dainik Jagran.' },
];
