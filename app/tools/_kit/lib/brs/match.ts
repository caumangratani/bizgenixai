// Bank reconciliation. Amounts are rupees (two decimals allowed). + is money into the bank.
// A book receipt (debit in the cash book) is +. A book payment (credit) is −.
// A bank deposit is +. A bank withdrawal is −. A pair needs the same signed amount.

export type Entry = {
  id: string;
  source: 'bank' | 'books';
  date: string;
  narration: string;
  reference: string;
  signed: number;
};

export type MatchHow = 'P1 reference' | 'P2 amount and date' | 'P3 narration' | 'P4 many to one' | 'accepted';

export type Pair = { books: Entry[]; bank: Entry[]; how: MatchHow; amount: number };

export type ReconcileResult = {
  matched: Pair[];
  possible: { books: Entry; bank: Entry[]; why: string }[];
  inBooksOnly: Entry[];
  inBankOnly: Entry[];
  duplicates: Entry[];
  statement: BrsStatement;
};

export type BrsStatement = {
  books: number;
  chequesIssued: number;
  depositsNotCredited: number;
  bankDebits: number;
  bankCredits: number;
  computedBank: number;
  actualBank: number;
  difference: number;
  overdraftBooks: boolean;
  overdraftBank: boolean;
  hints: string[];
};

export type ReconcileOptions = {
  bookBalance: number;
  bankBalance: number;
  dateWindow?: number;
  manyToOne?: boolean;
  asOf?: string;
};

function dayNumber(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return 0;
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}
function gap(a: string, b: string): number {
  return Math.abs(dayNumber(a) - dayNumber(b));
}
const round2 = (n: number) => Math.round(n * 100) / 100;
function sameAmount(a: number, b: number): boolean {
  return Math.round(a * 100) === Math.round(b * 100);
}

export function refsMatch(a: string, b: string): boolean {
  const da = a.replace(/\D/g, '');
  const db = b.replace(/\D/g, '');
  if (da.length < 6 || db.length < 6) return false;
  return da.slice(-6) === db.slice(-6) || da.endsWith(db) || db.endsWith(da);
}

const STOP = new Set(['the', 'and', 'for', 'from', 'neft', 'imps', 'upi', 'rtgs', 'chq', 'paid', 'ref', 'txn']);
export function tokens(text: string): string[] {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length >= 3 && !STOP.has(word));
}
export function overlap(a: string, b: string): number {
  const left = new Set(tokens(a));
  const right = new Set(tokens(b));
  if (!left.size || !right.size) return 0;
  let shared = 0;
  for (const word of left) if (right.has(word)) shared += 1;
  return shared / Math.min(left.size, right.size);
}

export function classifyNarration(narration: string): string {
  const text = narration.toUpperCase();
  if (/CHG|CHARGE|SMS|GST ON/.test(text)) return 'Bank charges';
  if (/\bINT\b|INTEREST/.test(text)) return 'Interest';
  if (/RTN|RETURN|BOUNCE/.test(text)) return 'Returned cheque';
  if (/NACH|ECS|\bEMI\b/.test(text)) return 'Auto-debit';
  if (/NEFT|IMPS|\bUPI\b|RTGS/.test(text)) return 'Transfer';
  return 'Unclassified';
}

export function signedFromDrCr(amount: number, mark: string): number {
  const flag = mark.trim().toLowerCase();
  const value = Math.abs(amount);
  if (flag.startsWith('dr') || flag === 'd' || flag === 'withdrawal' || flag === 'debit') return -value;
  if (flag.startsWith('cr') || flag === 'c' || flag === 'deposit' || flag === 'credit') return value;
  return amount;
}

