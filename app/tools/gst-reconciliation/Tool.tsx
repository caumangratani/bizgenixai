'use client';
import dynamic from 'next/dynamic';
import KitRoot from '../_kit/KitRoot';

// Loaded in the browser only: the tool reads files that exist only on the visitor's device.
const GstReconciliation = dynamic(() => import('./GstReconciliation'), { ssr: false, loading: () => <p className="text-muted">Loading the tool…</p> });

export default function Tool() {
  return <KitRoot><div data-clarity-mask="true"><GstReconciliation /></div></KitRoot>;
}
