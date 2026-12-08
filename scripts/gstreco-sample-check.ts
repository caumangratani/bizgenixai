// Sample checks for the GST reconciliation engine. The desk's 17-test bed is not in this repo;
// this covers the published sample counts and the matching rules called out in the 8 Dec 2026 brief.
import { performance } from 'node:perf_hooks';
import { SAMPLE_2B_JSON, SAMPLE_BOOKS_CSV } from '../app/tools/_kit/lib/gstreco/sample';
import { docsFrom2bJson } from '../app/tools/_kit/lib/gstreco/read2b';
import { csvToTable, docsFromBooks, guessBooksMap } from '../app/tools/_kit/lib/gstreco/readBooks';
import { reconcile } from '../app/tools/_kit/lib/gstreco/match';
import { buildReport } from '../app/tools/_kit/lib/gstreco/report';
import { invLoose } from '../app/tools/_kit/lib/gstreco/normalise';
import type { Doc } from '../app/tools/_kit/lib/gstreco/types';

let failed = 0;
function check(name: string, ok: boolean, detail = '') {
  if (ok) console.log(`ok  ${name}`);
  else { failed++; console.error(`FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
}

const parsed = docsFrom2bJson(SAMPLE_2B_JSON);
const table = csvToTable(SAMPLE_BOOKS_CSV);
const map = guessBooksMap(table.headers);
const books = docsFromBooks(table, map);
const { rows, summary } = reconcile(parsed.docs, books.docs);
const counts = summary.counts;

check('GSTIN mapped', map.gstin === 'GSTIN/UIN', map.gstin);
check('supplier invoice no mapped', map.invNo === 'Supplier Invoice No.', map.invNo);
check('supplier invoice date mapped', map.invDate === 'Supplier Invoice Date', map.invDate);
check('purchase ledgers count as taxable', map.taxable.includes('Purchase @ 18%') && map.taxable.includes('Purchase - IGST @ 18%'), map.taxable.join(', '));
check('IGST ledger is tax, not taxable', map.igst.includes('Input IGST 18%') && !map.taxable.includes('Input IGST 18%'));
check('matched 5', counts.matched === 5, String(counts.matched));
check('partial 2', counts.partial === 2, String(counts.partial));
check('in books not in 2B 1', counts.missing2b === 1, String(counts.missing2b));
check('in 2B not in books 2', counts.missingBooks === 2, String(counts.missingBooks));
check('duplicate 1', counts.duplicate === 1, String(counts.duplicate));
check('wrong GSTIN 1', counts.wrongGstin === 1, String(counts.wrongGstin));
check('wrong period 1', counts.wrongPeriod === 1, String(counts.wrongPeriod));
check('ITC not available 1', counts.itcNotAvailable === 1, String(counts.itcNotAvailable));
check('needs attention 9', rows.filter((r) => r.cat !== 'matched').length === 9, String(rows.filter((r) => r.cat !== 'matched').length));
check('ITC at risk 17640', summary.itcAtRisk === 17640, String(summary.itcAtRisk));
check('not booked 5400', summary.itcNotBooked === 5400, String(summary.itcNotBooked));

const report = buildReport(rows, summary, { file2b: 'sample.json', fileBooks: 'sample.csv', tolerance: 1, dateDays: 3 });
const xml = Buffer.from(report).toString('latin1');
const sheetNames = [...xml.matchAll(/sheet name="([^"]+)"/g)].map((m) => m[1]);
check('excel report has 10 sheets', sheetNames.length === 10, sheetNames.join(', '));

check('loose key drops FY prefix', invLoose('INV/26-27/0102') === invLoose('102'), `${invLoose('INV/26-27/0102')} vs ${invLoose('102')}`);

function doc(partial: Partial<Doc> & Pick<Doc, 'src' | 'gstin' | 'invNo' | 'docType'>): Doc {
  return {
    row: 1, sheet: 't', name: 'Sample', invDate: new Date('2026-10-05'),
    taxable: 1000, igst: 0, cgst: 90, sgst: 90, cess: 0, invValue: 1180,
    ...partial,
  };
}

const rupee = reconcile(
  [doc({ src: '2b', gstin: '24AAACS1001K1ZY', invNo: 'A1', docType: 'INV', taxable: 1000, cgst: 90, sgst: 90 })],
  [doc({ src: 'books', gstin: '24AAACS1001K1ZY', invNo: 'A1', docType: 'INV', taxable: 1001, cgst: 90, sgst: 90 })],
  { tolerance: 0, tolerancePct: 0 },
);
check('tolerance ₹0 flags a ₹1 gap', rupee.summary.counts.partial === 1, JSON.stringify(rupee.summary.counts));

const pct = reconcile(
  [doc({ src: '2b', gstin: '24AAACS1001K1ZY', invNo: 'A1', docType: 'INV', taxable: 1000 })],
  [doc({ src: 'books', gstin: '24AAACS1001K1ZY', invNo: 'A1', docType: 'INV', taxable: 1005 })],
  { tolerance: 0, tolerancePct: 1 },
);
check('1% tolerance accepts a ₹5 gap on ₹1000', pct.summary.counts.matched === 1, JSON.stringify(pct.summary.counts));

const ambiguous = reconcile(
  [doc({ src: '2b', gstin: '24AAACS1001K1ZY', invNo: 'INV/26-27/0102', docType: 'INV' })],
  [
    doc({ src: 'books', gstin: '24AAACS1001K1ZY', invNo: '102', docType: 'INV', row: 2 }),
    doc({ src: 'books', gstin: '24AAACS1001K1ZY', invNo: 'B-102', docType: 'INV', row: 3 }),
  ],
);
check('ambiguous loose keys stay unpaired', ambiguous.summary.counts.matched === 0 && ambiguous.summary.counts.partial === 0, JSON.stringify(ambiguous.summary.counts));

const note = reconcile(
  [doc({ src: '2b', gstin: '24AAACS1001K1ZY', invNo: 'CN-1', docType: 'CN' })],
  [doc({ src: 'books', gstin: '24AAACS1001K1ZY', invNo: 'CN-1', docType: 'INV' })],
);
check('credit note does not pair with an invoice', note.rows.every((r) => r.how == null) && note.summary.counts.matched === 0, JSON.stringify(note.summary.counts));

const n = 5000;
const many2b = Array.from({ length: n }, (_, i) => doc({ src: '2b', gstin: '24AAACS1001K1ZY', invNo: `N${i}`, docType: 'INV', row: i + 1 }));
const manyBooks = Array.from({ length: n }, (_, i) => doc({ src: 'books', gstin: '24AAACS1001K1ZY', invNo: `N${i}`, docType: 'INV', row: i + 1 }));
const started = performance.now();
const big = reconcile(many2b, manyBooks);
const elapsed = performance.now() - started;
check(`5000 x 5000 matched in ${elapsed.toFixed(0)} ms`, big.summary.counts.matched === n && elapsed < 2000, `matched ${big.summary.counts.matched}`);

if (failed) {
  console.error(`${failed} check(s) failed`);
  process.exit(1);
}
console.log('all gstreco sample checks passed');
