'use client';
import dynamic from 'next/dynamic';
import KitRoot from '../_kit/KitRoot';
import '../_kit/batch.css';

const FinanceTool = dynamic(() => import('../_kit/components/FinanceTool'), { ssr: false, loading: () => <p>Loading the calculator…</p> });

export default function Tool() {
  return <KitRoot><div data-clarity-mask="true"><FinanceTool mode="working-capital" /></div></KitRoot>;
}
