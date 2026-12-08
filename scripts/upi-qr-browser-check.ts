// The invoice PDF calls upiQrPng. The browser build of `qrcode` has toDataURL, not toBuffer.
import { createRequire } from 'node:module';
import { deflateSync, crc32 } from 'node:zlib';
import { pngBytesFromDataUrl, qrPngFromModule, upiPayUrl, upiQrPng } from '../app/tools/_kit/lib/qr';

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

function pngFromPixels(width: number, height: number, data: Uint8ClampedArray): Buffer {
  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    raw[y * stride] = 0;
    Buffer.from(data.buffer, data.byteOffset + y * width * 4, width * 4).copy(raw, y * stride + 1);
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

/** Enough of a document for qrcode/lib/browser.js, which draws on a canvas and calls toDataURL. */
function installBrowserCanvas() {
  const canvas = {
    width: 0,
    height: 0,
    style: {} as Record<string, string>,
    _image: null as { width: number; height: number; data: Uint8ClampedArray } | null,
    getContext() {
      return {
        clearRect() { /* the library clears before drawing */ },
        createImageData(w: number, h: number) {
          return { data: new Uint8ClampedArray(w * h * 4), width: w, height: h };
        },
        putImageData(image: { width: number; height: number; data: Uint8ClampedArray }) {
          canvas._image = image;
        },
      };
    },
    toDataURL() {
      const image = canvas._image;
      if (!image) throw new Error('The browser QR canvas was not drawn.');
      const png = pngFromPixels(image.width, image.height, image.data);
      return `data:image/png;base64,${png.toString('base64')}`;
    },
  };
  const g = globalThis as { document?: { createElement: (tag: string) => typeof canvas } };
  g.document = {
    createElement(tag: string) {
      if (tag !== 'canvas') throw new Error(`Unexpected element ${tag}`);
      return canvas;
    },
  };
}

const payload = upiPayUrl({ pa: 'bizgenix@okicici', pn: 'Bizgenix AI', am: 24510, tn: 'BGX/26-27/0042' });

const nodePng = await upiQrPng(payload);
check('node toDataURL path is a PNG', nodePng[0] === 0x89 && nodePng[1] === 0x50, String(nodePng.length));

installBrowserCanvas();
const require = createRequire(import.meta.url);
const browserQr = require('qrcode/lib/browser.js') as {
  toDataURL: (text: string, opts: { margin?: number; width?: number; errorCorrectionLevel?: 'M' }) => Promise<string>;
  toBuffer?: unknown;
};
check('browser build has no toBuffer', typeof browserQr.toBuffer !== 'function');
const browserPng = await qrPngFromModule(browserQr, payload);
check('browser toDataURL path is a PNG', browserPng[0] === 0x89 && browserPng[1] === 0x50 && browserPng.length > 100, String(browserPng.length));
check('data URL decoder rejects a bad image', (() => { try { pngBytesFromDataUrl('data:text/plain,hi'); return false; } catch { return true; } })());

if (failed) {
  console.error(`\n${failed} failed`);
  process.exit(1);
}
console.log('\nall UPI QR checks passed');
