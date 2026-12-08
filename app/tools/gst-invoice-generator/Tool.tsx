'use client';

import dynamic from 'next/dynamic';

const Maker = dynamic(() => import('./Maker'), { ssr: false, loading: () => <p>Loading the invoice maker…</p> });

export default function Tool() {
  return (
    <div className="kit" data-clarity-mask="true">
      <Maker page="invoice" />
    </div>
  );
}
