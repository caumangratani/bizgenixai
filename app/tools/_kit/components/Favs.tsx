'use client';
import Link from 'next/link';
import { createContext, useContext, useEffect, useState } from 'react';
import { jobBySlug } from '@/app/tools/_kit/lib/jobs';

const KEY = 'tk.favs.v1';
const Ctx = createContext<{ favs: string[]; toggle: (s: string) => void }>({ favs: [], toggle: () => {} });
export function FavsProvider({ children }: { children: React.ReactNode }) {
  const [favs, set] = useState<string[]>([]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- reads a browser-only value after hydration, on purpose
  useEffect(() => { try { const s = localStorage.getItem(KEY); if (s) set(JSON.parse(s)); } catch {} }, []);
  const toggle = (slug: string) => set((f) => {
    const n = f.includes(slug) ? f.filter((x) => x !== slug) : [slug, ...f].slice(0, 50);
    try { localStorage.setItem(KEY, JSON.stringify(n)); } catch {}
    return n;
  });
  return <Ctx.Provider value={{ favs, toggle }}>{children}</Ctx.Provider>;
}
export function Star({ slug, withLabel = false }: { slug: string; withLabel?: boolean }) {
  const { favs, toggle } = useContext(Ctx); const on = favs.includes(slug);
  return (
    <button type="button" onClick={() => toggle(slug)} aria-pressed={on} data-testid="star"
      className={`inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-sm font-semibold ${on ? 'border-[#1E6138] bg-[#F4F7F5] text-[#1E6138]' : 'border-line bg-white text-ink hover:border-[#1E6138]'}`}>
      <span aria-hidden>{on ? '★' : '☆'}</span>{withLabel ? (on ? 'Saved to My jobs' : 'Save to My jobs') : <span className="sr-only">{on ? 'Remove from My jobs' : 'Save to My jobs'}</span>}
    </button>
  );
}
export function MyJobs() {
  const { favs } = useContext(Ctx);
  const jobs = favs.map((s) => jobBySlug(s)).filter((x): x is NonNullable<typeof x> => !!x);
  if (!jobs.length) return null;
  return (
    <section className="mt-8" aria-label="My jobs" data-testid="my-jobs">
      <h2 className="text-xl font-extrabold tracking-tight">My jobs</h2>
      <p className="hint mt-1">Saved in this browser only.</p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {jobs.map((jb) => <li key={jb.slug}><Link href={`/tools/ai-jobs/${jb.slug}`} className="card block h-full !p-4 text-sm font-bold hover:border-sangam">★ {jb.title}</Link></li>)}
      </ul>
    </section>
  );
}
