// Self-hosted Inter (OFL). Standard PDF fonts are WinAnsi and cannot draw ₹.
// Node's file reader is loaded only outside the browser, so the client bundle does not pull in node:fs.
import type { PDFDocument, PDFFont } from 'pdf-lib';

const REGULAR = 'Inter-Regular.ttf';
const BOLD = 'Inter-Bold.ttf';

async function readFontFile(name: string): Promise<Uint8Array> {
  const load = new Function('specifier', 'return import(specifier)') as (specifier: string) => Promise<Record<string, unknown>>;
  const fs = await load('node:fs/promises') as { readFile: (path: string) => Promise<Uint8Array> };
  const path = await load('node:path') as { join: (...parts: string[]) => string };
  const bytes = await fs.readFile(path.join(process.cwd(), 'public/fonts', name));
  return bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
}

async function readFont(name: string): Promise<Uint8Array> {
  if (typeof window === 'undefined') return readFontFile(name);
  const response = await fetch(`/fonts/${name}`);
  if (!response.ok) throw new Error('Could not load the document font.');
  return new Uint8Array(await response.arrayBuffer());
}

/** Subset Inter regular and bold. Call once per document, before any text is drawn. */
export async function embedInter(doc: PDFDocument): Promise<{ font: PDFFont; bold: PDFFont }> {
  const fontkit = (await import('@pdf-lib/fontkit')).default;
  doc.registerFontkit(fontkit);
  const [regular, boldBytes] = await Promise.all([readFont(REGULAR), readFont(BOLD)]);
  const font = await doc.embedFont(regular, { subset: true });
  const bold = await doc.embedFont(boldBytes, { subset: true });
  return { font, bold };
}
