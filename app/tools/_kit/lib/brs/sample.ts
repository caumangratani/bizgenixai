import { brsFromBooks, type Entry } from './match';

function line(id: string, source: 'bank' | 'books', date: string, narration: string, reference: string, signed: number): Entry {
  return { id, source, date, narration, reference, signed };
}

/** One made-up November: 55 book lines, 60 bank lines, and a statement that closes. */
export function demoMonth() {
  const books: Entry[] = [];
  const bank: Entry[] = [];
  for (let i = 0; i < 50; i++) {
    const day = String((i % 27) + 1).padStart(2, '0');
    const amount = 1000 + i * 125;
    const signed = i % 2 === 0 ? amount : -amount;
    const ref = String(700000 + i);
    books.push(line(`k${i}`, 'books', `2026-11-${day}`, `Party ${i + 1}`, ref, signed));
    bank.push(line(`b${i}`, 'bank', `2026-11-${day}`, `NEFT ${ref}`, ref, signed));
  }
  const cheques = [8000, 4500, 12000, 6300, 15000];
  cheques.forEach((amount, index) => {
    books.push(line(`kc${index}`, 'books', `2026-11-${20 + index}`, `Cheque issued ${index + 1}`, String(450000 + index), -amount));
  });
  const bankOnly = [
    { narration: 'SMS CHGS QTR', signed: -17.7 },
    { narration: 'NEFT CHARGES', signed: -25 },
    { narration: 'INT CREDIT', signed: 1200 },
    { narration: 'NEFT-ABC TRADERS', signed: 8000 },
    { narration: 'IMPS CUSTOMER', signed: 3500 },
    { narration: 'UPI SETTLEMENT', signed: 2200 },
    { narration: 'NACH EMI', signed: -4500 },
    { narration: 'RTN CHQ 112233', signed: -900 },
    { narration: 'GST ON CHARGES', signed: -4.5 },
    { narration: 'RTGS VENDOR', signed: 15000 },
  ];
  bankOnly.forEach((row, index) => {
    bank.push(line(`bu${index}`, 'bank', `2026-11-${10 + (index % 15)}`, row.narration, '', row.signed));
  });
  const bookBalance = 500000;
  const chequesIssued = cheques.reduce((sum, amount) => sum + amount, 0);
  const bankDebits = bankOnly.filter((row) => row.signed < 0).reduce((sum, row) => sum + Math.abs(row.signed), 0);
  const bankCredits = bankOnly.filter((row) => row.signed > 0).reduce((sum, row) => sum + row.signed, 0);
  const statement = brsFromBooks({ books: bookBalance, chequesIssued, depositsNotCredited: 0, bankDebits, bankCredits });
  return { books, bank, bookBalance, bankBalance: statement.computedBank, statement };
}
