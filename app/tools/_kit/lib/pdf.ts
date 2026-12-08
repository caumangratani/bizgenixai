// A4 PDF letterhead. pdf-lib loads only when a download runs.
// Text uses subset Inter, which includes ₹. Gujarati and Hindi names do not shape in pdf-lib:
// those documents should use the browser's Print / Save as PDF instead.
// The "Made with Bizgenix AI" footer is off unless footerBrand is set.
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

export type PdfTable = { title?: string; headers: string[]; rows: string[][] };
export type PdfSpec = {
  title: string;
  subtitle?: string;
  meta?: string[];
  paragraphs?: string[];
  tables?: PdfTable[];
  logoPng?: Uint8Array;
  signaturePng?: Uint8Array;
  signatureLabel?: string;
  /** Off by default. */
  footerBrand?: boolean;
  footerNote?: string;
};

type Font = { widthOfTextAtSize(text: string, size: number): number };

const A4: [number, number] = [595.28, 841.89];
const M = 48;

function wrap(text: string, font: Font, size: number, max: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (!words.length) return [''];
  const lines: string[] = [];
  let cur = '';
  for (const word of words) {
    const next = cur ? `${cur} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) <= max) cur = next;
    else {
      if (cur) lines.push(cur);
      cur = word;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

export async function buildLetterPdf(spec: PdfSpec): Promise<Uint8Array> {
  const pdf = await import('pdf-lib');
  const { PDFDocument, rgb } = pdf;
  const doc = await PDFDocument.create();
  const embedded = await embedInter(doc);
  const font = embedded.font;
  const bold = embedded.bold;
  const forest = rgb(30 / 255, 97 / 255, 56 / 255);
  const gold = rgb(200 / 255, 134 / 255, 42 / 255);
  const ink = rgb(0.12, 0.16, 0.15);
  const muted = rgb(0.35, 0.42, 0.38);
  const headerBg = rgb(244 / 255, 247 / 255, 245 / 255);
  const logo = spec.logoPng ? await doc.embedPng(spec.logoPng) : null;
  const signature = spec.signaturePng ? await doc.embedPng(spec.signaturePng) : null;

  let page = doc.addPage(A4);
  let y = page.getHeight() - M;

  const newPage = () => {
    page = doc.addPage(A4);
    y = page.getHeight() - M;
    page.drawText(spec.title, { x: M, y, size: 12, font: bold, color: forest });
    y -= 8;
    page.drawLine({ start: { x: M, y }, end: { x: page.getWidth() - M, y }, thickness: 1, color: gold });
    y -= 18;
  };

  const need = (h: number) => {
    if (y - h < M + 28) newPage();
  };

  if (logo) {
    const scale = Math.min(120 / logo.width, 42 / logo.height, 1);
    const w = logo.width * scale;
    const h = logo.height * scale;
    page.drawImage(logo, { x: M, y: y - h + 8, width: w, height: h });
    y -= h + 8;
  }

  page.drawText(spec.title, { x: M, y, size: 16, font: bold, color: forest });
  y -= 6;
  page.drawLine({ start: { x: M, y }, end: { x: M + 72, y }, thickness: 2, color: gold });
  y -= 16;
  if (spec.subtitle) {
    for (const line of wrap(spec.subtitle, font, 10, page.getWidth() - M * 2)) {
      page.drawText(line, { x: M, y, size: 10, font, color: muted });
      y -= 13;
    }
  }
  for (const line of spec.meta ?? []) {
    page.drawText(line, { x: M, y, size: 9, font, color: ink });
    y -= 12;
  }
  y -= 6;

  const writeParagraphs = () => {
    for (const para of spec.paragraphs ?? []) {
      const lines = wrap(para, font, 10, page.getWidth() - M * 2);
      need(lines.length * 13 + 6);
      for (const line of lines) {
        page.drawText(line, { x: M, y, size: 10, font, color: ink });
        y -= 13;
      }
      y -= 6;
    }
  };
  writeParagraphs();

  const drawTable = (table: PdfTable) => {
    if (table.title) {
      need(18);
      page.drawText(table.title, { x: M, y, size: 11, font: bold, color: forest });
      y -= 16;
    }
    const cols = table.headers.length || 1;
    const width = page.getWidth() - M * 2;
    const colW = width / cols;
    const headerLines = table.headers.map((h) => wrap(h, bold, 8, colW - 8));
    const headerH = Math.max(16, ...headerLines.map((ls) => ls.length * 10 + 6));

    const drawHeader = () => {
      need(headerH + 4);
      page.drawRectangle({ x: M, y: y - headerH + 10, width, height: headerH, color: headerBg });
      table.headers.forEach((_, i) => {
        let ly = y;
        for (const line of headerLines[i]) {
          page.drawText(line, { x: M + i * colW + 4, y: ly, size: 8, font: bold, color: forest });
          ly -= 10;
        }
      });
      y -= headerH;
    };
    drawHeader();

    for (const row of table.rows) {
      const cellLines = row.map((cell) => wrap(String(cell ?? ''), font, 8, colW - 8));
      const rowH = Math.max(14, ...cellLines.map((ls) => ls.length * 10 + 4));
      if (y - rowH < M + 28) {
        newPage();
        drawHeader();
      }
      row.forEach((_, i) => {
        let ly = y;
        for (const line of cellLines[i] ?? ['']) {
          page.drawText(line, { x: M + i * colW + 4, y: ly, size: 8, font, color: ink });
          ly -= 10;
        }
      });
      y -= rowH;
    }
    y -= 10;
  };

  for (const table of spec.tables ?? []) drawTable(table);

  if (signature) {
    need(70);
    const scale = Math.min(140 / signature.width, 48 / signature.height, 1);
    const w = signature.width * scale;
    const h = signature.height * scale;
    page.drawImage(signature, { x: M, y: y - h, width: w, height: h });
    y -= h + 4;
    page.drawText(spec.signatureLabel || 'Authorised signatory', { x: M, y, size: 8, font, color: muted });
    y -= 14;
  }

  if (spec.footerNote) {
    const lines = wrap(spec.footerNote, font, 8, page.getWidth() - M * 2);
    need(lines.length * 11 + 4);
    for (const line of lines) {
      page.drawText(line, { x: M, y, size: 8, font, color: muted });
      y -= 11;
    }
  }

  const pages = doc.getPages();
  pages.forEach((p, i) => {
    const label = `Page ${i + 1} of ${pages.length}`;
    const brand = spec.footerBrand ? 'Made with Bizgenix AI' : '';
    p.drawText(label, { x: p.getWidth() - M - font.widthOfTextAtSize(label, 8), y: 28, size: 8, font, color: muted });
    if (brand) p.drawText(brand, { x: M, y: 28, size: 8, font, color: muted });
  });

  return doc.save();
}
