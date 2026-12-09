// scripts/whatsapp-link-check.ts — run with the same runner as scripts/tds-calculator-check.ts.
import assert from 'node:assert/strict';
import { checkNumber, waLink, suggest, aiPrompt, LANGS, PURPOSES } from '../app/tools/whatsapp-link-generator/wa';

assert.deepEqual(checkNumber('91', '98250 12345'), { ok: true, digits: '919825012345' });
assert.deepEqual(checkNumber('+91', '+91 98250-12345'), { ok: true, digits: '919825012345' });
assert.deepEqual(checkNumber('91', '098250 12345'), { ok: true, digits: '919825012345' });
assert.equal(checkNumber('91', '12345').ok, false);
assert.equal(checkNumber('91', '5825012345').ok, false);
assert.deepEqual(checkNumber('971', '50 123 4567'), { ok: true, digits: '971501234567' });
assert.equal(waLink('919825012345', ''), 'https://wa.me/919825012345');
assert.equal(waLink('919825012345', 'Hi & bye?'), 'https://wa.me/919825012345?text=Hi%20%26%20bye%3F');
assert.equal(waLink(null, 'Hello'), 'https://wa.me/?text=Hello');
for (const l of LANGS) for (const p of PURPOSES) for (const tone of ['friendly', 'formal'] as const) {
  const s = suggest({ business: 'Shree Textiles', hours: '10 am to 7 pm', purpose: p.id, tone, lang: l.id });
  assert.ok(s.prefilled.includes('Shree Textiles') && s.greeting.includes('Shree Textiles'));
  assert.ok(!/\{[bho]\}/.test(s.prefilled + s.greeting + s.away));
  assert.equal(s.quickReplies.length, 3);
}
assert.ok(!aiPrompt({ business: 'X', purpose: 'order', tone: 'friendly', lang: 'en', businessType: 'Other' }).match(/\d{10}/));
console.log('whatsapp-link-check: ok');
