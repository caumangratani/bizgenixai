import { Fraunces, Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import './premium.css';

const fraunces = Fraunces({ weight: '600', subsets: ['latin'], variable: '--gx-fraunces' });
const inter = Inter({ weight: ['400', '600'], subsets: ['latin'], variable: '--gx-inter' });

export default function ClusterFrame({ children }: { children: ReactNode }) {
  return <div className={`${fraunces.variable} ${inter.variable} gx`}>{children}</div>;
}
