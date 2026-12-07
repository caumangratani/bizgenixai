'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { CURRENCIES, type CurrencyCode } from '@/app/tools/_kit/lib/format';

type Prefs = { currency: CurrencyCode; setCurrency: (c: CurrencyCode) => void };
const Ctx = createContext<Prefs>({ currency: 'INR', setCurrency: () => {} });

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>('INR');
  useEffect(() => {
    try {
      const saved = localStorage.getItem('tk_currency') as CurrencyCode | null;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reads a browser-only value after hydration, on purpose
      if (saved && CURRENCIES.some((c) => c.code === saved)) setCurrencyState(saved);
    } catch {}
  }, []);
  const setCurrency = (c: CurrencyCode) => {
    setCurrencyState(c);
    try { localStorage.setItem('tk_currency', c); } catch {}
  };
  return <Ctx.Provider value={{ currency, setCurrency }}>{children}</Ctx.Provider>;
}
export const usePrefs = () => useContext(Ctx);

export function CurrencySwitch() {
  const { currency, setCurrency } = usePrefs();
  return (
    <label className="flex items-center gap-2 text-sm text-muted">
      <span className="hidden sm:inline">Currency</span>
      <select
        aria-label="Currency"
        className="rounded-lg border border-line bg-white px-2 py-1.5 text-sm text-ink"
        value={currency}
        onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
      >
        {CURRENCIES.map((c) => (
          <option key={c.code} value={c.code}>{c.label}</option>
        ))}
      </select>
    </label>
  );
}
