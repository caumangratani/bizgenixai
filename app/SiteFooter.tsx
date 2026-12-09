'use client';

/* eslint-disable @next/next/no-html-link-for-pages -- Match the site's document navigation. */
/* eslint-disable @next/next/no-img-element -- Small local logo and icon assets. */
import { useEffect, useRef } from 'react';
import styles from './SiteFooter.module.css';

// Footer links in four short groups (30 Nov 2026: Umang asked for the one long "Services" column to be broken up).
// Every link that was in the old list is still here, so no page loses its footer link.
const linkGroups: readonly { heading: string; links: readonly (readonly [string, string])[] }[] = [
  { heading: 'Services', links: [
    ['AI Consulting', '/ai-consulting'],
    ['AI Automation', '/ai-automation'],
    ['Custom AI Solutions', '/custom-solutions'],
    ['AI Agent Development', '/ai-agent-development'],
    ['AI Consultant in Ahmedabad', '/ai-consultant-ahmedabad'],
    ['AI Automation in Ahmedabad', '/ai-automation-ahmedabad'],
    ['AI Solutions Company in India', '/ai-solutions-company-india'],
    ['AI Solutions Company in Gujarat', '/ai-solutions-company-gujarat'],
    ['Clients Outside India', '/global'],
    ['Proof of Work', '/proof'],
  ] },
  { heading: 'Products', links: [
    ['Growth Intelligence', '/products/growth-intelligence'],
    ['Growth Intelligence app', 'https://gi.bizgenix.ai/'],
    ['AI CRM', '/products/ai-crm'],
    ['BizChat WhatsApp Automation', '/products/bizchat'],
    ['Voice AI', '/products/voice-ai'],
    ['ScaleOS', '/products/scaleos'],
    ['Pricing', '/pricing'],
  ] },
  { heading: 'AI Training', links: [
    ['Corporate AI Training', '/corporate-ai-training'],
    ['AI Training & Workshops', '/courses'],
    ['Scale With AI Events', '/scale-with-ai'],
    ['AI Trainer in India', '/ai-trainer-india'],
    ['AI Trainer in Ahmedabad', '/ai-trainer-ahmedabad'],
    ['Corporate AI Training in Gujarat', '/corporate-ai-training-gujarat'],
    ['Dr. CA Umang Ratani', '/about/umang-ratani'],
    ['Dr. CA Umang Ratani, personal site', 'https://www.umangratani.com/'],
  ] },
  { heading: 'Free Tools', links: [
    ['Free GST calculator India', '/tools/gst-calculator'],
    ['TDS calculator FY 2026-27', '/tools/tds-calculator'],
    ['Compliance calendar FY 2026-27', '/tools/compliance-calendar'],
    ['GST reconciliation tool', '/tools/gst-reconciliation'],
    ['Ratio analysis calculator', '/tools/ratio-analysis-calculator'],
    ['Working capital calculator', '/tools/working-capital-calculator'],
    ['Where is my money stuck', '/tools/where-is-my-money-stuck'],
    ['AI readiness score', '/tools/ai-readiness-score'],
  ] },
  { heading: 'Free Resources', links: [
    ['Business Guides', '/guides'],
    ['Tally & Finance Guides', '/tally'],
    ['Free AI Guides & Templates', '/resources'],
    ['AI Playbooks (Free Prompts)', '/playbooks'],
    ['AI for Business Videos', '/videos'],
    ['Free AI Tools & 4 PM AI Owner Toolkit', '/tools'],
    ['Money-Stuck Calculator', '/tools/where-is-my-money-stuck'],
    ['5-Leak Score Tool', '/tools/five-leak-score'],
    ['AI Readiness Score', '/tools/ai-readiness-score'],
    ['FAQ', '/faq'],
  ] },
];

