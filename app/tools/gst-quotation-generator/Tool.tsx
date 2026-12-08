'use client';

import dynamic from 'next/dynamic';

const Maker = dynamic(() => import('../gst-invoice-generator/Maker'), { ssr: false, loading: () => <p>Loading the quotation maker…</p> });

export default function Tool() {
  return (
    <div className="kit" data-clarity-mask="true">
      <Maker page="quote" />
    </div>
  );
}
