// City pages, wave 1 (SEO, AEO & GEO Desk, 10 Dec 2026). Data for app/ai-company/[city]/page.tsx.
// Demand: Google Ads India volumes via DataForSEO (Treg, 10 Dec 2026). Only "ai company in <city>" (and a few
// "ai development company" / "ai training" phrases) have measurable demand, so there is ONE page per city covering
// all services, not a city x service grid. No fake addresses: Bizgenix AI is in Ahmedabad; each city is areaServed.
// Proof: only case studies in app/case-studies/content.ts and events in PROOF-LIBRARY.md. Where a city has no local
// proof, the page says so. No rival names, no prices for custom work, approved figures only.

export type CityProof = { label: string; slug?: string; href?: string };
export type CityPage = {
  slug: string;
  name: string;            // display name
  alternateName?: string;  // e.g. Bangalore
  searchName: string;      // the spelling people search, used in title and H1
  state: string;
  title: string;           // <= 60 chars, no brand suffix (pageMeta adds nothing if it would overflow)
  description: string;     // 120-155 chars, ends on a sentence
  h1: string;
  lead: string;
  note: string;
  languages: string;       // voice-agent line for this city, from the confirmed list only
  industriesIntro: string;
  industries: { title: string; text: string }[];
  delivery: { title: string; text: string }[];
  proofIntro: string;
  proof: CityProof[];
  faqs: { q: string; a: string }[];
  related: { label: string; href: string }[];
  volumes: string;         // internal note, not rendered
  /** false = doorway risk: no local work we can show yet. Page stays reachable but is noindex, out of the sitemap and the hub. */
  indexed: boolean;
  /** Cited public facts about the city's industries, rendered under the industries grid with the source link. */
  facts?: { text: string; source: string; href: string }[];
};

const office = 'G-13, Silver Radiance-2, Science City Road, Sola, Ahmedabad 380060';

