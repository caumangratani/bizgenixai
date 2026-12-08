import { Fraunces, Inter } from 'next/font/google';

const fraunces = Fraunces({ subsets: ['latin'], weight: '600', variable: '--ff', display: 'swap' });
const inter = Inter({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--fi', display: 'swap' });

export const docFontClass = `${fraunces.variable} ${inter.variable} doc-page`;
