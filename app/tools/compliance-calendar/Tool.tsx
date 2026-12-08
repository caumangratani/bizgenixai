'use client';
import dynamic from 'next/dynamic';
import KitRoot from '../_kit/KitRoot';
import '../_kit/batch.css';

const Calendar = dynamic(() => import('./Calendar'), { ssr: false, loading: () => <p>Loading the calendar…</p> });

export default function Tool() {
  return <KitRoot><Calendar /></KitRoot>;
}
