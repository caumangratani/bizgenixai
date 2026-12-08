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

type QrDraw = {
  toDataURL(text: string, opts: { margin?: number; width?: number; errorCorrectionLevel?: 'M' }): Promise<string>;
  toString(text: string, opts: { type: 'svg'; margin?: number; errorCorrectionLevel?: 'M' }): Promise<string>;
};

async function qrLib(): Promise<QrDraw> {
  const mod = await import('qrcode');
  return (mod.default ?? mod) as QrDraw;
}

/** Decode a PNG data URL. Shared by the browser canvas path and Node. */
export function pngBytesFromDataUrl(dataUrl: string): Uint8Array {
  const comma = dataUrl.indexOf(',');
  if (comma < 0 || !dataUrl.startsWith('data:image/png')) throw new Error('The QR image was not a PNG.');
  const b64 = dataUrl.slice(comma + 1);
  if (typeof atob !== 'function') throw new Error('This browser cannot read the QR image.');
  const bytes = Uint8Array.from(atob(b64), (char) => char.charCodeAt(0));
  if (bytes.length < 8 || bytes[0] !== 0x89 || bytes[1] !== 0x50) throw new Error('The QR image was not a PNG.');
  return bytes;
}

/** The function the invoice PDF calls. Uses toDataURL, which exists in the browser build and in Node. */
export async function qrPngFromModule(qr: QrDraw, payload: string): Promise<Uint8Array> {
  const dataUrl = await qr.toDataURL(payload, { margin: 1, width: 280, errorCorrectionLevel: 'M' });
  return pngBytesFromDataUrl(dataUrl);
}

export async function upiQrSvg(payload: string): Promise<string> {
  const qr = await qrLib();
  return qr.toString(payload, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' });
}

export async function upiQrPng(payload: string): Promise<Uint8Array> {
  return qrPngFromModule(await qrLib(), payload);
}
