import { Fraunces, Inter } from 'next/font/google';
import './design.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-inter',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: '600',
  display: 'swap',
  variable: '--font-fraunces',
});

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${inter.variable} ${fraunces.variable} toolsDesign`}>{children}</div>;
}
