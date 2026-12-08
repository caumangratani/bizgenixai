'use client';

import { useEffect, useId, useState, type FormEvent } from 'react';
import styles from './GatedDownload.module.css';

type Props = {
  slug: string;
  title: string;
  file: string;
};

const KEY = (slug: string) => `bizgenix-guide-pdf:${slug}`;

function validEmail(value: string) {
  return /^\S+@[^\s@]+\.[^\s@]+$/.test(value) && !/[\r\n]/.test(value);
}

function validMobile(value: string) {
  const raw = value.trim();
  if (!/^[+\d\s().-]+$/.test(raw)) return false;
  let digits = raw.replace(/\D/g, '');
  const plus = raw.startsWith('+') || digits.startsWith('00');
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (!plus) {
    if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
    if (digits.length === 10 && /^[6-9]/.test(digits)) return true;
    if (digits.length === 12 && digits.startsWith('91') && /^[6-9]/.test(digits[2])) return true;
    return false;
  }
  return /^\d{8,15}$/.test(digits) && !/^(\d)\1+$/.test(digits.slice(-10));
}

function startDownload(file: string) {
  const a = document.createElement('a');
  a.href = file;
  a.download = '';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export default function GatedDownload({ slug, title, file }: Props) {
  const base = useId();
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [thanks, setThanks] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY(slug)) === '1';
      // localStorage is read after mount so the server render and the first client render match.
      // eslint-disable-next-line react-hooks/set-state-in-effect -- storage is not available during render
      if (saved) setReady(true);
    } catch { /* storage unavailable */ }
  }, [slug]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    if (data.website) return;
    const name = (data.name || '').trim();
    const email = (data.email || '').trim();
    const phone = (data.phone || '').trim();
    const company = (data.company || '').trim();
    const place = (data.place || '').trim();
    if (name.length < 2) { setError('Please add your name.'); return; }
    if (!validEmail(email)) { setError('Please add a valid email.'); return; }
    if (!validMobile(phone)) { setError('Please add a valid mobile number. Outside India, include the country code.'); return; }
    if (company.length < 2) { setError('Please add your business name.'); return; }
    if (!data.consent) { setError('Please tick the box to agree to be contacted about this guide.'); return; }
    setBusy(true);
    setError('');
    const message = `Guide PDF requested: ${slug}. Business: ${company}. City or role: ${place || 'not given'}. Consent to be contacted: yes.`;
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: crypto.randomUUID(),
          name,
          email,
          phone,
          company,
          queryType: 'Resource Download',
          product: title.slice(0, 200),
          message,
          source: `guide-pdf:${slug}`,
          medium: 'guide-pdf',
          website: '',
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.accepted) {
        setError(typeof result.error === 'string' ? result.error : 'We could not save this just now. Your details are still in the form. Please try again, or email info@bizgenix.ai.');
        return;
      }
      try { localStorage.setItem(KEY(slug), '1'); } catch { /* storage unavailable */ }
      setThanks(true);
      setReady(true);
      startDownload(file);
    } catch {
      setError('We could not save this just now. Your details are still in the form. Please try again, or email info@bizgenix.ai.');
    } finally {
      setBusy(false);
    }
  }

  if (ready) {
    return (
      <div className={styles.card} data-testid="gated-download-ready">
        <h2>{thanks ? 'Thank you. Your PDF download has started.' : 'Your PDF is ready.'}</h2>
        <p>{thanks ? 'If it did not start, use the button. We will not ask for these details again on this device.' : 'You already requested this guide on this device.'}</p>
        <a className={styles.button} href={file} download>Download the PDF</a>
      </div>
    );
  }

  return (
    <form className={styles.card} onSubmit={submit} data-testid="gated-download" noValidate>
      <h2>Get the PDF</h2>
      <p>The guide stays on this page. The PDF is sent after this short form. We use your details only to send the file and to reply if you want help.</p>
      <label htmlFor={`${base}-name`}>Name<input id={`${base}-name`} name="name" autoComplete="name" required minLength={2} maxLength={200} /></label>
      <label htmlFor={`${base}-email`}>Email<input id={`${base}-email`} name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      <label htmlFor={`${base}-phone`}>Mobile<input id={`${base}-phone`} name="phone" type="tel" autoComplete="tel" required placeholder="98765 43210" maxLength={40} /></label>
      <label htmlFor={`${base}-company`}>Business name<input id={`${base}-company`} name="company" autoComplete="organization" required minLength={2} maxLength={200} /></label>
      <label htmlFor={`${base}-place`}>City or role, optional<input id={`${base}-place`} name="place" maxLength={120} /></label>
      <label className={styles.check} htmlFor={`${base}-consent`}>
        <input id={`${base}-consent`} name="consent" type="checkbox" value="yes" required />
        <span>I agree to be contacted about this guide.</span>
      </label>
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor={`${base}-website`}>Leave empty<input id={`${base}-website`} name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <button className={styles.button} type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send and download the PDF'}</button>
    </form>
  );
}
