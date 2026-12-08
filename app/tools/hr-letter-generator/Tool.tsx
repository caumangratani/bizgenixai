'use client';

import dynamic from 'next/dynamic';

const Letters = dynamic(() => import('./Letters'), { ssr: false, loading: () => <p>Loading the letter generator…</p> });

export default function Tool() {
  return (
    <div className="kit" data-clarity-mask="true">
      <Letters />
    </div>
  );
}