export function brsFromBooks(input: { books: number; chequesIssued: number; depositsNotCredited: number; bankDebits: number; bankCredits: number; actualBank?: number }): BrsStatement {
  const computedBank = round2(input.books + input.chequesIssued - input.depositsNotCredited - input.bankDebits + input.bankCredits);
  const actualBank = input.actualBank ?? computedBank;
  const difference = round2(computedBank - actualBank);
  const hints: string[] = [];
  if (difference !== 0 && Math.round(difference * 100) % 9 === 0) hints.push('The unexplained difference is divisible by 9. That often means two digits were swapped.');
  if (difference !== 0) hints.push('If the difference is not zero, look for a sign error, a missing opening balance, or a line that was typed twice.');
  return {
    books: input.books,
    chequesIssued: input.chequesIssued,
    depositsNotCredited: input.depositsNotCredited,
    bankDebits: input.bankDebits,
    bankCredits: input.bankCredits,
    computedBank,
    actualBank,
    difference,
    overdraftBooks: input.books < 0,
    overdraftBank: computedBank < 0,
    hints,
  };
}

function takeDuplicates(rows: Entry[]): { keep: Entry[]; dupes: Entry[] } {
  const seen = new Map<string, Entry>();
  const keep: Entry[] = [];
  const dupes: Entry[] = [];
  for (const row of rows) {
    const ref = row.reference.replace(/\D/g, '');
    // A blank reference is not a duplicate key: two credits of the same amount are often real.
    if (ref.length < 6) { keep.push(row); continue; }
    const key = `${row.date}|${Math.round(row.signed * 100)}|${ref}`;
    if (seen.has(key)) dupes.push(row);
    else { seen.set(key, row); keep.push(row); }
  }
  return { keep, dupes };
}

function subsetSum(target: number, items: Entry[]): Entry[] | null {
  const goal = Math.round(target * 100);
  const cents = items.map((item) => Math.round(item.signed * 100));
  let found: number[] | null = null;
  const walk = (start: number, left: number, picked: number[]) => {
    if (found) return;
    if (left === 0 && picked.length >= 2) { found = picked.slice(); return; }
    if (picked.length === 5 || left < 0) return;
    for (let i = start; i < cents.length; i++) {
      picked.push(i);
      walk(i + 1, left - cents[i], picked);
      picked.pop();
      if (found) return;
    }
  };
  walk(0, goal, []);
  return found ? (found as number[]).map((index) => items[index]) : null;
}

