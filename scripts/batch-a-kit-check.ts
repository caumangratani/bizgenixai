// Shared kit: amount in words, device store, zip, UPI link, iCalendar folding, a small PDF.
import { amountInWords } from '../app/tools/_kit/lib/format';
import { createJsonStore, IDB_BYTES, memoryStorage } from '../app/tools/_kit/lib/store';
import { zipStore } from '../app/tools/_kit/lib/gstreco/xlsx';
import { upiPayUrl, upiQrPng } from '../app/tools/_kit/lib/qr';
import { buildIcs, foldIcsLine } from '../app/tools/_kit/lib/ics';
import { buildLetterPdf } from '../app/tools/_kit/lib/pdf';
import { maskSensitive } from '../app/tools/_kit/lib/mask';

let failed = 0;
function check(name: string, ok: boolean, detail = '') {
  if (ok) console.log(`ok  ${name}`);
  else { failed += 1; console.error(`FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
}

check('one lakh', amountInWords(100_000, 'INR') === 'Rupees One Lakh Only');
check('one crore', amountInWords(10_000_000, 'INR') === 'Rupees One Crore Only');
check('paise', amountInWords(1.5, 'INR') === 'Rupees One and Fifty Paise Only', amountInWords(1.5, 'INR'));
check('twelve lakh thirty four thousand', amountInWords(1_234_567, 'INR').includes('Lakh') && amountInWords(1_234_567, 'INR').includes('Thousand'));

const storage = memoryStorage();
const store = createJsonStore<{ name: string }>({ prefix: 'bgx-demo-', version: 1, storage });
store.save({ name: 'Shree' });
check('store round trip', store.load()?.name === 'Shree');
const exported = store.exportJson();
store.clear();
check('store clear', store.load() == null);
check('store import', store.importJson(exported).name === 'Shree' && store.load()?.name === 'Shree');
check('indexeddb threshold is 2 MB', IDB_BYTES === 2 * 1024 * 1024);

const zip = zipStore([
  { name: 'a.txt', data: new TextEncoder().encode('hello') },
  { name: 'nested/b.txt', data: new TextEncoder().encode('world') },
]);
const zipText = Buffer.from(zip).toString('latin1');
check('zip header', zip[0] === 0x50 && zip[1] === 0x4b);
check('zip contains both names', zipText.includes('a.txt') && zipText.includes('nested/b.txt'));

const upi = upiPayUrl({ pa: 'shop@upi', pn: 'Shree Fasteners', am: 1500, tn: 'Bill 12' });
check('upi link', upi.startsWith('upi://pay?') && upi.includes('pa=shop%40upi') && upi.includes('pn=Shree%20Fasteners') && upi.includes('am=1500.00') && upi.includes('cu=INR'));
const png = await upiQrPng(upi);
check('upi qr png', png[0] === 0x89 && png[1] === 0x50);

const long = foldIcsLine(`DESCRIPTION:${'A'.repeat(120)}`);
check('ics fold inserts a continuation', long.includes('\r\n ') && long.split('\r\n').every((line) => new TextEncoder().encode(line).length <= 75));
const calendar = buildIcs([{ uid: 'demo@bizgenix.ai', start: '20261215', summary: 'Advance tax', description: 'Third instalment', alarms: [{ trigger: '-P3D', description: 'Soon' }, { trigger: '-P1D', description: 'Tomorrow' }] }]);
check('ics calendar wraps the event', calendar.startsWith('BEGIN:VCALENDAR') && calendar.includes('END:VCALENDAR') && calendar.includes('TRIGGER:-P1D'));

const pdf = await buildLetterPdf({ title: 'TDS working', subtitle: 'Sample', paragraphs: ['Nothing in this file is tax advice.'], tables: [{ headers: ['Section', 'TDS'], rows: [['194C', '350']] }], footerBrand: false });
const pdfText = Buffer.from(pdf).toString('latin1');
check('pdf header', pdfText.startsWith('%PDF'));
check('brand footer stays off', !pdfText.includes('Made with Bizgenix AI'));
const plain = await buildLetterPdf({ title: 'TDS working', footerBrand: false });
const branded = await buildLetterPdf({ title: 'TDS working', footerBrand: true });
check('brand footer can be turned on', branded.length > plain.length, `${branded.length} vs ${plain.length}`);

check('mask pan and name', maskSensitive('Payee Mehta PAN AAAPA1234A', ['Mehta']).includes('[CUSTOMER]') && maskSensitive('Payee Mehta PAN AAAPA1234A', ['Mehta']).includes('[PAN]'));

if (failed) {
  console.error(`\n${failed} failed`);
  process.exit(1);
}
console.log('\nall kit checks passed');
