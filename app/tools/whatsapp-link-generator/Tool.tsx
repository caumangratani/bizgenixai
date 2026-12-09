'use client';
import dynamic from 'next/dynamic';
import KitRoot from '../_kit/KitRoot';
import '../_kit/batch.css';

const WhatsAppLinkGenerator = dynamic(() => import('./WhatsAppLinkGenerator'), { ssr: false, loading: () => <p>Loading the tool…</p> });

export default function Tool() {
  return <KitRoot><div data-clarity-mask="true"><WhatsAppLinkGenerator /></div></KitRoot>;
}
