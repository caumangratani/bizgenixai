'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import styles from './PageEnquiry.module.css';
import { gaEvent } from './Analytics';

// Optional enquiry on tool and guide pages. Posts to the existing /api/enquiries
// route (same payload as the contact form). It never wraps or blocks the page.

type Props = {
  /** Tool or page name. Sent as the enquiry source and shown above the form. */
  pageName: string;
  /** Site path, included in the brief so the team knows which page it came from. */
  path: string;
  /** Anchor id. Result cards link to #enquiry. */
  id?: string;
  /** Replaces the heading. Existing pages keep the default. */
  title?: string;
  /** Replaces the one-line offer. */
  pitch?: string;
  /** Opens the form with this message. The visitor can edit it before sending. */
  prefill?: string;
  /** Label on the button that opens the form. */
  buttonLabel?: string;
};

const pageSource = (name: string) => name.replace(/[^a-zA-Z0-9_. -]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 100);
const PREFILL_KEY = 'bgx-enquiry-prefill';

export default function PageEnquiry({ pageName, path, id = 'enquiry', title, pitch, prefill, buttonLabel }: Props) {
  const base = useId();
  const idRef = useRef('');
  const attribution = useRef<Record<string, string>>({});
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState('');
  const [message, setMessage] = useState(prefill ?? '');

  useEffect(() => {
    idRef.current = crypto.randomUUID();
    const params = new URLSearchParams(window.location.search);
    let saved: Record<string, string> = {};
    try { saved = JSON.parse(sessionStorage.getItem('bizgenix-attribution') || '{}'); } catch { /* storage unavailable */ }
    const referrer = document.referrer ? new URL(document.referrer).hostname : '';
    attribution.current = params.has('utm_source')
      ? { source: params.get('utm_source') || '', medium: params.get('utm_medium') || '', campaign: params.get('utm_campaign') || '' }
      : { source: saved.source || referrer, medium: saved.medium || '', campaign: saved.campaign || '' };

    const stored = () => {
      try { return sessionStorage.getItem(PREFILL_KEY) || ''; } catch { return ''; }
    };
    const openWith = (text?: string) => {
      const next = text || stored() || prefill || '';
      if (next) setMessage((current) => current.trim() && current !== (prefill || '') ? current : next);
      setOpen(true);
    };
    if (window.location.hash === `#${id}`) openWith();

    const onHash = () => { if (window.location.hash === `#${id}`) openWith(); };
    const onEvent = (event: Event) => {
      const detail = (event as CustomEvent<{ prefill?: string }>).detail;
      if (detail?.prefill) {
        try { sessionStorage.setItem(PREFILL_KEY, detail.prefill); } catch { /* private mode */ }
        setMessage(detail.prefill);
      }
      setOpen(true);
    };
    window.addEventListener('hashchange', onHash);
    window.addEventListener('bgx-enquiry', onEvent);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('bgx-enquiry', onEvent);
    };
  }, [id, prefill]);

  useEffect(() => {
    if (!open || receipt) return;
    const timer = window.setTimeout(() => document.getElementById(`${base}-name`)?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [open, receipt, base]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || receipt) return;
    setBusy(true);
    setError('');
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    const source = pageSource(pageName) || 'bizgenix page';
    const visit = [attribution.current.source, attribution.current.medium, attribution.current.campaign].filter(Boolean).join(' ');
    const body = `About: ${pageName} (${path})\n\n${(data.message || '').trim()}`;
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: idRef.current,
          name: data.name,
          email: data.email,
          phone: data.phone,
          company: data.company || '',
          queryType: 'Custom AI Solution',
          message: body,
          website: data.website || '',
          source,
          medium: 'page-enquiry',
          campaign: visit,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.accepted) throw new Error(result.error || 'Unable to save your enquiry.');
      setReceipt(result.id);
      gaEvent('generate_lead', { enquiry_type: 'Custom AI Solution', product: source });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to save your enquiry.');
    } finally {
      setBusy(false);
    }
  }

  const tool = path.startsWith('/tools');
  return (
    <aside className={`${styles.block} ${tool ? styles.tool : ''}`} id={id} aria-labelledby={`${base}-title`}>
      <p className={styles.eyebrow}>Optional</p>
      <h2 id={`${base}-title`} className={styles.blockTitle}>{title || 'Want help with this in your business?'}</h2>
      <p className={styles.pitch}>{pitch || 'Send a short note about the job you want done, and we will reply about a fit for your business.'}</p>
      <p className={styles.about}>About <strong>{pageName}</strong></p>
      {receipt ? (
        <p className={styles.status} role="status">Your enquiry has been received. Reference: {receipt}. Our team will review it and contact you.</p>
      ) : (
        <button type="button" className={styles.open} aria-expanded={open} aria-controls={`${base}-form`} onClick={() => setOpen((value) => !value)}>
          {buttonLabel || 'Talk to Bizgenix AI'} <span aria-hidden="true">→</span>
        </button>
      )}
      {open && !receipt && (
        <form id={`${base}-form`} className={styles.form} onSubmit={submit}>
          <div className={styles.grid}>
            <label htmlFor={`${base}-name`}><span className={styles.labelText}>Name<b>*</b></span>
              <input id={`${base}-name`} name="name" autoComplete="name" required minLength={2} maxLength={200} />
            </label>
            <label htmlFor={`${base}-company`}><span className={styles.labelText}>Company</span>
              <input id={`${base}-company`} name="company" autoComplete="organization" maxLength={200} />
            </label>
            <label htmlFor={`${base}-email`}><span className={styles.labelText}>Email<b>*</b></span>
              <input id={`${base}-email`} name="email" type="email" autoComplete="email" required maxLength={254} />
            </label>
            <label htmlFor={`${base}-phone`}><span className={styles.labelText}>Phone / WhatsApp<b>*</b></span>
              <input id={`${base}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" required minLength={10} maxLength={40} placeholder="98765 43210" />
            </label>
          </div>
          <label htmlFor={`${base}-message`}><span className={styles.labelText}>Message<b>*</b></span>
            <textarea id={`${base}-message`} name="message" required minLength={15} maxLength={3800} rows={4} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="The workflow, the tools you use, and what you want to change." />
          </label>
          <p className={styles.help}>Phone and email are both needed so we can reply. Indian mobile numbers work as they are. Outside India, start with + and your country code.</p>
          <div className={styles.trap} aria-hidden="true">
            <label htmlFor={`${base}-website`}>Leave this empty</label>
            <input id={`${base}-website`} name="website" tabIndex={-1} autoComplete="off" />
          </div>
          {error && <p className={styles.error} role="alert">{error} You can also use the <a href="/contact?intent=custom#contact-form">contact form</a>.</p>}
          <button className={styles.submit} type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send enquiry'}</button>
          <p className={styles.help}>This form sends only what you type here. Files you use in a tool are read in this browser and saved only on your device. Nothing in the tool is uploaded. <a href="/privacy-policy">Privacy policy</a></p>
        </form>
      )}
    </aside>
  );
}
