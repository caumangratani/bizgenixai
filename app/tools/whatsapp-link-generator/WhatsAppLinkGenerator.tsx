'use client';

import { useEffect, useState } from 'react';
import { gaEvent } from '../../Analytics';
import { useBiz } from '../_kit/components/Business';
import { copyText } from '../_kit/components/CopyButton';
import { downloadBytes, downloadText } from '../_kit/lib/download';
import { qrPng, qrSvg } from '../_kit/lib/qr';
import {
  BUSINESS_TYPES, LANGS, PURPOSES, aiPrompt, buttonSnippet, chatgptUrl, claudeUrl, checkNumber, suggest, waLink,
  type Lang, type Purpose, type Tone,
} from './wa';

const COUNTRIES = [
  { code: '91', label: '+91 India' },
  { code: '971', label: '+971 UAE' },
  { code: '1', label: '+1 US/Canada' },
  { code: '44', label: '+44 UK' },
  { code: '65', label: '+65 Singapore' },
  { code: '61', label: '+61 Australia' },
  { code: '966', label: '+966 Saudi Arabia' },
  { code: '974', label: '+974 Qatar' },
  { code: '968', label: '+968 Oman' },
  { code: '965', label: '+965 Kuwait' },
  { code: '973', label: '+973 Bahrain' },
  { code: '977', label: '+977 Nepal' },
  { code: '880', label: '+880 Bangladesh' },
];

const PREF_KEY = 'bgx.wa.suggest.v1';

type Prefs = {
  businessType: string;
  offering: string;
  hours: string;
  purpose: Purpose;
  lang: Lang;
  tone: Tone;
};

function isPurpose(value: string): value is Purpose {
  return PURPOSES.some(item => item.id === value);
}
function isLang(value: string): value is Lang {
  return LANGS.some(item => item.id === value);
}
function isTone(value: string): value is Tone {
  return value === 'friendly' || value === 'formal';
}

