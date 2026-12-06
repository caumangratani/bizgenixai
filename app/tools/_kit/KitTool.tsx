'use client';
import dynamic from 'next/dynamic';
import KitRoot from './KitRoot';
import { CurrencySwitch } from './components/Prefs';

// Client-side map from a /tools slug to the toolkit component that runs it. Loaded in the browser only,
// because the tools read files and local settings that exist only there.
const loading = () => <p className="text-muted">Loading the tool…</p>;
const MAP: Record<string, { C: React.ComponentType; currency?: boolean }> = {
  'six-leak-check': { C: dynamic(() => import('./components/LeakCheck'), { ssr: false, loading }) },
  'should-ai-do-this-job': { C: dynamic(() => import('./components/ShouldAi'), { ssr: false, loading }) },
  'receivables-aging': { C: dynamic(() => import('./components/tools/Ledger').then(m => m.ReceivablesAging), { ssr: false, loading }), currency: true },
  'payment-follow-up-call-list': { C: dynamic(() => import('./components/tools/Ledger').then(m => m.ChaseList), { ssr: false, loading }), currency: true },
  'late-payment-interest': { C: dynamic(() => import('./components/tools/Calcs').then(m => m.LateInterest), { ssr: false, loading }), currency: true },
  'gst-calculator': { C: dynamic(() => import('./components/tools/Calcs').then(m => m.GstCalc), { ssr: false, loading }), currency: true },
  'speed-to-lead-calculator': { C: dynamic(() => import('./components/tools/Calcs').then(m => m.SpeedToLead), { ssr: false, loading }), currency: true },
  'manual-hours-cost-calculator': { C: dynamic(() => import('./components/tools/Calcs').then(m => m.ManualHours), { ssr: false, loading }), currency: true },
  'margin-markup-calculator': { C: dynamic(() => import('./components/tools/Calcs').then(m => m.MarginMarkup), { ssr: false, loading }), currency: true },
  'break-even-calculator': { C: dynamic(() => import('./components/tools/Calcs').then(m => m.BreakEven), { ssr: false, loading }), currency: true },
};

export default function KitTool({ slug }: { slug: string }) {
  const entry = MAP[slug];
  if (!entry) return null;
  const C = entry.C;
  return <KitRoot>
    {entry.currency && <div className="mb-3 flex justify-end"><CurrencySwitch /></div>}
    <div data-clarity-mask="true"><C /></div>
  </KitRoot>;
}