export function reconcile(bank: Entry[], books: Entry[], options: ReconcileOptions): ReconcileResult {
  const windowDays = options.dateWindow ?? 5;
  const bankDup = takeDuplicates(bank);
  const bookDup = takeDuplicates(books);
  let bankLeft = bankDup.keep;
  let bookLeft = bookDup.keep;
  const matched: Pair[] = [];

  const consume = (pair: Pair) => {
    matched.push(pair);
    const bookIds = new Set(pair.books.map((row) => row.id));
    const bankIds = new Set(pair.bank.map((row) => row.id));
    bookLeft = bookLeft.filter((row) => !bookIds.has(row.id));
    bankLeft = bankLeft.filter((row) => !bankIds.has(row.id));
  };

  for (const book of [...bookLeft]) {
    const hits = bankLeft.filter((row) => sameAmount(row.signed, book.signed) && refsMatch(book.reference, row.reference));
    if (hits.length === 1) consume({ books: [book], bank: hits, how: 'P1 reference', amount: book.signed });
  }

  const p2: { book: Entry; bank: Entry; days: number }[] = [];
  for (const book of bookLeft) {
    const hits = bankLeft.filter((row) => {
      if (!sameAmount(row.signed, book.signed)) return false;
      if (gap(book.date, row.date) > windowDays) return false;
      if (book.signed < 0 && dayNumber(row.date) < dayNumber(book.date)) return false;
      return true;
    });
    if (hits.length === 1) {
      const bankHits = bookLeft.filter((other) => sameAmount(other.signed, hits[0].signed) && gap(other.date, hits[0].date) <= windowDays && !(other.signed < 0 && dayNumber(hits[0].date) < dayNumber(other.date)));
      if (bankHits.length === 1) p2.push({ book, bank: hits[0], days: gap(book.date, hits[0].date) });
    }
  }
  p2.sort((a, b) => a.days - b.days);
  const usedBook = new Set<string>();
  const usedBank = new Set<string>();
  for (const hit of p2) {
    if (usedBook.has(hit.book.id) || usedBank.has(hit.bank.id)) continue;
    usedBook.add(hit.book.id);
    usedBank.add(hit.bank.id);
    consume({ books: [hit.book], bank: [hit.bank], how: 'P2 amount and date', amount: hit.book.signed });
  }

  for (const book of [...bookLeft]) {
    const hits = bankLeft.filter((row) => sameAmount(row.signed, book.signed) && gap(book.date, row.date) <= 15 && overlap(book.narration, row.narration) >= 0.5);
    if (hits.length === 1) {
      const rivals = bookLeft.filter((other) => sameAmount(other.signed, hits[0].signed) && gap(other.date, hits[0].date) <= 15 && overlap(other.narration, hits[0].narration) >= 0.5);
      if (rivals.length === 1) consume({ books: [book], bank: hits, how: 'P3 narration', amount: book.signed });
    }
  }

  if (options.manyToOne !== false) {
    for (const row of [...bankLeft]) {
      if (row.signed <= 0) continue;
      const near = bookLeft.filter((book) => book.signed > 0 && book.signed < row.signed && gap(book.date, row.date) <= 7);
      if (near.length < 2 || near.length > 16) continue;
      const subset = subsetSum(row.signed, near);
      if (!subset) continue;
      const again = subsetSum(row.signed, near.filter((book) => !subset.includes(book)));
      if (again) continue;
      consume({ books: subset, bank: [row], how: 'P4 many to one', amount: row.signed });
    }
  }

  const possible: ReconcileResult['possible'] = [];
  for (const book of bookLeft) {
    const hits = bankLeft.filter((row) => sameAmount(row.signed, book.signed) && gap(book.date, row.date) <= Math.max(windowDays, 15));
    if (hits.length > 1) possible.push({ books: book, bank: hits, why: 'Same amount, more than one line on the other side.' });
  }

  const staleCut = options.asOf ? dayNumber(options.asOf) - 90 : 0;
  const inBooksOnly = bookLeft.map((row) => row);
  const hints = brsFromBooks({
    books: options.bookBalance,
    chequesIssued: round2(inBooksOnly.filter((row) => row.signed < 0).reduce((s, row) => s + Math.abs(row.signed), 0)),
    depositsNotCredited: round2(inBooksOnly.filter((row) => row.signed > 0).reduce((s, row) => s + row.signed, 0)),
    bankDebits: round2(bankLeft.filter((row) => row.signed < 0).reduce((s, row) => s + Math.abs(row.signed), 0)),
    bankCredits: round2(bankLeft.filter((row) => row.signed > 0).reduce((s, row) => s + row.signed, 0)),
    actualBank: options.bankBalance,
  });
  if (staleCut) {
    for (const row of inBooksOnly) {
      if (row.signed < 0 && dayNumber(row.date) > 0 && dayNumber(row.date) < staleCut) {
        hints.hints.push(`Cheque ${row.reference || row.narration} is more than 90 days old. Ask the payee to deposit it or confirm it is stale.`);
      }
    }
  }

  return {
    matched,
    possible,
    inBooksOnly,
    inBankOnly: bankLeft,
    duplicates: [...bankDup.dupes, ...bookDup.dupes],
    statement: hints,
  };
}

export function tallySuggestion(row: Entry): string {
  const kind = classifyNarration(row.narration);
  if (kind === 'Bank charges') return 'Bank charges';
  if (kind === 'Interest') return row.signed >= 0 ? 'Interest income' : 'Interest expense';
  if (kind === 'Auto-debit') return 'Check the EMI or auto-debit ledger';
  if (kind === 'Returned cheque') return 'Reverse the original receipt';
  if (kind === 'Transfer') return 'Party ledger, from the narration';
  return row.signed >= 0 ? 'Direct income or a party ledger' : 'An expense ledger';
}
