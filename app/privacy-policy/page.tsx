import type { Metadata } from 'next';
import { pageMeta } from '../seo';
import Navigation from '../custom-solutions/Navigation';
import SiteFooter from '../SiteFooter';
import styles from './page.module.css';

const title = 'Privacy Policy | Bizgenix AI';
const description = 'Learn how Bizgenix AI collects, uses, protects, and manages your information across our website and communication channels.';
export const metadata: Metadata = pageMeta({ title, description, path: '/privacy-policy' });

// Policy wording copied from https://bizgenix.ai/privacy-policy on 17 September 2026.
export default function PrivacyPolicyPage() {
  return (
    <div className={styles.page} id="top">
      <a href="#privacy-content" className={styles.skipLink}>Skip to privacy policy</a>
      <Navigation activePath="/privacy-policy" />
      <main id="privacy-content">
        <header className={styles.hero}>
          <p className={styles.eyebrow}>Privacy</p>
          <h1 id="privacy-title">Privacy Policy</h1>
          <p>{description}</p>
        </header>
        <div className={styles.content}>
          <article className={styles.policy} aria-labelledby="privacy-title">
            <p><strong>Effective Date:</strong> 14 November 2026<br/><strong>Last updated:</strong> 3 December 2026 (section 7: Google Analytics)<br/><strong>Company Name:</strong> Bizgenix AI Solutions Pvt Ltd<br/><strong>Website:</strong> https://bizgenix.ai/</p>
            <h2>1. Introduction</h2>
            <p>Bizgenix AI Solutions Pvt Ltd (&quot;Company&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) values your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and protect information when you interact with our website, services, and communication channels including WhatsApp Business.</p>
            <p>By using our website or communicating with us through WhatsApp, phone, email, or any other platform, you agree to the terms outlined in this Privacy Policy.</p>
            <h2>2. Information We Collect</h2>
            <p>We may collect the following types of information:</p>
            <h3>Personal Information</h3>
            <ul><li>Full name</li><li>Phone number</li><li>Email address</li><li>Business or project details</li><li>Address or location details</li><li>Any information voluntarily submitted through forms, WhatsApp, email, or direct communication</li></ul>
            <h3>Technical Information</h3>
            <ul><li>IP address</li><li>Browser type</li><li>Device information</li><li>Website usage data</li><li>Cookies and analytics data</li></ul>
            <h3>Website enquiries and measurement</h3><p>Enquiry forms save your name, email, phone number, company, selected service or product and brief on our AWS-hosted systems and deliver them to our business inbox using Amazon Simple Email Service. We record campaign source, enquiry steps and contact-link clicks to understand which pages generate enquiries. The measurement log does not include your name, email, phone number or message. Campaign attribution uses browser session storage; it does not create a cross-site advertising profile. Contact info@bizgenix.ai for questions about your enquiry record.</p><h2>3. How We Use Your Information</h2>
            <ul><li>To respond to inquiries and project requests</li><li>To provide AI solutions, business products, training and related services</li><li>To communicate updates and project-related information</li><li>To improve our website and customer experience</li><li>To provide support through WhatsApp Business and other communication channels</li><li>To send promotional or informational messages (only where permitted)</li><li>To comply with legal obligations</li></ul>
            <h2>4. WhatsApp Communication</h2>
            <p>By contacting Bizgenix AI Solutions Pvt Ltd through WhatsApp, you consent to receive:</p>
            <ul><li>Project-related updates</li><li>Customer support messages</li><li>Appointment confirmations</li><li>Service-related notifications</li><li>Promotional communications (if opted in)</li></ul>
            <p>Users may opt out of promotional communications at any time by replying with &quot;STOP&quot; or by contacting us directly.</p>
            <h2>5. Sharing of Information</h2>
            <p>We do not sell, rent, or trade personal information to third parties.</p>
            <p>We may share information only with:</p>
            <ul><li>Trusted service providers assisting in operations</li><li>Legal authorities when required by law</li><li>Platforms necessary for communication and service delivery, including Meta and WhatsApp</li></ul>
            <h2>6. Data Security</h2>
            <p>We implement reasonable administrative, technical, and physical safeguards to protect your information against unauthorized access, misuse, or disclosure.</p>
            <p>However, no method of internet transmission or electronic storage is completely secure, and we cannot guarantee absolute security.</p>
            <h2>7. Cookies and Tracking Technologies</h2>
            <p>Our website may use cookies and analytics tools to improve user experience, monitor website traffic, and analyze performance.</p>
            <p>We use Microsoft Clarity to understand how visitors use this website. Clarity records usage data such as pages viewed, clicks, scrolling and device type, and can replay a visit, so that we can find and fix pages that are hard to use. What you type into our forms is masked and is not recorded by Clarity. Clarity uses cookies for this; for visitors in the European Economic Area, the United Kingdom and Switzerland it sets no cookies without consent. Microsoft processes this data as described in the <a href="https://www.microsoft.com/privacy/privacystatement" rel="noopener noreferrer" target="_blank">Microsoft Privacy Statement</a>. We do not use Clarity data for advertising.</p>
            <p>We use Google Analytics to count visits and to see which pages and sources bring visitors and enquiries. It records usage data such as pages viewed, the source of the visit, approximate location (country and city) and device type. It does not receive what you type into our forms. We have switched off advertising features, and for visitors in the European Economic Area, the United Kingdom and Switzerland the analytics cookie is off by default. Google processes this data as described in the <a href="https://policies.google.com/privacy" rel="noopener noreferrer" target="_blank">Google Privacy Policy</a>; you can opt out with the <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener noreferrer" target="_blank">Google Analytics opt-out add-on</a>.</p>
            <p>Users can disable cookies through their browser settings.</p>
            <h2>8. Data Retention</h2>
            <p>We retain personal information only for as long as necessary to fulfill business, legal, and operational requirements.</p>
            <h2>9. Your Rights</h2>
            <ul><li>Access their personal information</li><li>Request correction of inaccurate data</li><li>Request deletion of personal data</li><li>Withdraw consent for marketing communications</li></ul>
            <p>To exercise these rights, please contact us using the information below.</p>
            <h2>10. Third-Party Services</h2>
            <p>Our website or communications may contain links to third-party platforms or services. We are not responsible for the privacy practices of those external platforms.</p>
            <h2>11. Children&#x27;s Privacy</h2>
            <p>Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from minors.</p>
            <h2>12. Changes to This Privacy Policy</h2>
            <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.</p>
            <h2>13. Contact Information</h2>
            <p>Bizgenix AI Solutions Pvt Ltd<br/>G-13, Silver Radiance-2, Science City Road,<br/>Sola, Ahmedabad, Gujarat 380060<br/> Email: info@bizgenix.ai<br/>Phone: +91 87806 71906<br/>Website: https://bizgenix.ai/</p>
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
