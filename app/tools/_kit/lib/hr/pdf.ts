import type { Firm } from '../company';
import type { LetterFields } from './letters';
import { renderLetter } from './letters';
import { rasterLogo } from '../invoice/pdf';
import { embedInter } from '../pdfFonts';

export async function buildLetterPdf(fields: LetterFields, firm: Firm): Promise<Uint8Array> {
  const pdf = await import('pdf-lib');
  const { PDFDocument, rgb } = pdf;
  const { blocks, title } = renderLetter(fields);
  const doc = await PDFDocument.create();
  const embedded = await embedInter(doc);
  const font = embedded.font;
  const bold = embedded.bold;
  const forest = rgb(30 / 255, 97 / 255, 56 / 255);
  const gold = rgb(200 / 255, 134 / 255, 42 / 255);
  const ink = rgb(0.12, 0.16, 0.15);
  const muted = rgb(0.29, 0.36, 0.33);
  const W = 595.28;
  const H = 841.89;
  const M = 48;
  let page = doc.addPage([W, H]);
  let y = H - M;
  const logo = await rasterLogo(firm.logo);
  const signature = await rasterLogo(firm.signature || '');
  const logoImg = logo ? (logo.kind === 'jpg' ? await doc.embedJpg(logo.bytes) : await doc.embedPng(logo.bytes)) : null;
  const signImg = signature ? (signature.kind === 'jpg' ? await doc.embedJpg(signature.bytes) : await doc.embedPng(signature.bytes)) : null;

  const wrap = (text: string, size: number, max: number, face = font) => {
    const words = text.split(/\s+/).filter(Boolean);
    if (!words.length) return [''];
    const lines: string[] = [];
    let cur = '';
    for (const word of words) {
      const next = cur ? `${cur} ${word}` : word;
      if (face.widthOfTextAtSize(next, size) <= max) cur = next;
      else { if (cur) lines.push(cur); cur = word; }
    }
    if (cur) lines.push(cur);
    return lines;
  };

  const header = () => {
    page.drawText(firm.legalName || fields.companyName || 'Letterhead', { x: M, y, size: 14, font: bold, color: forest });
    y -= 6;
    page.drawLine({ start: { x: M, y }, end: { x: M + 72, y }, thickness: 2.5, color: gold });
    y -= 14;
    if (fields.companyAddress) {
      page.drawText(fields.companyAddress, { x: M, y, size: 10, font, color: muted });
      y -= 16;
    }
  };

  const need = (h: number) => {
    if (y - h < M + 28) {
      page = doc.addPage([W, H]);
      y = H - M;
      header();
    }
  };

  if (logoImg) {
    const scale = Math.min(110 / logoImg.width, 42 / logoImg.height, 1);
    page.drawImage(logoImg, { x: W - M - logoImg.width * scale, y: y - logoImg.height * scale + 8, width: logoImg.width * scale, height: logoImg.height * scale });
  }
  header();
  page.drawText(title, { x: M, y, size: 16, font: bold, color: forest });
  y -= 20;

  for (const block of blocks) {
    if (block.type === 'heading') continue;
    if (block.type === 'meta') {
      for (const [k, v] of block.rows) {
        need(14);
        page.drawText(`${k}: ${v}`, { x: M, y, size: 10.5, font, color: ink });
        y -= 14;
      }
      y -= 6;
    } else if (block.type === 'paragraph' || block.type === 'note') {
      const lines = wrap(block.text, 11, W - 2 * M, block.type === 'note' ? bold : font);
      need(lines.length * 14 + 6);
      for (const line of lines) {
        page.drawText(line, { x: M, y, size: 11, font: block.type === 'note' ? bold : font, color: ink });
        y -= 14;
      }
      y -= 4;
    } else if (block.type === 'table') {
      need(20 + block.rows.length * 16);
      const col = (W - 2 * M) / Math.max(1, block.headers.length);
      block.headers.forEach((head, i) => page.drawText(head.slice(0, 32), { x: M + i * col, y, size: 10, font: bold, color: forest }));
      y -= 14;
      for (const row of block.rows) {
        need(16);
        row.forEach((cell, i) => page.drawText(String(cell).slice(0, 42), { x: M + i * col, y, size: 10, font, color: ink }));
        y -= 14;
      }
      y -= 6;
    } else if (block.type === 'sign') {
      need(78);
      y -= 12;
      if (signImg) page.drawImage(signImg, { x: W - M - 140, y: y - 36, width: 110, height: 36 });
      page.drawText(`For ${firm.legalName || fields.companyName}`, { x: W - M - 180, y: y - 52, size: 10.5, font: bold, color: ink });
      page.drawText(block.name, { x: W - M - 180, y: y - 66, size: 10.5, font, color: ink });
      page.drawText(block.designation, { x: W - M - 180, y: y - 80, size: 10, font, color: muted });
      y -= 88;
    }
  }

  const pages = doc.getPages();
  pages.forEach((p, i) => {
    const label = `Page ${i + 1} of ${pages.length}`;
    p.drawText(label, { x: W - M - font.widthOfTextAtSize(label, 10), y: 28, size: 10, font, color: muted });
    if (firm.footerBrand) p.drawText('Made with Bizgenix AI', { x: M, y: 28, size: 10, font, color: muted });
  });
  doc.setTitle(title);
  doc.setCreator(firm.legalName || '');
  return doc.save();
}
