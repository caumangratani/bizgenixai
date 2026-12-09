// UPI payment link and QR. The QR library loads only when a QR is actually drawn.

export type UpiInput = {
  /** VPA, the part before and after @. Required. */
  pa: string;
  /** Payee name. Required. */
  pn: string;
  /** Amount in rupees. Omit for a static QR. */
  am?: number;
  /** Transaction note. */
  tn?: string;
};

/** `upi://pay?pa=&pn=&am=&cu=INR&tn=` — pa and pn are mandatory; a static QR omits am. */
export function upiPayUrl(input: UpiInput): string {
  const pa = input.pa.trim();
  const pn = input.pn.trim();
  if (!pa || !pn) throw new Error('UPI needs a VPA and a payee name.');
  const parts = [`pa=${encodeURIComponent(pa)}`, `pn=${encodeURIComponent(pn)}`];
  if (input.am != null && input.am > 0) parts.push(`am=${input.am.toFixed(2)}`);
  parts.push('cu=INR');
  if (input.tn?.trim()) parts.push(`tn=${encodeURIComponent(input.tn.trim())}`);
  return `upi://pay?${parts.join('&')}`;
}

type QrModule = {
  toString(text: string, opts: { type: 'svg'; margin?: number; errorCorrectionLevel?: 'M' | 'L' | 'Q' | 'H' }): Promise<string>;
  toBuffer(text: string, opts: { type: 'png'; margin?: number; width?: number; errorCorrectionLevel?: 'M' }): Promise<Uint8Array>;
};

async function qrLib(): Promise<QrModule> {
  const mod = await import('qrcode');
  return (mod.default ?? mod) as QrModule;
}

export async function upiQrSvg(payload: string): Promise<string> {
  const qr = await qrLib();
  return qr.toString(payload, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' });
}

export async function upiQrPng(payload: string): Promise<Uint8Array> {
  const qr = await qrLib();
  const buf = await qr.toBuffer(payload, { type: 'png', margin: 1, width: 280, errorCorrectionLevel: 'M' });
  return buf instanceof Uint8Array ? buf : new Uint8Array(buf);
}

/** Same QR helpers for any payload, including a wa.me link. */
export const qrSvg = upiQrSvg;
export const qrPng = upiQrPng;
