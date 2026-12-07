'use client';
import type { ReactNode } from 'react';
import Link from 'next/link';
import './kit.css';
import { PrefsProvider } from './components/Prefs';
import { BizProvider } from './components/Business';
import { FavsProvider } from './components/Favs';

// Wraps the toolkit pieces with the browser-only stores they need (currency, business details, saved jobs)
// and the scoped styles. Everything stays in the visitor's browser.
export default function KitRoot({ children }: { children: ReactNode }) {
  return <PrefsProvider><BizProvider><FavsProvider>
    <div className="kit">
      {children}
      <p className="hint mt-6">Free, no sign-up. We do not store or send your answers: everything runs in this browser. Results are starting points, and a person checks them before they reach a customer. Nothing here is tax, legal or accounting advice.</p>
      <p className="hint mt-1">From <a className="text-sangam underline" href="https://www.linkedin.com/newsletters/the-4-pm-ai-owner-7532683253367894016/" target="_blank" rel="noopener noreferrer">The 4 PM AI Owner</a> by <Link className="text-sangam underline" href="/about/umang-ratani">Dr. CA Umang Ratani</Link>, founder of Bizgenix AI.</p>
    </div>
  </FavsProvider></BizProvider></PrefsProvider>;
}
