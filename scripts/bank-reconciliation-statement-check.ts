// Worked cases from the 8 Dec 2026 bank reconciliation brief, T1–T10.
import { brsFromBooks, classifyNarration, reconcile, signedFromDrCr, type Entry } from '../app/tools/_kit/lib/brs/match';
import { demoMonth } from '../app/tools/_kit/lib/brs/sample';

let failed = 0;
function check(name: string, ok: boolean, detail = '') {
  if (ok) console.log(`ok  ${name}`);
  else { failed += 1; console.error(`FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
}

const t1 = brsFromBooks({ books: 100000, chequesIssued: 25000, depositsNotCredited: 15000, bankDebits: 500, bankCredits: 1200 + 8000, actualBank: 118700 });
check('T1 bank balance', t1.computedBank === 118700 && t1.difference === 0, `${t1.computedBank} diff ${t1.difference}`);

function line(partial: Partial<Entry> & Pick<Entry, 'id' | 'source' | 'signed'>): Entry {
  return { date: '2026-11-10', narration: '', reference: '', ...partial };
}

const t2 = reconcile(
  [line({ id: 'b1', source: 'bank', date: '2026-11-06', narration: 'CHQ PAID 004512', reference: '004512', signed: -12500 })],
  [line({ id: 'k1', source: 'books', date: '2026-11-03', narration: 'Cheque to vendor', reference: '004512', signed: -12500 })],
  { bookBalance: 0, bankBalance: 0 },
);
check('T2 P1', t2.matched.length === 1 && t2.matched[0].how === 'P1 reference', t2.matched.map((pair) => pair.how).join(','));

const t3 = reconcile(
  [line({ id: 'b1', source: 'bank', date: '2026-11-12', narration: 'NEFT-ABC TRADERS', signed: 40000 })],
  [line({ id: 'k1', source: 'books', date: '2026-11-10', narration: 'ABC Traders', signed: 40000 })],
  { bookBalance: 0, bankBalance: 0 },
);
check('T3 P2', t3.matched.length === 1 && t3.matched[0].how === 'P2 amount and date', t3.matched.map((pair) => pair.how).join(',') || 'none');

const t4 = reconcile(
  [
    line({ id: 'b1', source: 'bank', date: '2026-11-12', signed: 10000 }),
    line({ id: 'b2', source: 'bank', date: '2026-11-12', signed: 10000, narration: 'second' }),
  ],
  [
    line({ id: 'k1', source: 'books', date: '2026-11-10', signed: 10000 }),
    line({ id: 'k2', source: 'books', date: '2026-11-11', signed: 10000 }),
  ],
  { bookBalance: 0, bankBalance: 0 },
);
check('T4 possible, not a silent match', t4.matched.length === 0 && t4.possible.length === 2, `matched ${t4.matched.length} possible ${t4.possible.length}`);

const t5 = reconcile(
  [line({ id: 'b1', source: 'bank', signed: -40000 })],
  [line({ id: 'k1', source: 'books', signed: 40000 })],
  { bookBalance: 0, bankBalance: 0 },
);
check('T5 direction', t5.matched.length === 0 && t5.inBooksOnly.length === 1 && t5.inBankOnly.length === 1);

const t6 = classifyNarration('SMS CHGS QTR');
check('T6 charges', t6 === 'Bank charges', t6);
const charge = reconcile(
  [line({ id: 'b1', source: 'bank', narration: 'SMS CHGS QTR', signed: -17.7 })],
  [],
  { bookBalance: 1000, bankBalance: 982.3 },
);
check('T6 unmatched bank debit', charge.inBankOnly.length === 1 && charge.statement.bankDebits === 17.7, String(charge.statement.bankDebits));

const t7 = reconcile(
  [line({ id: 'b1', source: 'bank', signed: 30000 })],
  [line({ id: 'k1', source: 'books', signed: 12000 }), line({ id: 'k2', source: 'books', signed: 18000 })],
  { bookBalance: 0, bankBalance: 0, manyToOne: true },
);
check('T7 many to one', t7.matched.length === 1 && t7.matched[0].how === 'P4 many to one' && t7.matched[0].books.length === 2, t7.matched.map((pair) => pair.how).join(',') || 'none');

check('T8 Dr is withdrawal', signedFromDrCr(40000, 'Dr') === -40000 && signedFromDrCr(40000, 'Cr') === 40000);

const t9 = brsFromBooks({ books: -50000, chequesIssued: 10000, depositsNotCredited: 0, bankDebits: 0, bankCredits: 0, actualBank: -40000 });
check('T9 overdraft', t9.computedBank === -40000 && t9.overdraftBank && t9.difference === 0, String(t9.computedBank));

const t10 = reconcile(
  [
    line({ id: 'b1', source: 'bank', date: '2026-11-04', reference: '998877', signed: -500 }),
    line({ id: 'b2', source: 'bank', date: '2026-11-04', reference: '998877', signed: -500 }),
  ],
  [],
  { bookBalance: 0, bankBalance: 0 },
);
check('T10 one duplicate set aside', t10.duplicates.length === 1 && t10.inBankOnly.length === 1, `dup ${t10.duplicates.length} left ${t10.inBankOnly.length}`);

check('transposed hint', brsFromBooks({ books: 100, chequesIssued: 0, depositsNotCredited: 0, bankDebits: 0, bankCredits: 0, actualBank: 91 }).hints.some((line) => line.includes('divisible by 9')));

const demo = demoMonth();
check('sample month size', demo.books.length === 55 && demo.bank.length === 60, `${demo.books.length} books, ${demo.bank.length} bank`);
const demoRun = reconcile(demo.bank, demo.books, { bookBalance: demo.bookBalance, bankBalance: demo.bankBalance, asOf: '2026-11-30' });
check('sample month closes', demoRun.statement.difference === 0, String(demoRun.statement.difference));

if (failed) { console.error(`${failed} failed`); process.exit(1); }
console.log('bank reconciliation checks passed');
