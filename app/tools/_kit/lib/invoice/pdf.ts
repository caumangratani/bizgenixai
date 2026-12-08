// Invoice PDF. pdf-lib is imported by the caller only when the visitor clicks Download.
import { amountInWords } from '../format';
import type { Firm } from '../company';
import { stateName } from '../gst';
import { upiPayUrl, upiQrPng } from '../qr';
import { formatMoney, type Draft } from './draft';
import type { DocTotals } from './types';

type RGB = { r: number; g: number; b: number };

function hex(value: string): RGB {
  const m = value.trim().replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(m)) return { r: 30 / 255, g: 97 / 255, b: 56 / 255 };
  return { r: parseInt(m.slice(0, 2), 16) / 255, g: parseInt(m.slice(2, 4), 16) / 255, b: parseInt(m.slice(4, 6), 16) / 255 };
}

export async function dataUrlBytes(dataUrl: string): Promise<{ bytes: Uint8Array; kind: 'png' | 'jpg' } | null> {
  if (!dataUrl.startsWith('data:image/')) return null;
  const kind = dataUrl.startsWith('data:image/jpeg') || dataUrl.startsWith('data:image/jpg') ? 'jpg' : 'png';
  const comma = dataUrl.indexOf(',');
  if (comma < 0) return null;
  if (typeof atob !== 'function') return null;
  const bin = atob(dataUrl.slice(comma + 1));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return { bytes, kind };
}

/** Rasterise an SVG data URL in the browser so the PDF can embed it. */
export async function rasterLogo(dataUrl: string): Promise<{ bytes: Uint8Array; kind: 'png' | 'jpg' } | null> {
  if (!dataUrl) return null;
  if (!dataUrl.startsWith('data:image/svg')) return dataUrlBytes(dataUrl);
  if (typeof document === 'undefined') return null;
  const img = new Image();
  const loaded = new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('Could not read the SVG logo.'));
  });
  img.src = dataUrl;
  await loaded;
  const scale = Math.min(1, 600 / Math.max(img.width || 600, img.height || 200));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round((img.width || 600) * scale));
  canvas.height = Math.max(1, Math.round((img.height || 200) * scale));
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return dataUrlBytes(canvas.toDataURL('image/png'));
}