const founderSocials: readonly { name: string; icon: string; href: string }[] = [
  { name: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/caumangratani' },
  { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/umangratani.ai/?utm_source=qr&r=nametag' },
  { name: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/umangratani/' },
  { name: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/@umangratani' },
  { name: 'X', icon: 'x', href: 'https://x.com/umangratani' },
  { name: 'Threads', icon: 'threads', href: 'https://www.threads.com/@umangratani.ai?__pwa=1' },
];

const companySocials: readonly { name: string; icon: string; href: string }[] = [
  { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/bizgenix.ai/' },
  { name: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/company/bizgenix-ai-solutions/posts/' },
  { name: 'Contact', icon: 'mail', href: '/contact' },
];

const mapUrl = 'https://www.google.com/maps/place/Bizgenix+AI+Solutions+Pvt+Ltd/@23.0767474,72.5054583,17z/data=!3m1!4b1!4m6!3m5!1s0xb21a53f2c4da69d:0x5ba37ae89bf70d3d!8m2!3d23.0767474!4d72.5080332!16s%2Fg%2F11z38y6rxt?hl=en-US';

export default function SiteFooter({ surface }: { surface?: 'tool' } = {}) {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 650px)');
    const syncGroups = () => {
      footerRef.current?.querySelectorAll('details').forEach(group => {
        group.open = !mobile.matches;
      });
    };

    syncGroups();
    mobile.addEventListener('change', syncGroups);
    return () => mobile.removeEventListener('change', syncGroups);
  }, []);

  return (
    <footer className={`${styles.footer} ${surface === 'tool' ? styles.tool : ''}`} ref={footerRef}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <div className={styles.brand}>
              <a href="/" className={styles.brandLink} aria-label="Bizgenix AI home">
                <img src="/bizgenixlogo.webp" alt="Bizgenix AI" className={styles.brandLogo} width={640} height={240} loading="lazy" />
              </a>
              <p className={styles.description}>India&apos;s trusted AI business consultant — delivering AI automation, AI strategy, AI training, and digital transformation to enterprises and SMEs nationwide.</p>
            </div>

            <details className={styles.footerGroup} open>
              <summary><h2 className={styles.heading}>Contact</h2><span className={styles.groupArrow} aria-hidden="true">⌄</span></summary>
              <address className={styles.contactList}>
                <a href="mailto:info@bizgenix.ai"><span className={styles.contactIcon}><img src="/footer/mail.svg" alt="" width={20} height={20} /></span><span>info@bizgenix.ai</span></a>
                <a href="tel:+918780671906"><span className={styles.contactIcon}><img src="/footer/phone.svg" alt="" width={20} height={20} /></span><span>+91 87806 71906</span></a>
                <a href={mapUrl} target="_blank" rel="noopener noreferrer"><span className={styles.contactIcon}><img src="/footer/map-pin.svg" alt="" width={20} height={20} /></span><span>G-13, Silver Radiance-2, Science City Road, Sola, Ahmedabad, Gujarat 380060</span></a>
              </address>
            </details>
          </div>

          {linkGroups.map(group => <details className={styles.footerGroup} key={group.heading} open>
            <summary><h2 className={styles.heading}>{group.heading}</h2><span className={styles.groupArrow} aria-hidden="true">⌄</span></summary>
            <nav className={styles.linkGroup} aria-label={`Footer: ${group.heading}`}>
              <ul>{group.links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
            </nav>
          </details>)}

          <div className={styles.followCol}>
            <details className={`${styles.footerGroup} ${styles.follow}`} open>
              <summary><h2 className={styles.heading}>Founder&apos;s Handles</h2><span className={styles.groupArrow} aria-hidden="true">⌄</span></summary>
              <ul className={styles.socials}>
                {founderSocials.map(social => <li key={social.icon}>
                  <a className={styles.social} href={social.href} target="_blank" rel="noopener noreferrer">
                    <img src={`/footer/${social.icon}.svg`} alt="" width={20} height={20} />
                    <span>{social.name}</span>
                  </a>
                </li>)}
              </ul>
            </details>

            <details className={`${styles.footerGroup} ${styles.follow}`} open>
              <summary><h2 className={styles.heading}>Follow us on</h2><span className={styles.groupArrow} aria-hidden="true">⌄</span></summary>
              <ul className={styles.socials}>
                {companySocials.map(social => <li key={social.icon}>
                  <a className={styles.social} href={social.href} target={social.href.startsWith('http') ? '_blank' : undefined} rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                    <img src={`/footer/${social.icon}.svg`} alt="" width={20} height={20} />
                    <span>{social.name}</span>
                  </a>
                </li>)}
              </ul>
            </details>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>© {new Date().getFullYear()} Bizgenix AI Solutions Pvt. Ltd. All rights reserved.</p>
          <nav className={styles.legal} aria-label="Legal information">
            <a href="/privacy-policy">Privacy Policy</a><span aria-hidden="true">•</span>
            <a href="/terms">Terms of Service</a><span aria-hidden="true">•</span>
            <a href="/data-deletion">Data deletion</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
