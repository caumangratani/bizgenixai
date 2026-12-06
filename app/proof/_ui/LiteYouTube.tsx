'use client';
import { useState } from 'react';
import p from './proof.module.css';

// Lightweight YouTube facade: only a thumbnail and a play button load with the page. The player (youtube-nocookie.com)
// loads when the visitor taps. The box has a fixed 16:9 ratio, so nothing shifts.
export default function LiteYouTube({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  if (on) return <div className={p.video}><iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>;
  return <button type="button" className={p.video} onClick={() => setOn(true)} aria-label={`Play video: ${title}`}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" width={480} height={360} />
    <span className={p.play} aria-hidden="true" />
  </button>;
}
