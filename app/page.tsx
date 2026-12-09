import type { Metadata } from 'next';
import { pageMeta } from './seo';
import Image from 'next/image';
import Navigation from './custom-solutions/Navigation';
import HeroIntro from './HeroIntro';
import HeroAnimation from './HeroAnimation';
import SplashIntro from './SplashIntro';
import ScrollAnimations from './ScrollAnimations';
import GrowthDashboard from './GrowthDashboard';
import featured from './FeaturedProduct.module.css';

import BusinessProblems from './BusinessProblems';
import ServicesSection from './ServicesSection';
import CaseStudiesPreview from './CaseStudiesPreview';
import SolutionsSection from './SolutionsSection';
import IndustriesSection from './IndustriesSection';
import WhyBizgenix from './WhyBizgenix';
import FounderSection from './FounderSection';
import OurProcess from './OurProcess';
import ContactSection from './ContactSection';
import WhatIsBizgenixAI from './WhatisBizenixAI';

const title = 'Bizgenix AI | AI Products & Custom AI Systems for Businesses';
const description = 'Bizgenix AI is an applied-AI company in Ahmedabad: five AI products and custom AI systems for owner-led Indian businesses, plus training and events.';
export const metadata: Metadata = pageMeta({ title, description, path: '/' });
const institutions=[
  ['CMAI','The Clothing Manufacturers Association of India','cmai','/institution-cmai.webp'],
  ['JITO Ladies','JITO Ladies','jito','/institution-jito-ladies.webp'],
  ['TEDx','TEDx','tedx'],
  ['BNI','Business Network International','bni','/institution-bni.webp'],
  ['Skillathon','Skillathon Pune','skillthon','/institution-skillthon.webp'],
  ['Kalamandir','Kalamandir Jewellers Limited','kalamandir','/institutions/kalamandir.webp'],
  ['Lilac Insights','Lilac Insights Private Limited','lilac','/institutions/lilac-insights.webp'],
  ['Ruby Print N Pack','Ruby Print N Pack','ruby','/institutions/ruby-print-n-pack.webp'],
  ['SJ Sangath','SJ Sangath','sangath','/institutions/sj-sangath.webp'],
];
export default function Home(){return <SplashIntro><main><ScrollAnimations/>
<Navigation activePath="/" heroBlend />
<section className="hero section" id="top"><div className="heroCopy"><HeroIntro/></div><HeroAnimation/></section>
<WhatIsBizgenixAI />
<section className="trust section" id="about"><div className="institutions"><div className="institutionCopy"><i>◈</i> Trusted stages and institutions</div><div className="institutionLogos" aria-label="Trusted stages and institutions"><div className="institutionTrack">{[0,1].map(sequence=><div className="institutionSequence" key={sequence} aria-hidden={sequence===1}>{institutions.map(([shortName,fullName,style,logo])=><span className={'institutionLogo '+style} key={shortName} title={fullName} aria-label={sequence===0?fullName:undefined}>{logo?<Image src={logo} alt={sequence===0?fullName:''} width={132} height={74} sizes="132px"/>:shortName}</span>)}</div>)}</div></div></div></section>
<ServicesSection/>
<section className="section" id="free-tools" aria-labelledby="free-tools-title" style={{ paddingTop: 28, paddingBottom: 12 }}>
  <p className="eyebrow">Free tools</p>
  <h2 id="free-tools-title">Free tools for GST, TDS and the monthly numbers.</h2>
  <p style={{ maxWidth: 720, fontSize: 18, lineHeight: 1.5 }}>Free, no sign-up. Each tool runs in the browser.</p>
  <p style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 20px', marginTop: 8 }}>
    <a href="/tools">All free tools</a>
    <a href="/tools/gst-calculator">Free GST calculator India</a>
    <a href="/tools/tds-calculator">TDS calculator FY 2026-27</a>
    <a href="/tools/compliance-calendar">Compliance calendar FY 2026-27</a>
    <a href="/tools/ratio-analysis-calculator">Ratio analysis calculator</a>
    <a href="/tools/working-capital-calculator">Working capital calculator</a>
  </p>
</section>
<IndustriesSection/>
<section className="section" id="where-we-work" aria-labelledby="where-we-work-title" style={{ paddingTop: 28, paddingBottom: 12 }}>
  <p className="eyebrow">Where we work</p>
  <h2 id="where-we-work-title">Where we work, and what to read.</h2>
  <p style={{ maxWidth: 720, fontSize: 18, lineHeight: 1.5 }}>AI consulting, automation and training for Indian businesses, from Ahmedabad. Start with the page for your need.</p>
  <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 20px', marginTop: 8, listStyle: 'none', padding: 0 }}>
    <li><a href="/ai-consulting" style={{ display: 'inline-block', paddingBlock: 10, minHeight: 44 }}>AI consulting for Indian SMEs</a></li>
    <li><a href="/ai-consultant-ahmedabad" style={{ display: 'inline-block', paddingBlock: 10, minHeight: 44 }}>AI consultant in Ahmedabad</a></li>
    <li><a href="/ai-automation" style={{ display: 'inline-block', paddingBlock: 10, minHeight: 44 }}>AI automation agency in India</a></li>
    <li><a href="/ai-automation-ahmedabad" style={{ display: 'inline-block', paddingBlock: 10, minHeight: 44 }}>AI automation in Ahmedabad</a></li>
    <li><a href="/ai-agent-development" style={{ display: 'inline-block', paddingBlock: 10, minHeight: 44 }}>AI agent development</a></li>
    <li><a href="/ai-solutions-company-india" style={{ display: 'inline-block', paddingBlock: 10, minHeight: 44 }}>AI solutions company in India</a></li>
    <li><a href="/corporate-ai-training" style={{ display: 'inline-block', paddingBlock: 10, minHeight: 44 }}>Corporate AI training</a></li>
    <li><a href="/ai-trainer-india" style={{ display: 'inline-block', paddingBlock: 10, minHeight: 44 }}>AI trainer in India</a></li>
    <li><a href="/about/umang-ratani" style={{ display: 'inline-block', paddingBlock: 10, minHeight: 44 }}>Dr. CA Umang Ratani, founder and CEO</a></li>
  </ul>
  <p className="eyebrow" style={{ marginTop: 24 }}>Read first</p>
  <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 20px', marginTop: 8, listStyle: 'none', padding: 0 }}>
    <li><a href="/guides/monthly-mis-report-format" style={{ display: 'inline-block', paddingBlock: 10, minHeight: 44 }}>Monthly MIS report format, with a free Excel file</a></li>
    <li><a href="/guides/chief-value-officer" style={{ display: 'inline-block', paddingBlock: 10, minHeight: 44 }}>What a Chief Value Officer does</a></li>
    <li><a href="/resources/complete-claude-ai-guide" style={{ display: 'inline-block', paddingBlock: 10, minHeight: 44 }}>Free guide: ChatGPT, Claude and Gemini for owners</a></li>
    <li><a href="/tally" style={{ display: 'inline-block', paddingBlock: 10, minHeight: 44 }}>Tally, finance and AI guides</a></li>
    <li><a href="/guides" style={{ display: 'inline-block', paddingBlock: 10, minHeight: 44 }}>All business guides</a></li>
  </ul>
</section>
<BusinessProblems/>
<CaseStudiesPreview/>
<SolutionsSection/>
<section className={`${featured.section} section`} id="growth-intelligence" aria-labelledby="growth-intelligence-title">
  <div className={featured.inner}>
    <div className={featured.copy}>
      <p className={featured.eyebrow}>Growth Intelligence by Bizgenix AI</p>
      <h2 id="growth-intelligence-title">Know Faster. Decide Smarter. Grow Stronger.</h2>
      <p className={featured.intro}>Tally already knows where your money is stuck. Growth Intelligence shows cash, receivables, payables and stock, with the next action for each.</p>
      <div className={featured.capabilities} aria-label="Growth Intelligence capabilities">
        <div>See clearly</div>
        <div>Ask GI</div>
        <div>Decide with Chief Value Officer guidance</div>
        <div>Follow up with an AI employee, with approval</div>
      </div>
      <p className={featured.note}>Tally remains the source. Connection setup and data refresh timing are confirmed during the demo.</p>
    </div>
    <div className={featured.visual}>
      <GrowthDashboard/>
      <div className={featured.actions}>
        <a className={featured.demoLink} href="/contact?intent=product&amp;product=growth-intelligence#contact-form">Book a GI Demo</a>
        <a className={featured.exploreLink} href="https://gi.bizgenix.ai/" target="_blank" rel="noopener noreferrer">Explore GI</a>
      </div>
    </div>
  </div>
</section>
<WhyBizgenix/>

<OurProcess/>
<FounderSection/>
<ContactSection compactTop/>
</main></SplashIntro>}
