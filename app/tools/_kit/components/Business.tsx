'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { EMPTY_BIZ, bizLine, type Biz } from '@/app/tools/_kit/lib/blanks';

const KEY = 'tk.biz.v1';
const Ctx = createContext<{ biz: Biz; setBiz: (b: Biz) => void }>({ biz: EMPTY_BIZ, setBiz: () => {} });
export const useBiz = () => useContext(Ctx);

export function BizProvider({ children }: { children: React.ReactNode }) {
  const [biz, set] = useState<Biz>(EMPTY_BIZ);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads a browser-only value after hydration, on purpose
    try { const s = localStorage.getItem(KEY); if (s) set({ ...EMPTY_BIZ, ...JSON.parse(s) }); } catch {}
  }, []);
  const setBiz = (b: Biz) => { set(b); try { localStorage.setItem(KEY, JSON.stringify(b)); } catch {} };
  return <Ctx.Provider value={{ biz, setBiz }}>{children}</Ctx.Provider>;
}

const FIELDS: { k: keyof Biz; label: string; ph: string }[] = [
  { k: 'name', label: 'Business name', ph: 'Shree Traders' },
  { k: 'sells', label: 'What you sell, and to whom', ph: 'packaging material to hotels and restaurants' },
  { k: 'place', label: 'City and country', ph: 'Ahmedabad, India' },
  { k: 'tone', label: 'How you talk to customers', ph: 'polite, short, a little warm' },
];

export function BizCard({ compact = false }: { compact?: boolean }) {
  const { biz, setBiz } = useBiz();
  const filled = !!bizLine(biz);
  const [open, setOpen] = useState(!compact);
  return (
    <section className="rounded-2xl border-2 border-gold bg-[#FFFBEC] p-4 sm:p-5" data-testid="biz-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="kicker !text-[#7A5E00]">Do this once</p>
          <h2 className="text-lg font-bold">{filled ? 'Every prompt now knows your business' : 'Tell it about your business. Every prompt fills itself in.'}</h2>
        </div>
        {compact && <button type="button" className="btn-ghost !py-2" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Hide' : filled ? 'Edit' : 'Fill in (30 seconds)'}</button>}
      </div>
      {open && (
        <>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <label key={f.k} className="block">
                <span className="label">{f.label}</span>
                <input className="input" value={biz[f.k]} placeholder={f.ph} maxLength={120} onChange={(e) => setBiz({ ...biz, [f.k]: e.target.value })} data-testid={`biz-${f.k}`} />
              </label>
            ))}
          </div>
          <p className="hint mt-2">Saved only in this browser. We never see it. {filled && <button type="button" className="underline" onClick={() => setBiz(EMPTY_BIZ)}>Clear</button>}</p>
        </>
      )}
    </section>
  );
}
