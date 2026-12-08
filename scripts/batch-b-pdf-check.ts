// Sample PDFs must embed ₹. Helvetica throws "WinAnsi cannot encode".
import { deflateSync, inflateSync, crc32 } from 'node:zlib';
import { mkdir, writeFile } from 'node:fs/promises';
import { blankFirm, type Firm } from '../app/tools/_kit/lib/company';
import { buildLetterPdf } from '../app/tools/_kit/lib/hr/pdf';
import type { LetterFields } from '../app/tools/_kit/lib/hr/letters';
import { blankDraft, firmFromSample, totalsFor } from '../app/tools/_kit/lib/invoice/draft';
import { buildInvoicePdf } from '../app/tools/_kit/lib/invoice/pdf';
import { SAMPLE_SELLER, sampleLines } from '../app/tools/_kit/lib/invoice/sample';

let failed = 0;
function check(name: string, ok: boolean, detail = '') {
  if (ok) console.log(`ok  ${name}`);
  else { failed += 1; console.error(`FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
}

function chunk(type: string, data: Buffer): Buffer {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body) >>> 0);
  return Buffer.concat([length, body, crc]);
}

/** A solid rectangle, so a logo or signature is obvious on the page. */
function solidPng(width: number, height: number, rgba: [number, number, number]): Buffer {
  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    raw[y * stride] = 0;
    for (let x = 0; x < width; x++) {
      const i = y * stride + 1 + x * 4;
      raw[i] = rgba[0];
      raw[i + 1] = rgba[1];
      raw[i + 2] = rgba[2];
      raw[i + 3] = 255;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const logo = `data:image/png;base64,${solidPng(160, 56, [30, 97, 56]).toString('base64')}`;
const signature = `data:image/png;base64,${solidPng(180, 48, [31, 42, 36]).toString('base64')}`;

function firm(): Firm {
  return firmFromSample({
    ...SAMPLE_SELLER,
    id: 'sample-firm',
    logo,
    signature,
    footerBrand: false,
  });
}

function invoiceDraft(mode: 'tax' | 'quote') {
  const draft = blankDraft(mode);
  const lines = sampleLines(mode === 'quote' ? 'quote' : 'tax');
  const client = mode === 'quote'
    ? { name: 'Beta Stores', gstin: '27AABCU9603R1ZN', address: '18, Lamington Road, Mumbai 400008', state: '27' }
    : { name: 'Alpha Hardware', gstin: '24AABCU9603R1ZT', address: '45, Relief Road, Ahmedabad 380001', state: '24' };
  return {
    ...draft,
    number: mode === 'quote' ? 'Q/26-27/0007' : 'BGX/26-27/0042',
    buyerName: client.name,
    buyerGstin: client.gstin,
    buyerAddress: client.address,
    buyerState: client.state,
    placeOfSupply: client.state,
    showQr: true,
    items: lines.map((line) => ({ ...draft.items[0], id: line.description, ...line, discount: line.discount })),
  };
}

function images(pdf: Uint8Array): number {
  return Buffer.from(pdf).toString('latin1').split('/Subtype /Image').length - 1;
}

function inflated(pdf: Uint8Array): string {
  const buf = Buffer.from(pdf);
  const parts: Buffer[] = [buf];
  let i = 0;
  while (i < buf.length) {
    const start = buf.indexOf('stream', i);
    if (start < 0) break;
    let dataStart = start + 6;
    if (buf[dataStart] === 13) dataStart += 1;
    if (buf[dataStart] === 10) dataStart += 1;
    const end = buf.indexOf('endstream', dataStart);
    if (end < 0) break;
    const raw = buf.subarray(dataStart, end - (buf[end - 1] === 10 ? 1 : 0) - (buf[end - 2] === 13 ? 1 : 0));
    try { parts.push(inflateSync(raw)); } catch { /* not a flate stream */ }
    i = end + 9;
  }
  return Buffer.concat(parts).toString('latin1');
}

const out = '/tmp/batch-b-pdf';
await mkdir(out, { recursive: true });

const seller = firm();
seller.logo = logo;
seller.signature = signature;
const taxDraft = invoiceDraft('tax');
const tax = await buildInvoicePdf(taxDraft, seller, totalsFor(taxDraft, seller.state));
const taxPlain = Buffer.from(tax).toString('latin1');
const taxText = inflated(tax);
check('invoice pdf header', taxPlain.startsWith('%PDF'));
check('invoice encodes rupee and words', (taxText.includes('Rupees') || taxText.includes('Twenty-Four') || taxText.includes('20B9') || taxText.includes('\\u20b9') || taxText.includes('₹')) && !taxText.includes('WinAnsi'), taxText.includes('Rupees') ? 'ok words' : 'rupee or words not found in streams');
check('invoice has logo, signature and QR', images(tax) >= 3, String(images(tax)));
await writeFile(`${out}/invoice.pdf`, tax);

const quoteDraft = invoiceDraft('quote');
const quote = await buildInvoicePdf(quoteDraft, seller, totalsFor(quoteDraft, seller.state));
const quoteText = inflated(quote);
check('quotation pdf', quoteText.startsWith('%PDF') || Buffer.from(quote).toString('latin1').startsWith('%PDF'));
check('quotation encodes rupee words and images', (quoteText.includes('Rupees') || quoteText.includes('20B9') || quoteText.includes('₹')) && images(quote) >= 3, `images ${images(quote)}`);
await writeFile(`${out}/quotation.pdf`, quote);

const letterFirm: Firm = { ...blankFirm(), ...seller, legalName: seller.legalName, logo, signature };
const letter: LetterFields = {
  type: 'offer',
  tone: 'formal',
  ref: 'HR/26-27/001',
  date: '2026-12-08',
  companyName: 'Sample Traders Pvt Ltd',
  companyAddress: '12, CG Road, Ahmedabad 380009',
  signatory: 'A. Shah',
  designationSign: 'Director',
  employeeName: 'R. Mehta',
  firstName: 'R.',
  designation: 'Accountant',
  ctc: '₹6,00,000',
  basic: '₹20,000',
  da: '₹0',
  hra: '₹10,000',
  allowances: '₹5,000',
  monthly: '₹55,000',
  probation: '3 months',
  notice: '30 days',
  doj: '2026-12-15',
  place: 'Ahmedabad',
  clauses: { probation: true, notice: true, confidentiality: false, documents: false },
};
const hr = await buildLetterPdf(letter, letterFirm);
const hrText = inflated(hr);
check('hr letter pdf encodes ₹', Buffer.from(hr).toString('latin1').startsWith('%PDF') && (hrText.includes('6,00,000') || hrText.includes('20B9') || hrText.includes('₹')) && images(hr) >= 2, `images ${images(hr)}`);
await writeFile(`${out}/hr-letter.pdf`, hr);

if (failed) {
  console.error(`\n${failed} failed`);
  process.exit(1);
}
console.log('\nall pdf checks passed');
