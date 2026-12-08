// Quotation page uses the same engine. These checks cover quote mode and conversion.
import { computeDocument } from '../app/tools/_kit/lib/invoice/calc';
import { convertQuotation } from '../app/tools/_kit/lib/invoice/number';

let failed = 0;
function check(name: string, ok: boolean, detail = '') {
  if (ok) console.log(`ok  ${name}`);
  else { failed += 1; console.error(`FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
}

const quote = computeDocument({
  mode: 'quote', sellerState: '24', placeOfSupply: '27', roundOff: true,
  lines: [
    { description: 'Door handle set', hsn: '8302', qty: 40, rate: 640, gstRate: 18 },
    { description: 'Installation', hsn: '9954', qty: 1, rate: 7500, gstRate: 18 },
  ],
});
check('quote title', quote.title === 'Quotation');
check('quote is inter-state IGST', quote.igst > 0 && quote.cgst === 0, String(quote.igst));
check('quote payable rounded', quote.payable === Math.round(quote.totalBeforeRound));

const converted = convertQuotation('Q/26-27/0007', quote.lines, [], 'INV', '26-27', 4);
check('convert reference', converted.reference === 'Ref: Q/26-27/0007' && converted.number === 'INV/26-27/0001');
check('convert keeps both lines', converted.lines.length === 2 && converted.lines[1].description === 'Installation');

if (failed) {
  console.error(`\n${failed} failed`);
  process.exit(1);
}
console.log('\nall quotation checks passed');