export async function buildInvoicePdf(draft: Draft, firm: Firm, totals: DocTotals): Promise<Uint8Array> {
  const pdf = await import('pdf-lib');
  const { PDFDocument, StandardFonts, rgb } = pdf;
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const accent = hex(draft.accent);
  const forest = rgb(accent.r, accent.g, accent.b);
  const ink = rgb(0.12, 0.16, 0.15);
  const muted = rgb(0.29, 0.36, 0.33);
  const line = rgb(0.89, 0.89, 0.86);
  const paper = draft.paper === 'a5' ? ([419.53, 595.28] as [number, number]) : ([595.28, 841.89] as [number, number]);
  const [W, H] = paper;
  const M = draft.paper === 'a5' ? 28 : 36;
  const body = draft.paper === 'a5' ? 9.5 : 10;

  const logo = await rasterLogo(firm.logo);
  const signature = await rasterLogo(firm.signature);
  const seal = await rasterLogo(firm.seal);
  const logoImg = logo ? (logo.kind === 'jpg' ? await doc.embedJpg(logo.bytes) : await doc.embedPng(logo.bytes)) : null;
  const signImg = signature ? (signature.kind === 'jpg' ? await doc.embedJpg(signature.bytes) : await doc.embedPng(signature.bytes)) : null;
  const sealImg = seal ? (seal.kind === 'jpg' ? await doc.embedJpg(seal.bytes) : await doc.embedPng(seal.bytes)) : null;

  let qrImg: Awaited<ReturnType<typeof doc.embedPng>> | null = null;
  if (draft.showQr && firm.upi && firm.legalName && totals.payable > 0 && totals.currency === 'INR') {
    try {
      const url = upiPayUrl({ pa: firm.upi, pn: firm.tradeName || firm.legalName, am: totals.payable, tn: draft.number || totals.title });
      const png = await upiQrPng(url);
      qrImg = await doc.embedPng(png);
    } catch { /* a bad VPA should not block the PDF */ }
  }

  let page = doc.addPage(paper);
  let y = H - M;

  const wrap = (text: string, size: number, max: number, face = font) => {
    const words = text.split(/\s+/).filter(Boolean);
    if (!words.length) return [''];
    const lines: string[] = [];
    let cur = '';
    for (const word of words) {
      const next = cur ? `${cur} ${word}` : word;
      if (face.widthOfTextAtSize(next, size) <= max) cur = next;
      else {
        if (cur) lines.push(cur);
        cur = word;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  };

  const newPage = () => {
    page = doc.addPage(paper);
    y = H - M;
    page.drawRectangle({ x: 0, y: H - 8, width: W, height: 8, color: forest });
    page.drawText(`${firm.legalName || 'Invoice'}  ·  ${totals.title} continued`, { x: M, y: y - 4, size: body, font: bold, color: forest });
    y -= 22;
  };
  const need = (h: number) => { if (y - h < M + 36) newPage(); };

  page.drawRectangle({ x: 0, y: H - 10, width: W, height: 10, color: forest });
  y -= 8;

  if (logoImg && draft.logoAlign === 'center') {
    const scale = Math.min(120 / logoImg.width, 42 / logoImg.height, 1);
    const w = logoImg.width * scale;
    const h = logoImg.height * scale;
    page.drawImage(logoImg, { x: (W - w) / 2, y: y - h, width: w, height: h });
    y -= h + 8;
  } else if (logoImg) {
    const scale = Math.min(110 / logoImg.width, 46 / logoImg.height, 1);
    const w = logoImg.width * scale;
    const h = logoImg.height * scale;
    page.drawImage(logoImg, { x: M, y: y - h, width: w, height: h });
  }

  const title = totals.title.toUpperCase();
  page.drawText(title, { x: W - M - bold.widthOfTextAtSize(title, 14), y: y - 2, size: 14, font: bold, color: forest });
  if (draft.copy) page.drawText(draft.copy, { x: W - M - font.widthOfTextAtSize(draft.copy, 10), y: y - 16, size: 10, font, color: muted });
  y -= logoImg && draft.logoAlign === 'left' ? 52 : 28;

  page.drawText(firm.legalName || 'Your business', { x: M, y, size: 13, font: bold, color: ink });
  y -= 14;
  const sellerBits = [firm.address, [firm.gstin && `GSTIN ${firm.gstin}`, stateName(firm.state)].filter(Boolean).join('  ·  '), [firm.phone, firm.email].filter(Boolean).join('  ·  ')].filter(Boolean);
  for (const bit of sellerBits) {
    for (const row of wrap(bit, body, W - 2 * M)) {
      page.drawText(row, { x: M, y, size: body, font, color: muted });
      y -= body + 2;
    }
  }
  y -= 6;

  const boxH = 72;
  need(boxH + 8);
  page.drawRectangle({ x: M, y: y - boxH, width: (W - 2 * M) * 0.62, height: boxH, color: rgb(244 / 255, 247 / 255, 245 / 255) });
  page.drawText(draft.mode === 'quote' ? 'Prepared for' : 'Bill to', { x: M + 8, y: y - 14, size: 10, font: bold, color: forest });
  page.drawText(draft.buyerName || 'Customer', { x: M + 8, y: y - 28, size: 11, font: bold, color: ink });
  let by = y - 42;
  for (const row of wrap(draft.buyerAddress || '', body, (W - 2 * M) * 0.58).slice(0, 2)) {
    page.drawText(row, { x: M + 8, y: by, size: 9.5, font, color: muted });
    by -= 12;
  }
  const buyerMeta = [draft.buyerGstin && `GSTIN ${draft.buyerGstin}`, draft.placeOfSupply && `Place of supply: ${stateName(draft.placeOfSupply) || draft.country || draft.placeOfSupply}`].filter(Boolean).join('  ·  ');
  if (buyerMeta) page.drawText(buyerMeta, { x: M + 8, y: y - boxH + 10, size: 10, font, color: muted });

  const metaX = M + (W - 2 * M) * 0.66;
  const meta: [string, string][] = [
    [draft.mode === 'quote' ? 'Quote no.' : 'Number', draft.number || '—'],
    ['Date', draft.date || '—'],
    [draft.mode === 'quote' ? 'Valid until' : 'Due', draft.due || '—'],
  ];
  if (draft.reference) meta.push(['Reference', draft.reference]);
  let my = y - 4;
  for (const [k, v] of meta) {
    page.drawText(k, { x: metaX, y: my, size: 10, font, color: muted });
    page.drawText(v, { x: metaX, y: my - 11, size: 10, font: bold, color: ink });
    my -= 24;
  }
  y -= boxH + 16;

  const cols = [
    { h: '#', w: 22 },
    { h: 'Description', w: 0 },
    { h: 'HSN/SAC', w: 62 },
    { h: 'Qty', w: 54 },
    { h: 'Rate', w: 58 },
    { h: totals.showTax ? 'GST' : '', w: totals.showTax ? 40 : 0 },
    { h: 'Amount', w: 68 },
  ].filter((col) => col.h);
  const tableW = W - 2 * M;
  const fixed = cols.reduce((s, c) => s + (c.h === 'Description' ? 0 : c.w), 0);
  const descW = tableW - fixed;

  const drawHead = () => {
    page.drawRectangle({ x: M, y: y - 14, width: tableW, height: 18, color: forest });
    let x = M;
    for (const col of cols) {
      const w = col.h === 'Description' ? descW : col.w;
      const textX = col.h === 'Description' || col.h === '#' ? x + 4 : x + w - 4 - bold.widthOfTextAtSize(col.h, 10);
      page.drawText(col.h, { x: textX, y: y - 10, size: 10, font: bold, color: rgb(1, 1, 1) });
      x += w;
    }
    y -= 22;
  };
  drawHead();

  totals.lines.forEach((item, index) => {
    if (!item.description && !item.taxable) return;
    const desc = wrap(item.description || '—', body, descW - 8);
    const h = Math.max(1, desc.length) * (body + 2) + 6;
    if (y - h < M + 80) { newPage(); drawHead(); }
    let x = M;
    const cells: { text: string; w: number; right?: boolean; lines?: string[] }[] = [
      { text: String(index + 1), w: 22 },
      { text: '', w: descW, lines: desc },
      { text: item.hsn, w: 62 },
      { text: `${item.qty} ${item.unit}`, w: 54, right: true },
      { text: formatMoney(item.rate, totals.currency), w: 58, right: true },
    ];
    if (totals.showTax) cells.push({ text: item.rateLabel, w: 40, right: true });
    cells.push({ text: formatMoney(item.taxable, totals.currency), w: 68, right: true });
    cells.forEach((cell) => {
      if (cell.lines) cell.lines.forEach((row, i) => page.drawText(row, { x: x + 4, y: y - i * (body + 2), size: body, font, color: ink }));
      else {
        const tx = cell.right ? x + cell.w - 4 - font.widthOfTextAtSize(cell.text, body) : x + 4;
        page.drawText(cell.text, { x: tx, y, size: body, font, color: ink });
      }
      x += cell.w;
    });
    y -= h;
    page.drawLine({ start: { x: M, y: y + 4 }, end: { x: W - M, y: y + 4 }, thickness: 0.4, color: line });
  });

  y -= 8;
  const totalsBlock: [string, string][] = [['Taxable value', formatMoney(totals.taxable, totals.currency)]];
  if (totals.showTax && totals.intra) {
    if (totals.cgst) totalsBlock.push([`CGST`, formatMoney(totals.cgst, totals.currency)]);
    if (totals.utgst) totalsBlock.push(['UTGST', formatMoney(totals.utgst, totals.currency)]);
    if (totals.sgst) totalsBlock.push(['SGST', formatMoney(totals.sgst, totals.currency)]);
  } else if (totals.showTax && totals.igst) totalsBlock.push(['IGST', formatMoney(totals.igst, totals.currency)]);
  if (totals.cess) totalsBlock.push(['Cess', formatMoney(totals.cess, totals.currency)]);
  if (totals.tcs) totalsBlock.push(['TCS', formatMoney(totals.tcs, totals.currency)]);
  if (draft.roundOff && Math.abs(totals.roundOff) >= 0.001) totalsBlock.push(['Round off', formatMoney(totals.roundOff, totals.currency)]);
  need(totalsBlock.length * 14 + 48);
  for (const [k, v] of totalsBlock) {
    page.drawText(k, { x: W - M - 180, y, size: body, font, color: muted });
    page.drawText(v, { x: W - M - bold.widthOfTextAtSize(v, body), y, size: body, font, color: ink });
    y -= 14;
  }
  const pay = formatMoney(totals.payable, totals.currency);
  page.drawText('Total', { x: W - M - 180, y, size: 12, font: bold, color: forest });
  page.drawText(pay, { x: W - M - bold.widthOfTextAtSize(pay, 12), y, size: 12, font: bold, color: forest });
  page.drawLine({ start: { x: W - M - bold.widthOfTextAtSize(pay, 12), y: y - 3 }, end: { x: W - M, y: y - 3 }, thickness: 2, color: rgb(200 / 255, 134 / 255, 42 / 255) });
  y -= 20;
  for (const row of wrap(`Amount in words: ${amountInWords(totals.payable, totals.currency)}`, body, W - 2 * M, bold)) {
    need(14);
    page.drawText(row, { x: M, y, size: body, font: bold, color: ink });
    y -= 13;
  }
  if (totals.endorsement) {
    y -= 4;
    for (const row of wrap(totals.endorsement, 10, W - 2 * M, bold)) {
      need(12);
      page.drawText(row, { x: M, y, size: 10, font: bold, color: ink });
      y -= 11;
    }
  }
  if (totals.reverseCharge) {
    need(14);
    page.drawText('Tax payable on reverse charge: Yes', { x: M, y, size: body, font: bold, color: ink });
    y -= 14;
  }

  if (totals.showTax && totals.hsn.length) {
    y -= 6;
    need(36);
    page.drawText('Tax summary by HSN', { x: M, y, size: 10, font: bold, color: forest });
    y -= 14;
    for (const row of totals.hsn) {
      need(12);
      const text = `${row.hsn}  ${row.rateLabel}  Taxable ${formatMoney(row.taxable, totals.currency)}  CGST ${formatMoney(row.cgst, totals.currency)}  SGST ${formatMoney(row.sgst, totals.currency)}  IGST ${formatMoney(row.igst, totals.currency)}`;
      page.drawText(text, { x: M, y, size: 10, font, color: muted });
      y -= 11;
    }
  }

  const bank = [firm.accountName && `Account name: ${firm.accountName}`, firm.bankName && `Bank: ${firm.bankName}`, firm.accountNumber && `A/c ${firm.accountNumber}`, firm.ifsc && `IFSC ${firm.ifsc}`, firm.branch && firm.branch, firm.upi && `UPI ${firm.upi}`].filter(Boolean) as string[];
  if (bank.length || qrImg) {
    y -= 8;
    need(qrImg ? 96 : 48);
    page.drawText('Payment', { x: M, y, size: 10, font: bold, color: forest });
    y -= 13;
    const top = y;
    for (const row of bank) {
      page.drawText(row, { x: M, y, size: body, font, color: ink });
      y -= 12;
    }
    if (qrImg) {
      page.drawImage(qrImg, { x: W - M - 72, y: top - 72, width: 72, height: 72 });
      page.drawText('Scan to pay', { x: W - M - 72, y: top - 84, size: 10, font, color: muted });
      y = Math.min(y, top - 96);
    }
  }

  if (draft.terms || draft.notes) {
    y -= 6;
    need(28);
    page.drawText('Terms', { x: M, y, size: 10, font: bold, color: forest });
    y -= 13;
    for (const row of wrap([draft.terms, draft.notes].filter(Boolean).join(' '), body, W - 2 * M)) {
      need(12);
      page.drawText(row, { x: M, y, size: body, font, color: muted });
      y -= 12;
    }
  }

  need(70);
  y -= 8;
  const signX = W - M - 160;
  if (signImg) page.drawImage(signImg, { x: signX, y: y - 36, width: 90, height: 32 });
  if (sealImg) page.drawImage(sealImg, { x: signX + 96, y: y - 40, width: 40, height: 40 });
  if (!signImg && firm.signatoryName) {
    page.drawText(firm.signatoryName, { x: signX, y: y - 16, size: 12, font: bold, color: forest });
  }
  page.drawText(`For ${firm.legalName || ''}`.slice(0, 42), { x: signX, y: y - 48, size: body, font: bold, color: ink });
  page.drawText(firm.signatoryTitle || 'Authorised signatory', { x: signX, y: y - 62, size: 9, font, color: muted });

  const pages = doc.getPages();
  pages.forEach((p, i) => {
    const label = `Page ${i + 1} of ${pages.length}`;
    p.drawText(label, { x: W - M - font.widthOfTextAtSize(label, 10), y: 22, size: 10, font, color: muted });
    if (firm.footerBrand) p.drawText('Made with Bizgenix AI', { x: M, y: 22, size: 10, font, color: muted });
  });
  doc.setTitle(`${totals.title} ${draft.number}`.trim());
  doc.setCreator(firm.legalName || '');
  return doc.save();
}
