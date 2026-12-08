import type { Metadata } from 'next';
import { pageMeta, withBrand } from '../../seo';
import { claudeBusinessBody } from '../claude-business';
import styles from '../print.module.css';

export const metadata: Metadata = pageMeta({
  title: withBrand('How Owners Use ChatGPT, Claude and Gemini'),
  description: 'Printable guide: how a business owner uses ChatGPT, Claude and Gemini, with prompts and a which-to-use table.',
  path: '/resources/complete-claude-ai-guide',
  index: false,
});

export default function BusinessAiPrintPage() {
  return (
    <article className={styles.sheet}>
      <header className={styles.band}>
        <p className={styles.brand}>Bizgenix AI</p>
        <h1>How business owners use ChatGPT, Claude and Gemini</h1>
      </header>
      <p className={styles.byline}>By Dr. CA Umang Ratani and the Bizgenix AI team · Checked 8 December 2026</p>
      <div dangerouslySetInnerHTML={{ __html: claudeBusinessBody }} />
      <p className={styles.foot}>bizgenix.ai/resources/complete-claude-ai-guide · The same page on the site also offers the free 25-page Claude PDF.</p>
    </article>
  );
}