export default function WhatsAppLinkGenerator() {
  const { biz, setBiz } = useBiz();
  const [cc, setCc] = useState('91');
  const [otherCc, setOtherCc] = useState('');
  const [local, setLocal] = useState('');
  const [noNumber, setNoNumber] = useState(false);
  const [businessType, setBusinessType] = useState<string>(BUSINESS_TYPES[0]);
  const [offering, setOffering] = useState('');
  const [hours, setHours] = useState('');
  const [purpose, setPurpose] = useState<Purpose>('enquiry');
  const [lang, setLang] = useState<Lang>('en');
  const [tone, setTone] = useState<Tone>('friendly');
  const [message, setMessage] = useState('');
  const [touched, setTouched] = useState(false);
  const [prefsReady, setPrefsReady] = useState(false);
  const [svg, setSvg] = useState('');
  const [copied, setCopied] = useState('');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PREF_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<Prefs>;
        if (typeof saved.businessType === 'string' && (BUSINESS_TYPES as readonly string[]).includes(saved.businessType)) setBusinessType(saved.businessType);
        if (typeof saved.offering === 'string') setOffering(saved.offering);
        if (typeof saved.hours === 'string') setHours(saved.hours);
        if (typeof saved.purpose === 'string' && isPurpose(saved.purpose)) setPurpose(saved.purpose);
        if (typeof saved.lang === 'string' && isLang(saved.lang)) setLang(saved.lang);
        if (typeof saved.tone === 'string' && isTone(saved.tone)) setTone(saved.tone);
      }
    } catch { /* private mode */ }
    setPrefsReady(true);
  }, []);

  useEffect(() => {
    if (!prefsReady) return;
    const data: Prefs = { businessType, offering, hours, purpose, lang, tone };
    try { localStorage.setItem(PREF_KEY, JSON.stringify(data)); } catch { /* private mode */ }
  }, [prefsReady, businessType, offering, hours, purpose, lang, tone]);

  const countryCode = cc === 'other' ? otherCc : cc;
  const numberCheck = checkNumber(countryCode, local);
  const showNumberError = !noNumber && (local.trim().length > 0 || (cc === 'other' && otherCc.trim().length > 0)) && !numberCheck.ok;
  const suggestions = suggest({ business: biz.name, offering, hours, purpose, tone, lang });
  const text = touched ? message : suggestions.prefilled;
  const digits = numberCheck.ok ? numberCheck.digits : null;
  const link = noNumber || digits ? waLink(noNumber ? null : digits, text) : '';
  const prompt = aiPrompt({ business: biz.name, offering, hours, purpose, tone, lang, businessType });

  useEffect(() => {
    if (!link) { setSvg(''); return; }
    let cancel = false;
    void qrSvg(link).then(next => { if (!cancel) setSvg(next); });
    return () => { cancel = true; };
  }, [link]);

  function markCopied(id: string) {
    setCopied(id);
    window.setTimeout(() => setCopied(current => (current === id ? '' : current)), 2000);
  }

  function copy(id: string, value: string, after?: () => void) {
    void copyText(value).then(() => { markCopied(id); after?.(); });
  }

  async function downloadQr(kind: 'png' | 'svg') {
    if (!link) return;
    if (kind === 'svg') downloadText('whatsapp-qr.svg', await qrSvg(link), 'image/svg+xml');
    else downloadBytes('whatsapp-qr.png', await qrPng(link), 'image/png');
    gaEvent('whatsapp_qr_download', { tool: 'whatsapp-link-generator', format: kind });
  }

  return (
    <div className="ba">
      <p className="ba-privacy">Your WhatsApp number and message stay in this tab. They are not saved or sent. Business details used for the suggestions can be remembered in this browser only.</p>
      <div className="ba-grid cols-2">
        <div>
          <section className="ba-card" aria-labelledby="wa-number-title">
            <h2 id="wa-number-title">Your number</h2>
            <div className="ba-grid">
              <label>
                Country code
                <select value={cc} onChange={event => setCc(event.target.value)}>
                  {COUNTRIES.map(item => <option key={item.code} value={item.code}>{item.label}</option>)}
                  <option value="other">Other</option>
                </select>
              </label>
              {cc === 'other' && (
                <label>
                  Country code
                  <input value={otherCc} onChange={event => setOtherCc(event.target.value)} inputMode="tel" autoComplete="tel-country-code" placeholder="+1" aria-label="Other country code" />
                </label>
              )}
              <label>
                WhatsApp number
                <input value={local} onChange={event => setLocal(event.target.value)} inputMode="tel" autoComplete="tel-national" placeholder="98250 12345" aria-invalid={showNumberError} disabled={noNumber} />
              </label>
              {showNumberError && !numberCheck.ok && <p className="ba-error" role="alert">{numberCheck.error}</p>}
              <label className="ba-check">
                <input type="checkbox" checked={noNumber} onChange={event => setNoNumber(event.target.checked)} />
                No number: let the sender pick a contact
              </label>
            </div>
          </section>

          <section className="ba-card" aria-labelledby="wa-business-title">
            <h2 id="wa-business-title">About your business</h2>
            <p className="ba-note">Optional. Used only for message suggestions.</p>
            <div className="ba-grid">
              <label>
                Business name
                <input value={biz.name} onChange={event => setBiz({ ...biz, name: event.target.value })} autoComplete="organization" />
              </label>
              <label>
                Business type
                <select value={businessType} onChange={event => setBusinessType(event.target.value)}>
                  {BUSINESS_TYPES.map(item => <option key={item} value={item}>{item}</option>)}
                </select>
              </label>
              <label>
                What you offer
                <input value={offering} onChange={event => setOffering(event.target.value)} placeholder="e.g. sarees and dress materials" />
              </label>
              <label>
                Working hours
                <input value={hours} onChange={event => setHours(event.target.value)} placeholder="Mon–Sat, 10 am–7 pm" />
              </label>
              <label>
                Chats are mostly about
                <select value={purpose} onChange={event => setPurpose(event.target.value as Purpose)}>
                  {PURPOSES.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
                </select>
              </label>
              <label>
                Language
                <select value={lang} onChange={event => setLang(event.target.value as Lang)}>
                  {LANGS.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
                </select>
              </label>
              <label>
                Tone
                <select value={tone} onChange={event => setTone(event.target.value as Tone)}>
                  <option value="friendly">Friendly</option>
                  <option value="formal">Formal</option>
                </select>
              </label>
            </div>
          </section>

          <section className="ba-card" aria-labelledby="wa-message-title">
            <h2 id="wa-message-title">First message</h2>
            <label>
              Message the customer will send
              <textarea value={text} onChange={event => { setTouched(true); setMessage(event.target.value); }} />
            </label>
            {touched && <button type="button" className="ba-textlink" onClick={() => { setTouched(false); setMessage(''); }}>Reset to suggestion</button>}
          </section>
        </div>

        <div>
          <section className="ba-card" aria-live="polite" aria-labelledby="wa-result-title">
            <h2 id="wa-result-title">Your link</h2>
            {link ? (
              <>
                <label>
                  wa.me link
                  <input readOnly value={link} />
                </label>
                <div className="ba-actions">
                  <button type="button" className="ba-btn" onClick={() => copy('link', link, () => gaEvent('whatsapp_link_copy', { tool: 'whatsapp-link-generator' }))}>{copied === 'link' ? 'Copied' : 'Copy link'}</button>
                  <a className="ba-ghost" href={link} target="_blank" rel="noopener noreferrer">Open in WhatsApp</a>
                  <button type="button" className="ba-ghost" onClick={() => void downloadQr('png')}>Download QR (PNG)</button>
                  <button type="button" className="ba-ghost" onClick={() => void downloadQr('svg')}>Download QR (SVG)</button>
                </div>
                {svg && <div className="ba-qr" dangerouslySetInnerHTML={{ __html: svg }} />}
                <p className="ba-note">Link length: {link.length} characters</p>
                {link.length > 2000 && <p className="ba-warn">This link is above 2,000 characters. Shorten the first message before you share it.</p>}
              </>
            ) : (
              <p className="ba-note">Enter a valid WhatsApp number, or tick “No number”, to get the link and QR code.</p>
            )}
          </section>

          {link && (
            <section className="ba-card" aria-labelledby="wa-button-title">
              <h2 id="wa-button-title">Website button</h2>
              <p className="ba-note">Paste this before the closing body tag.</p>
              <pre><code>{buttonSnippet(link)}</code></pre>
              <button type="button" className="ba-ghost" onClick={() => copy('button', buttonSnippet(link))}>{copied === 'button' ? 'Copied' : 'Copy'}</button>
            </section>
          )}

          <section className="ba-card" aria-labelledby="wa-messages-title">
            <h2 id="wa-messages-title">Messages for WhatsApp Business</h2>
            <h3>Greeting</h3>
            <p>{suggestions.greeting}</p>
            <button type="button" className="ba-ghost" onClick={() => copy('greeting', suggestions.greeting)}>{copied === 'greeting' ? 'Copied' : 'Copy'}</button>
            <h3>Away</h3>
            <p>{suggestions.away}</p>
            <button type="button" className="ba-ghost" onClick={() => copy('away', suggestions.away)}>{copied === 'away' ? 'Copied' : 'Copy'}</button>
            <h3>Quick replies</h3>
            {suggestions.quickReplies.map(reply => (
              <div className="ba-rowitem" key={reply.shortcut}>
                <strong>{reply.shortcut}</strong>
                <div>
                  <p>{reply.text}</p>
                  <button type="button" className="ba-ghost" onClick={() => copy(reply.shortcut, reply.text)}>{copied === reply.shortcut ? 'Copied' : 'Copy'}</button>
                </div>
              </div>
            ))}
            <p className="ba-note">In WhatsApp Business: Settings → Business tools → Greeting message / Away message / Quick replies.</p>
          </section>

          <section className="ba-card" aria-labelledby="wa-ai-title">
            <h2 id="wa-ai-title">Improve with AI</h2>
            <p>Want them in your own words? Send this prompt to an AI assistant in your own account. Your phone number is not included.</p>
            <div className="ba-actions">
              <button type="button" className="ba-btn" onClick={() => copy('prompt', prompt, () => gaEvent('whatsapp_ai_prompt', { tool: 'whatsapp-link-generator', target: 'copy' }))}>{copied === 'prompt' ? 'Copied' : 'Copy prompt'}</button>
              <a className="ba-ghost" href={chatgptUrl(prompt)} target="_blank" rel="noopener noreferrer" onClick={() => gaEvent('whatsapp_ai_prompt', { tool: 'whatsapp-link-generator', target: 'chatgpt' })}>Open in ChatGPT</a>
              <a className="ba-ghost" href={claudeUrl(prompt)} target="_blank" rel="noopener noreferrer" onClick={() => gaEvent('whatsapp_ai_prompt', { tool: 'whatsapp-link-generator', target: 'claude' })}>Open in Claude</a>
            </div>
            <details className="ba-prompts">
              <summary>Show the prompt</summary>
              <pre>{prompt}</pre>
            </details>
          </section>

          <aside className="ba-enquiry">
            <p><a href="/products/bizchat">Want WhatsApp to answer, qualify and follow up by itself? → BizChat</a></p>
            <p><a href="/products/voice-ai">Prefer calls? → AI voice agent</a></p>
          </aside>
        </div>
      </div>
    </div>
  );
}
