'use client';
import { useEffect, useState } from 'react';
import p from './proof.module.css';

// Sticky section nav that highlights the section in view.
export function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [current, setCurrent] = useState('');
  useEffect(() => {
    const els = items.map(i => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setCurrent(e.target.id); });
    }, { rootMargin: '-140px 0px -60% 0px' });
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return <nav className={p.snav} aria-label="On this page"><div className={p.container}><ul>
    {items.map(i => <li key={i.id}><a href={`#${i.id}`} aria-current={current === i.id ? 'true' : undefined}>{i.label}</a></li>)}
  </ul></div></nav>;
}

// Phone-only bottom bar: appears once the hero has scrolled away, hides when the contact section is in view.
export function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById('proof-hero');
    const contact = document.getElementById('contact');
    let pastHero = false, atContact = false;
    const update = () => setShow(pastHero && !atContact);
    const a = new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; update(); });
    const b = new IntersectionObserver(([e]) => { atContact = e.isIntersecting; update(); });
    if (hero) a.observe(hero);
    if (contact) b.observe(contact);
    return () => { a.disconnect(); b.disconnect(); };
  }, []);
  return <div className={p.bar} data-show={show} aria-hidden={!show}>
    <a href="/contact?intent=training#contact-form" tabIndex={show ? 0 : -1}>Corporate training</a>
    <a href="/contact?intent=custom#contact-form" tabIndex={show ? 0 : -1}>AI solutions</a>
  </div>;
}

export function PrintButton({ className }: { className: string }) {
  return <button type="button" className={className} onClick={() => window.print()}>Download as PDF</button>;
}