export const CITY_PAGES: CityPage[] = [
  {
    slug: 'bengaluru',
    name: 'Bengaluru',
    alternateName: 'Bangalore',
    searchName: 'Bangalore',
    state: 'Karnataka',
    title: 'AI Company in Bangalore for Custom AI and AI Agents',
    description: 'Bizgenix AI builds custom AI systems, AI agents and voice agents for Bangalore businesses, with consulting and team training. Delivered from Ahmedabad.',
    h1: 'AI company for Bangalore businesses: custom AI systems, AI agents and team training.',
    lead: 'Bizgenix AI is an applied-AI company that builds custom AI systems, AI agents and AI products for owner-led businesses in Bengaluru (Bangalore), with consulting and team training in support. We are based in Ahmedabad, work with Bengaluru teams remotely, and travel for discovery workshops, training and go-live when the project needs it. The team has built 110+ AI solutions for 60+ organisations across 20+ industries.',
    note: 'Who it fits: owner-led trading, manufacturing, export and services businesses that want AI working inside their daily operations. If you are building an AI product of your own, a product engineering firm is a better fit.',
    languages: 'English and Hindi today; the voice platform also lists Kannada, Tamil and Telugu, which we test on your own calls before go-live.',
    industriesIntro: 'Bengaluru is known for software, but most of its businesses make, trade and export. These are the jobs where AI usually pays first for them.',
    industries: [
      { title: 'Garment and apparel exporters', text: 'Order status, production updates and dispatch records captured from phone photos and shared on WhatsApp, so buyers stop calling for updates.' },
      { title: 'Engineering and precision manufacturers', text: 'Machine-level production capture, stock that updates itself and an ERP dashboard the owner reads every morning, instead of five spreadsheets.' },
      { title: 'IT services and software firms', text: 'Support email that logs, acknowledges and follows itself through to resolution, renewal reminders that do not slip, and sales calls scored against the script.' },
      { title: 'Real estate and interiors', text: 'Contractor bills checked against your rules before approval, and site tasks with named owners and WhatsApp reminders.' },
    ],
    delivery: [
      { title: 'A video discovery call', text: 'You show us one workflow on screen: where time, cash or follow-up is being lost. We tell you plainly whether AI is the right tool.' },
      { title: 'A prototype on your own data', text: 'Built remotely and shown to you in 7–10 working days once the workflow, inputs and definition of done are agreed.' },
      { title: 'On site when it matters', text: 'We come to Bengaluru for a discovery workshop, team training or go-live when the scope includes it. Travel is agreed in the proposal.' },
    ],
    proofIntro: 'We have no published Bengaluru client yet. These published projects match the work Bengaluru businesses ask us about most.',
    proof: [
      { label: 'Dispatch OCR and customer follow-up (textile manufacturer)', slug: 'dispatch-ocr-follow-up' },
      { label: 'ERP operations and analytics system (manufacturing and trading)', slug: 'just-roofing' },
      { label: 'AI-powered support email automation (IT services)', slug: 'arihant-support-automation' },
      { label: 'Subscription renewal platform (engineering software reseller)', slug: 'mahavir-traders' },
      { label: 'AI-powered RA bill verification (real estate)', slug: 'una-homes' },
      { label: 'All published case studies', href: '/case-studies' },
    ],
    faqs: [
      { q: 'Do you have an office in Bangalore?', a: `No. Our office is in Ahmedabad (${office}). We work with Bengaluru businesses remotely and travel for workshops, training and go-live when the project needs it.` },
      { q: 'How does a remote AI project work for a Bangalore company?', a: 'A video discovery call, a written scope with a definition of done, then a working prototype on your own data in 7–10 working days. You review it on a call, we revise it, and the full build follows. On-site days are planned into the proposal where they help.' },
      { q: 'Can your AI voice agent speak Kannada?', a: 'The voice platform lists Kannada among its languages, alongside English and Hindi. We test it on your own sample calls, with your customers’ names and place names, before we commit to a Kannada deployment.' },
      { q: 'Do you run corporate AI training for teams in Bangalore?', a: 'Yes, in-house for company teams, on your own work, in English or Hindi. Dr. CA Umang Ratani has trained 2,100+ people on AI in person in the last two years. Sessions can be on site or live online.' },
      { q: 'How much does an AI project cost?', a: 'Custom work is quoted after a written scope, because it depends on the workflow, integrations and support. Ready products such as the Voice AI agent and BizChat have published prices.' },
      { q: 'How is Bizgenix AI different from an AI product company?', a: 'A product company sells one platform. We start from your workflow, use a ready product where it fits, build where it does not, and stay until your team uses it every day.' },
    ],
    related: [
      { label: 'AI agent development', href: '/ai-agent-development' },
      { label: 'Custom AI solutions', href: '/custom-solutions' },
      { label: 'Voice AI agent', href: '/products/voice-ai' },
      { label: 'Corporate AI training', href: '/corporate-ai-training' },
      { label: 'AI consulting', href: '/ai-consulting' },
      { label: 'How to choose an AI consultant in India', href: '/guides/how-to-choose-an-ai-consultant-india' },
      { label: 'All cities we work in', href: '/ai-company' },
    ],
    volumes: 'ai company in bangalore 1,000; ai development company in bangalore 210; ai training in bangalore 720 (Google Ads India, Treg 10 Dec 2026)',
    indexed: false,
  },
  {
    slug: 'pune',
    name: 'Pune',
    searchName: 'Pune',
    state: 'Maharashtra',
    title: 'AI Company in Pune: Custom AI, AI Agents and Training',
    description: 'Bizgenix AI builds custom AI systems and AI agents for Pune manufacturers and SMEs, and trains their teams. 300+ leaders trained at JITO Pune in 2026.',
    h1: 'AI company for Pune manufacturers and SMEs: custom AI, AI agents and team training.',
    lead: 'Bizgenix AI is an applied-AI company that builds custom AI systems, AI agents and AI products for owner-led businesses in Pune, with consulting and team training in support. We are based in Ahmedabad and work with Pune businesses remotely and on site. In April 2026 Dr. CA Umang Ratani led an AI session for 300+ business leaders at the JITO Skillathon in Pune. The team has built 110+ AI solutions for 60+ organisations across 20+ industries.',
    note: 'Who it fits: auto-component and engineering manufacturers, traders and distributors, builders and services firms that want AI inside daily operations, not another dashboard nobody opens.',
    languages: 'English, Hindi and Hinglish today; the voice platform also lists Marathi, which we test on your own calls before go-live.',
    industriesIntro: 'Pune’s industrial belts in Chakan, Bhosari and Pimpri-Chinchwad run on production plans, dispatch and collections. That is where AI pays first.',
    industries: [
      { title: 'Auto components and engineering', text: 'Machine-level production capture from the shop floor on a phone, stock that totals itself and a daily owner view of output, rejections and dispatch.' },
      { title: 'Manufacturing and trading', text: 'One ERP dashboard for site reports, products, project controls and payment exposure, replacing the spreadsheets each department keeps.' },
      { title: 'Real estate and construction', text: 'Contractor RA bills read and checked against your rules, delayed-payment interest worked out per milestone, and cheque reminders on WhatsApp.' },
      { title: 'Education and training institutes', text: 'Enquiry follow-up by WhatsApp and voice agent within minutes, with admissions counsellors getting only the qualified leads.' },
    ],
    delivery: [
      { title: 'A first conversation', text: 'On a video call, or in person when we are in Pune. Bring one workflow and the tools it runs on.' },
      { title: 'A prototype on your own data', text: 'Shown in 7–10 working days once the workflow, inputs and definition of done are agreed.' },
      { title: 'Training and go-live on site', text: 'Team training and go-live days at your unit in Pune, planned into the proposal.' },
    ],
    proofIntro: 'Local proof first, then published projects that match Pune’s industries.',
    proof: [
      { label: 'JITO Skillathon, JITO Centre for Excellence, Pune (25–26 Apr 2026): AI session for 300+ business leaders', href: '/corporate-ai-training' },
      { label: 'Stock keeping sheet system (textile manufacturer)', slug: 'stock-keeping-system' },
      { label: 'ERP operations and analytics system (manufacturing and trading)', slug: 'just-roofing' },
      { label: 'AI-powered RA bill verification (real estate)', slug: 'una-homes' },
      { label: 'Delayed payment interest calculator (real estate)', slug: 'sj-sangath-interest-calculator' },
      { label: 'All published case studies', href: '/case-studies' },
    ],
    faqs: [
      { q: 'Do you have an office in Pune?', a: `No. Our office is in Ahmedabad (${office}). We work with Pune businesses remotely and come to Pune for training, workshops and go-live.` },
      { q: 'Have you trained teams in Pune?', a: 'Yes. Dr. CA Umang Ratani led an AI session for 300+ business leaders at the JITO Skillathon, JITO Centre for Excellence, Pune, on 25–26 April 2026. In-house company sessions can be run at your unit.' },
      { q: 'Where should a Pune manufacturer start with AI?', a: 'With one daily job that has a clear rule: production entry, dispatch confirmation or payment follow-up. Prove it on your own data, then connect the next job to it.' },
      { q: 'Can your voice agent call customers in Marathi?', a: 'The voice platform lists Marathi among its languages, alongside English, Hindi and Hinglish. We test it on your own sample calls before we commit to a Marathi deployment.' },
      { q: 'Does it work with Tally and our ERP?', a: 'Yes. We build on what you already use, including Tally, Excel, Google Sheets, email and WhatsApp, and connect to an ERP where it has an API or export.' },
      { q: 'How much does an AI project cost?', a: 'Custom work is quoted after a written scope. Ready products have published prices on our pricing page.' },
    ],
    related: [
      { label: 'AI for manufacturing', href: '/industries/manufacturing' },
      { label: 'AI automation', href: '/ai-automation' },
      { label: 'Corporate AI training', href: '/corporate-ai-training' },
      { label: 'Growth Intelligence for Tally', href: '/products/growth-intelligence' },
      { label: 'AI consulting', href: '/ai-consulting' },
      { label: 'All cities we work in', href: '/ai-company' },
    ],
    volumes: 'ai company in pune 590; ai training in pune 140',
    indexed: true,
    facts: [
      { text: 'The Ministry of MSME’s profile of Pune district lists an auto-ancillary cluster in Pimpri-Chinchwad and Bhosari, an engineering and auto cluster at Baramati and an electronics cluster on Satara Road, and names automobile spare parts, machine tools, diesel engines and electronics among the district’s major exports.', source: 'MSME-DI Mumbai, Brief Industrial Profile of Pune District', href: 'https://dcmsme.gov.in/dips/IPS%20Pune%20New.pdf' },
    ],
  },
  {
    slug: 'chennai',
    name: 'Chennai',
    searchName: 'Chennai',
    state: 'Tamil Nadu',
    title: 'AI Company in Chennai: Custom AI Development and Agents',
    description: 'Bizgenix AI builds custom AI systems, AI agents and voice agents for Chennai manufacturers, exporters and services firms, and trains their teams.',
    h1: 'AI company for Chennai businesses: custom AI development, AI agents and team training.',
    lead: 'Bizgenix AI is an applied-AI company that builds custom AI systems, AI agents and AI products for owner-led businesses in Chennai, with consulting and team training in support. We are based in Ahmedabad, work with Chennai teams remotely, and travel for workshops and go-live when the project needs it. The team has built 110+ AI solutions for 60+ organisations across 20+ industries.',
    note: 'Who it fits: auto-component and electronics suppliers, exporters, distributors, clinics and services firms that want AI doing daily work, with a person approving what matters.',
    languages: 'English and Hindi today; the voice platform also lists Tamil, Telugu and Malayalam, which we test on your own calls before go-live.',
    industriesIntro: 'Chennai and its industrial corridors supply automobiles, electronics and exports. These are the jobs where AI usually pays first.',
    industries: [
      { title: 'Auto-component and electronics suppliers', text: 'Production and dispatch captured at source, buyer schedules tracked, and an owner dashboard that shows what is late before the customer calls.' },
      { title: 'Exporters and distributors', text: 'Order and shipment updates on WhatsApp, documents read from photos and PDFs into structured records, and payment follow-up that does not depend on memory.' },
      { title: 'Clinics and diagnostics', text: 'Appointment confirmations and reminders by voice agent and WhatsApp, with every outcome logged.' },
      { title: 'IT and professional services', text: 'Support requests logged and followed to resolution automatically, and priority enquiries pulled out of the inbox into a daily report.' },
    ],
    delivery: [
      { title: 'A video discovery call', text: 'You show us one workflow. We say plainly whether AI is the right tool, and what it would take.' },
      { title: 'A prototype on your own data', text: 'Built remotely and shown in 7–10 working days once the scope is agreed.' },
      { title: 'On site when it matters', text: 'Training and go-live days in Chennai when the scope includes them. Travel is agreed in the proposal.' },
    ],
    proofIntro: 'We have no published Chennai client yet. These published projects match the work Chennai businesses ask us about most.',
    proof: [
      { label: 'Dispatch OCR and customer follow-up (textile manufacturer)', slug: 'dispatch-ocr-follow-up' },
      { label: 'ERP operations and analytics system (manufacturing and trading)', slug: 'just-roofing' },
      { label: 'AI-powered support email automation (IT services)', slug: 'arihant-support-automation' },
      { label: 'Daily and weekly email intelligence (architecture and construction)', slug: 'email-intelligence' },
      { label: 'AI sales call analysis system', slug: 'sales-call-analysis' },
      { label: 'All published case studies', href: '/case-studies' },
    ],
    faqs: [
      { q: 'Do you have an office in Chennai?', a: `No. Our office is in Ahmedabad (${office}). We work with Chennai businesses remotely and travel for workshops, training and go-live when the project needs it.` },
      { q: 'Can your AI voice agent speak Tamil?', a: 'The voice platform lists Tamil among its languages, with Telugu and Malayalam, alongside English and Hindi. We test it on your own sample calls, with your customers’ names, before we commit to a Tamil deployment.' },
      { q: 'Do you offer AI development for Chennai companies?', a: 'Yes. Custom AI systems, AI agents and automations, built around your process and your existing tools, with code and accounts kept in your name.' },
      { q: 'Do you run AI training for teams in Chennai?', a: 'Yes, for company teams, on site or live online, in English. Sessions use your own work. Dr. CA Umang Ratani has trained 2,100+ people on AI in person in the last two years.' },
      { q: 'How much does an AI project cost?', a: 'Custom work is quoted after a written scope. Ready products have published prices on our pricing page.' },
      { q: 'What do you need from us to start?', a: 'One workflow, the tools it runs on, the person who owns it and a few anonymised examples. We agree access before you share confidential records.' },
    ],
    related: [
      { label: 'AI agent development', href: '/ai-agent-development' },
      { label: 'Custom AI solutions', href: '/custom-solutions' },
      { label: 'AI voice agent in Indian languages', href: '/guides/ai-voice-agent-indian-languages' },
      { label: 'Corporate AI training', href: '/corporate-ai-training' },
      { label: 'AI automation', href: '/ai-automation' },
      { label: 'All cities we work in', href: '/ai-company' },
    ],
    volumes: 'ai company in chennai 480; ai development company in chennai 170; ai training in chennai 320',
    indexed: false,
  },
  {
    slug: 'delhi-ncr',
    name: 'Delhi NCR',
    searchName: 'Delhi NCR',
    state: 'Delhi, Haryana and Uttar Pradesh',
    title: 'AI Company in Delhi NCR: Gurugram, Noida and Delhi',
    description: 'Bizgenix AI builds custom AI systems, AI agents and WhatsApp automation for traders, exporters and builders in Delhi, Gurugram and Noida, and trains teams.',
    h1: 'AI company for Delhi, Gurugram and Noida businesses: custom AI, AI agents and training.',
    lead: 'Bizgenix AI is an applied-AI company that builds custom AI systems, AI agents and AI products for owner-led businesses across Delhi NCR, with consulting and team training in support. We are based in Ahmedabad and work with NCR businesses remotely and on site. In September 2026 Dr. CA Umang Ratani spoke at the AI Summit in Gurugram, hosted by Gurgaon Vyapar Mandal with RAI and CMAI. The team has built 110+ AI solutions for 60+ organisations across 20+ industries.',
    note: 'Who it fits: traders and distributors, garment exporters, builders, retailers and multi-location businesses that run on WhatsApp, Excel and follow-up calls.',
    languages: 'Hindi, Hinglish and English, so calls and WhatsApp replies sound the way your customers speak.',
    industriesIntro: 'At the Gurugram summit the room was saree merchants, jewellers, kirana owners and hoteliers. Their first AI jobs were the same: collections, follow-up and visibility.',
    industries: [
      { title: 'Traders and distributors', text: 'Payment and cheque reminders on WhatsApp before due dates, order confirmations that send themselves, and a daily list of who owes what.' },
      { title: 'Garment exporters', text: 'Order, production and dispatch status captured from the floor and shared with buyers, with photos turned into records.' },
      { title: 'Builders and developers', text: 'Contractor bills checked against your rules before approval, milestone interest worked out, and site tasks tracked with named owners.' },
      { title: 'Multi-location retail and food', text: 'A control tower for store openings, department hand-offs and franchise collections, so the owner sees every branch on one screen.' },
    ],
    delivery: [
      { title: 'A first conversation', text: 'On a video call, or in person when we are in NCR. Bring one workflow and the tools it runs on.' },
      { title: 'A prototype on your own data', text: 'Shown in 7–10 working days once the workflow, inputs and definition of done are agreed.' },
      { title: 'Training and go-live on site', text: 'Team sessions in Hindi or English at your office in Delhi, Gurugram or Noida, planned into the proposal.' },
    ],
    proofIntro: 'Local proof first, then published projects that match NCR businesses.',
    proof: [
      { label: 'AI Summit, Gurugram (7 Sep 2026), hosted by Gurgaon Vyapar Mandal with RAI and CMAI; reported by Dainik Jagran', href: '/about/umang-ratani#press' },
      { label: 'Automated cheque reminder system', slug: 'cheque-reminder-system' },
      { label: 'Franchise operations control system (multi-location F&B)', slug: 'waffle-castle' },
      { label: 'AI-powered RA bill verification (real estate)', slug: 'una-homes' },
      { label: 'Dispatch OCR and customer follow-up (textile manufacturer)', slug: 'dispatch-ocr-follow-up' },
      { label: 'All published case studies', href: '/case-studies' },
    ],
    faqs: [
      { q: 'Do you have an office in Delhi, Gurugram or Noida?', a: `No. Our office is in Ahmedabad (${office}). We work with NCR businesses remotely and come to NCR for training, workshops and go-live.` },
      { q: 'Have you worked with businesses in NCR?', a: 'Dr. CA Umang Ratani spoke on practical AI for traders and owners at the AI Summit in Gurugram on 7 September 2026, hosted by Gurgaon Vyapar Mandal with RAI and CMAI. Dainik Jagran reported it on 9 September 2026.' },
      { q: 'Can the AI talk to our customers in Hindi?', a: 'Yes. The Voice AI agent speaks Hindi, Hinglish and English, and WhatsApp replies can be written in the same languages. Anything sensitive goes to a person first.' },
      { q: 'Is training available in Hindi?', a: 'Yes. In-house sessions are run in Hindi, English or a mix, on your own team’s work.' },
      { q: 'Which AI job should a trader start with?', a: 'Collections. Payment and cheque reminders that go out before the due date, with a daily list of who has promised what, usually show results first.' },
      { q: 'How much does an AI project cost?', a: 'Custom work is quoted after a written scope. Ready products have published prices on our pricing page.' },
    ],
    related: [
      { label: 'AI automation', href: '/ai-automation' },
      { label: 'BizChat: WhatsApp automation', href: '/products/bizchat' },
      { label: 'Voice AI agent', href: '/products/voice-ai' },
      { label: 'Corporate AI training', href: '/corporate-ai-training' },
      { label: 'Free WhatsApp link generator', href: '/tools/whatsapp-link-generator' },
      { label: 'All cities we work in', href: '/ai-company' },
    ],
    volumes: 'ai company in delhi 140 + noida 110 + gurgaon 90 = 340; ai training in delhi 70, noida 70, gurgaon 20',
    indexed: true,
    facts: [
      { text: 'Haryana’s MSME directorate lists apparel manufacturing, auto components, light engineering and decorative lighting clusters in Gurugram.', source: 'Directorate of MSME, Haryana: Clusters', href: 'https://msme.haryana.gov.in/clusters/' },
    ],
  },
  {
    slug: 'mumbai',
    name: 'Mumbai',
    searchName: 'Mumbai',
    state: 'Maharashtra',
    title: 'AI Company in Mumbai: Custom AI, AI Agents and Training',
    description: 'Bizgenix AI builds custom AI systems and AI agents for Mumbai traders, apparel and retail businesses, and trains their teams. 700+ at CMAI Mumbai in 2026.',
    h1: 'AI company for Mumbai businesses: custom AI systems, AI agents and team training.',
    lead: 'Bizgenix AI is an applied-AI company that builds custom AI systems, AI agents and AI products for owner-led businesses in Mumbai, with consulting and team training in support. We are based in Ahmedabad and are in Mumbai often: Dr. CA Umang Ratani led an AI masterclass for 700+ apparel professionals with CMAI in Dadar in June 2026 and a Scale With AI workshop for 350+ business owners in Goregaon in May 2026. The team has built 110+ AI solutions for 60+ organisations across 20+ industries.',
    note: 'Who it fits: apparel and textile traders, retailers, chemicals and trading houses, builders and professional firms that run on WhatsApp, Excel and Tally.',
    languages: 'English, Hindi, Hinglish and Gujarati today; the voice platform also lists Marathi, which we test on your own calls before go-live.',
    industriesIntro: 'Mumbai’s owner-led businesses trade, distribute and sell. These are the jobs where AI usually pays first for them.',
    industries: [
      { title: 'Apparel and textile trade', text: 'Catalog imagery generated from product photos, order and dispatch updates on WhatsApp, and one system for production, CRM and payments.' },
      { title: 'Retail', text: 'Store tasks, hand-offs and collections on one screen, and customer follow-up that does not depend on who is on shift.' },
      { title: 'Chemicals and trading houses', text: 'A knowledge copilot that answers technical and product questions from your own documents, with the source shown for every answer.' },
      { title: 'Real estate and professional firms', text: 'Contractor bills checked before approval, milestone interest certificates, and priority enquiries pulled out of the inbox into a daily report.' },
    ],
    delivery: [
      { title: 'A first conversation', text: 'In person when we are in Mumbai, or on a video call. Bring one workflow and the tools it runs on.' },
      { title: 'A prototype on your own data', text: 'Shown in 7–10 working days once the workflow, inputs and definition of done are agreed.' },
      { title: 'Training and go-live on site', text: 'Team sessions at your office in Mumbai or Navi Mumbai, in English, Hindi or Gujarati, planned into the proposal.' },
    ],
    proofIntro: 'Rooms we have taught in Mumbai, then published projects that match Mumbai businesses.',
    proof: [
      { label: 'CMAI masterclass, Yogi Sabhagruh, Dadar (3 Jun 2026): 700+ apparel professionals; covered in the trade press', href: '/about/umang-ratani#press' },
      { label: 'Scale With AI Mumbai, Radisson Mumbai Goregaon (2 May 2026): 350+ business owners', href: '/scale-with-ai/mumbai-may-2026' },
      { label: 'RAI ReTechCon, JW Marriott Mumbai Sahar (23 Sep 2026): masterclass on AI for MSMEs, with CMAI', href: '/corporate-ai-training' },
      { label: 'AI product imagery at catalog scale (textile and e-commerce)', slug: 'manoj-hirpara-ai-imagery' },
      { label: 'A knowledge copilot with source-backed answers (dyes and chemicals)', slug: 'spectrum-dyes' },
      { label: 'All published case studies', href: '/case-studies' },
    ],
    faqs: [
      { q: 'Do you have an office in Mumbai?', a: `No. Our office is in Ahmedabad (${office}). We are in Mumbai often for workshops and client work, and we work with Mumbai businesses remotely between visits.` },
      { q: 'What have you done in Mumbai?', a: 'An AI masterclass for 700+ apparel professionals with CMAI in Dadar (3 June 2026), a Scale With AI workshop for 350+ business owners in Goregaon (2 May 2026), a masterclass on AI for MSMEs at RAI ReTechCon (23 September 2026), and management AI training for Lilac Insights in Navi Mumbai.' },
      { q: 'Can training be in Gujarati or Hindi?', a: 'Yes. Sessions run in English, Hindi or Gujarati, or a mix, depending on the room.' },
      { q: 'Can your voice agent call customers in Marathi?', a: 'The voice platform lists Marathi among its languages, alongside English, Hindi, Hinglish and Gujarati. We test it on your own sample calls before we commit to a Marathi deployment.' },
      { q: 'Where should an apparel or textile business start with AI?', a: 'With the job that costs the most follow-up calls: order and dispatch status for buyers, or payment reminders. Then catalog imagery, if you sell online.' },
      { q: 'How much does an AI project cost?', a: 'Custom work is quoted after a written scope. Ready products have published prices on our pricing page.' },
    ],
    related: [
      { label: 'AI for textile businesses', href: '/industries/textile' },
      { label: 'Corporate AI training', href: '/corporate-ai-training' },
      { label: 'Scale With AI workshops', href: '/scale-with-ai' },
      { label: 'Custom AI solutions', href: '/custom-solutions' },
      { label: 'AI consulting', href: '/ai-consulting' },
      { label: 'All cities we work in', href: '/ai-company' },
    ],
    volumes: 'ai company in mumbai 320; ai training in mumbai 50',
    indexed: true,
    facts: [
      { text: 'Mumbai Suburban district has 220,267 registered MSMEs, 91% of them micro, making food products, textiles, metals, plastics, chemicals and leather goods alongside services.', source: 'Government of Maharashtra (MAITRI), District Export Action Plan: Mumbai Suburban', href: 'https://maitri.maharashtra.gov.in/wp-content/themes/maitri/PDF/Mumbai%20Sub%20DEAP.pdf' },
      { text: 'Mumbai Suburban accounted for 63.8% of Maharashtra’s gems and jewellery exports in FY 2023-24.', source: 'Government of Maharashtra (MAITRI), District Export Action Plan: Mumbai Suburban', href: 'https://maitri.maharashtra.gov.in/wp-content/themes/maitri/PDF/Mumbai%20Sub%20DEAP.pdf' },
    ],
  },
  {
    slug: 'surat',
    name: 'Surat',
    searchName: 'Surat',
    state: 'Gujarat',
    title: 'AI Company in Surat for Textile, Diamond and Jewellery',
    description: 'Bizgenix AI builds custom AI systems for Surat textile, diamond and jewellery businesses and trains their teams. One Surat mill replaced 80+ spreadsheets.',
    h1: 'AI company for Surat textile, diamond and jewellery businesses.',
    lead: 'Bizgenix AI is an applied-AI company in Ahmedabad that builds custom AI systems, AI agents and AI products for Surat businesses, with consulting and team training in support. We built one operating system for Bhaskar Silk Mills in Surat that replaced 80+ spreadsheets for 140 users, trained 150 people across every department of Kalamandir Jewellers in one day, and ran Scale With AI Surat for 210+ business owners in February 2026.',
    note: 'Who it fits: weavers, processors and textile traders, diamond and jewellery houses, builders and chemical units in South Gujarat that run on WhatsApp, Excel and Tally.',
    languages: 'Gujarati, Hindi, Hinglish and English, so calls and WhatsApp replies sound the way your customers speak.',
    industriesIntro: 'Surat runs on textiles, diamonds and jewellery. These are the jobs where AI pays first for them.',
    industries: [
      { title: 'Textile weaving, processing and trading', text: 'Machine-level production capture, stock that totals itself, dispatch photos turned into records with WhatsApp confirmations to buyers, and one system for production, CRM and payments.' },
      { title: 'Diamond and jewellery', text: 'Whole-team AI training on each department’s own work, from sales and design to accounts, then the first automations the team asks for.' },
      { title: 'Real estate and construction', text: 'Contractor bills checked against your rules before approval, and delayed-payment interest worked out per milestone.' },
      { title: 'Dyes and chemicals', text: 'A knowledge copilot that answers technical questions from your own documents, with the source shown for every answer.' },
    ],
    delivery: [
      { title: 'Meet in Surat or Ahmedabad', text: 'We visit Surat for discovery and training, or you can meet us at our Ahmedabad office.' },
      { title: 'A prototype on your own data', text: 'Shown in 7–10 working days once the workflow, inputs and definition of done are agreed.' },
      { title: 'Training and go-live at your unit', text: 'Sessions in Gujarati, Hindi or English at your unit, planned into the proposal.' },
    ],
    proofIntro: 'Work done for Surat businesses, then published projects that match Surat’s industries.',
    proof: [
      { label: 'Bhaskar Silk Mills, Surat: one operating system replacing 80+ spreadsheets', slug: 'bhaskar-silk-mills' },
      { label: 'Kalamandir Jewellers, Surat: a full-day AI training for 150 people', href: '/corporate-ai-training' },
      { label: 'Scale With AI Surat (28 Feb 2026): 210+ business owners', href: '/scale-with-ai/surat-february-2026' },
      { label: 'Dispatch OCR and customer follow-up (textile manufacturer)', slug: 'dispatch-ocr-follow-up' },
      { label: 'Stock keeping sheet system (textile manufacturer)', slug: 'stock-keeping-system' },
      { label: 'All published case studies', href: '/case-studies' },
    ],
    faqs: [
      { q: 'Do you have an office in Surat?', a: `No. Our office is in Ahmedabad (${office}). We come to Surat for discovery, training and go-live, and work remotely between visits.` },
      { q: 'What have you built for Surat businesses?', a: 'For Bhaskar Silk Mills we built one operating system for production, CRM, payments and follow-ups that replaced 80+ spreadsheets for 140 users. We also trained 150 people at Kalamandir Jewellers in one full day and ran Scale With AI Surat for 210+ business owners.' },
      { q: 'Can the AI speak Gujarati with our customers?', a: 'Yes. The Voice AI agent speaks Gujarati, Hindi, Hinglish and English, and WhatsApp replies can be written in Gujarati. Test it with your own customers’ names before go-live.' },
      { q: 'Where should a textile business in Surat start?', a: 'With production entry and dispatch: machine-level output captured on a phone, stock that updates itself, and dispatch confirmations to buyers on WhatsApp.' },
      { q: 'Is training available in Gujarati?', a: 'Yes. Sessions run in Gujarati, Hindi or English, or a mix, on your own team’s work.' },
      { q: 'How much does an AI project cost?', a: 'Custom work is quoted after a written scope. Ready products have published prices on our pricing page.' },
    ],
    related: [
      { label: 'AI for textile businesses', href: '/industries/textile' },
      { label: 'AI solutions company in Gujarat', href: '/ai-solutions-company-gujarat' },
      { label: 'Corporate AI training in Gujarat', href: '/corporate-ai-training-gujarat' },
      { label: 'AI company in Ahmedabad', href: '/ai-consultant-ahmedabad' },
      { label: 'Growth Intelligence for Tally', href: '/products/growth-intelligence' },
      { label: 'All cities we work in', href: '/ai-company' },
    ],
    volumes: 'ai company in surat 90 (ai course in surat 590 is student intent, not targeted); strongest local proof',
    indexed: true,
    facts: [
      { text: 'The Surat Economic Region has about 30,000 weaving units and more than 500 textile mills, and about 95% of its textile units are MSMEs.', source: 'NITI Aayog, Economic Master Plan for the Surat Economic Region (2024)', href: 'https://www.niti.gov.in/sites/default/files/2024-12/Economic_Master_Plan_to_Develop_Surat_Economic_Region_as_a_Growth_Hub_by_2047_Dece.pdf' },
      { text: 'The region hosts about 6,000 diamond cutting and polishing units, about 70% of them MSMEs, and processes around 90% of the world’s natural diamonds.', source: 'NITI Aayog, Economic Master Plan for the Surat Economic Region (2024)', href: 'https://www.niti.gov.in/sites/default/files/2024-12/Economic_Master_Plan_to_Develop_Surat_Economic_Region_as_a_Growth_Hub_by_2047_Dece.pdf' },
    ],
  },
  {
    slug: 'hyderabad',
    name: 'Hyderabad',
    searchName: 'Hyderabad',
    state: 'Telangana',
    title: 'AI Company in Hyderabad: AI Training and Custom AI',
    description: 'Bizgenix AI trains Hyderabad company teams on practical AI and builds custom AI systems and AI agents for pharma, manufacturing and services businesses.',
    h1: 'AI company for Hyderabad businesses: AI training for teams, custom AI and AI agents.',
    lead: 'Bizgenix AI is an applied-AI company that trains company teams on practical AI and builds custom AI systems, AI agents and AI products for owner-led businesses in Hyderabad. We are based in Ahmedabad, run training on site or live online, and deliver projects remotely with on-site days when they help. Dr. CA Umang Ratani has trained 2,100+ people on AI in person in the last two years, and the team has built 110+ AI solutions for 60+ organisations.',
    note: 'Who it fits: pharma and chemical manufacturers, engineering firms, builders, clinics and services companies that want their own teams using AI on their own work.',
    languages: 'English and Hindi today; the voice platform also lists Telugu, which we test on your own calls before go-live.',
    industriesIntro: 'Hyderabad’s businesses are document-heavy and process-heavy. These are the jobs where AI usually pays first for them.',
    industries: [
      { title: 'Pharma and chemicals', text: 'A knowledge copilot that answers technical and product questions from your own documents with the source shown, and document checks against your rules.' },
      { title: 'Team AI training', text: 'In-house sessions where each department works on its own tasks with the AI tools you approve, and leaves with prompts and a 30-day plan.' },
      { title: 'Real estate and construction', text: 'Contractor bills read and checked before approval, and site tasks tracked with named owners and WhatsApp reminders.' },
      { title: 'Clinics and services', text: 'Appointment confirmations by voice agent and WhatsApp, and support requests logged and followed through to resolution.' },
    ],
    delivery: [
      { title: 'Training first, if that is the need', text: 'A team session on site in Hyderabad or live online, built on your own work and the tools you approve.' },
      { title: 'A prototype on your own data', text: 'Shown in 7–10 working days once the workflow, inputs and definition of done are agreed.' },
      { title: 'On site when it matters', text: 'Go-live and follow-up training days in Hyderabad, planned into the proposal.' },
    ],
    proofIntro: 'We have no published Hyderabad client yet. These are published projects and training that match what Hyderabad businesses ask for.',
    proof: [
      { label: 'Corporate AI training: company-wide sessions and the rooms we have taught', href: '/corporate-ai-training' },
      { label: 'A knowledge copilot with source-backed answers (dyes and chemicals)', slug: 'spectrum-dyes' },
      { label: 'AI-powered RA bill verification (real estate)', slug: 'una-homes' },
      { label: 'AI-powered support email automation (IT services)', slug: 'arihant-support-automation' },
      { label: 'All published case studies', href: '/case-studies' },
    ],
    faqs: [
      { q: 'Do you have an office in Hyderabad?', a: `No. Our office is in Ahmedabad (${office}). We train and deliver for Hyderabad businesses on site and remotely.` },
      { q: 'Do you run corporate AI training in Hyderabad?', a: 'Yes, for company teams, on site or live online, in English or Hindi. Each session uses your own team’s work and the AI tools your company approves.' },
      { q: 'Is this training for individuals who want an AI course?', a: 'No. We train company teams and business owners on their own work. Individuals looking for a career course should look for a certificate programme instead.' },
      { q: 'Can your AI voice agent speak Telugu?', a: 'The voice platform lists Telugu among its languages, alongside English and Hindi. We test it on your own sample calls before we commit to a Telugu deployment.' },
      { q: 'Can AI work with regulated documents in pharma?', a: 'AI can read, search and check documents against your rules, with a person approving the result. What it may touch, where data is stored and who signs off are agreed before anything is built.' },
      { q: 'How much does an AI project cost?', a: 'Custom work is quoted after a written scope. Training for a company team has a published day rate on our pricing page.' },
    ],
    related: [
      { label: 'Corporate AI training', href: '/corporate-ai-training' },
      { label: 'How to plan a corporate AI training programme', href: '/guides/corporate-ai-training-plan' },
      { label: 'Custom AI solutions', href: '/custom-solutions' },
      { label: 'AI agent development', href: '/ai-agent-development' },
      { label: 'Safe AI for teams and the DPDP Act', href: '/guides/safe-ai-for-teams-dpdp' },
      { label: 'All cities we work in', href: '/ai-company' },
    ],
    volumes: 'ai training in hyderabad 720; ai company in hyderabad 70',
    indexed: false,
  },
];

/** City pages that are indexed, listed in the sitemap and linked from the hub. */
export const INDEXED_CITY_PAGES = CITY_PAGES.filter(city => city.indexed);

export const cityBySlug = (slug: string) => CITY_PAGES.find(city => city.slug === slug);
