'use client';

import type { ReactNode } from 'react';
import '../batch.css';

export function BatchFrame({ children }: { children: ReactNode }) {
  return <div className="kit"><div className="ba" data-clarity-mask="true">{children}</div></div>;
}

export function StickyBar({ label, value, children }: { label: string; value: string; children?: ReactNode }) {
  return (
    <div className="ba-sticky">
      <div>
        <span className="ba-kicker">{label}</span>
        <strong style={{ display: 'block' }}>{value}</strong>
      </div>
      {children}
    </div>
  );
}
