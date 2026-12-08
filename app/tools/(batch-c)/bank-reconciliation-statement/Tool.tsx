'use client';

import { useMemo, useState } from 'react';
import { gaEvent } from '../../../Analytics';
import { BatchFrame, StickyBar } from '../../_kit/components/BatchFrame';
import { PromptPack } from '../../_kit/components/PromptPack';
import { ResultEnquiry } from '../../_kit/components/ResultEnquiry';
import { RulesChecked } from '../../_kit/components/RulesChecked';
import { PRIVACY } from '../../_kit/components/ToolByline';
import { downloadBytes } from '../../_kit/lib/download';
import { parseAmount, parseDate, isoDate } from '../../_kit/lib/format';
import { classifyNarration, reconcile, signedFromDrCr, tallySuggestion, brsFromBooks, type Entry } from '../../_kit/lib/brs/match';
import { demoMonth } from '../../_kit/lib/brs/sample';
import { fileToCsvText } from '../../_kit/lib/readfile';

function inr(n: number) {
  const sign = n < 0 ? '-' : '';
  return `${sign}₹${Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function parseTable(text: string, source: 'bank' | 'books'): { entries: Entry[]; error?: string } {
  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  if (!lines.length) return { entries: [], error: 'The file has no rows.' };
  const split = (line: string) => line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map((cell) => cell.replace(/^"|"$/g, '').trim());
  const header = split(lines[0]).map((cell) => cell.toLowerCase());
  const dateCol = header.findIndex((cell) => /date/.test(cell));
  const narrCol = header.findIndex((cell) => /narr|desc|particular/.test(cell));
  const refCol = header.findIndex((cell) => /ref|chq|cheque|utr/.test(cell));
  const debitCol = header.findIndex((cell) => /debit|withdrawal|dr/.test(cell));
  const creditCol = header.findIndex((cell) => /credit|deposit/.test(cell) && !/desc/.test(cell));
  const amountCol = header.findIndex((cell) => cell === 'amount' || cell === 'amt');
  const markCol = header.findIndex((cell) => cell === 'dr/cr' || cell === 'drcr' || cell === 'type');
  const hasHeader = dateCol >= 0;
  const body = hasHeader ? lines.slice(1) : lines;
  const entries: Entry[] = [];
  const problems: string[] = [];
  body.forEach((line, index) => {
    const cells = split(line);
    const rowNo = index + (hasHeader ? 2 : 1);
    const dateRaw = hasHeader ? cells[dateCol] : cells[0];
    const parsed = parseDate(dateRaw);
    if (!parsed) {
      if (dateRaw) problems.push(`Row ${rowNo} has no date. Fix it in your file or delete the row.`);
      return;
    }
    const narration = hasHeader && narrCol >= 0 ? cells[narrCol] || '' : cells[1] || '';
    const reference = hasHeader && refCol >= 0 ? cells[refCol] || '' : cells[2] || '';
    let signed = 0;
    if (hasHeader && amountCol >= 0 && markCol >= 0) signed = signedFromDrCr(parseAmount(cells[amountCol]) || 0, cells[markCol] || '');
    else if (hasHeader && (debitCol >= 0 || creditCol >= 0)) {
      const debit = debitCol >= 0 ? parseAmount(cells[debitCol]) || 0 : 0;
      const credit = creditCol >= 0 ? parseAmount(cells[creditCol]) || 0 : 0;
      signed = credit - debit;
    } else {
      const debit = parseAmount(cells[3]) || 0;
      const credit = parseAmount(cells[4]) || 0;
      signed = credit - debit;
    }
    if (!signed) return;
    entries.push({ id: `${source}-${rowNo}`, source, date: isoDate(parsed), narration, reference, signed });
  });
  if (!entries.length) return { entries, error: problems[0] || 'No amount rows were found. Use date, narration, reference, debit and credit.' };
  return { entries, error: problems[0] };
}

export default function Tool() {
  const [mode, setMode] = useState<'type' | 'match'>('type');
  const [books, setBooks] = useState('100000');
  const [issued, setIssued] = useState('25000');
  const [deposits, setDeposits] = useState('15000');
  const [charges, setCharges] = useState('500');
  const [credits, setCredits] = useState('9200');
  const [actual, setActual] = useState('118700');
  const [overdraft, setOverdraft] = useState(false);
  const [bankText, setBankText] = useState('');
  const [bookText, setBookText] = useState('');
  const [fileError, setFileError] = useState('');
  const [demoNote, setDemoNote] = useState('');

  const typed = useMemo(() => {
    const bookBalance = (overdraft ? -1 : 1) * (parseAmount(books) || 0);
    return brsFromBooks({
      books: bookBalance,
      chequesIssued: parseAmount(issued) || 0,
      depositsNotCredited: parseAmount(deposits) || 0,
      bankDebits: parseAmount(charges) || 0,
      bankCredits: parseAmount(credits) || 0,
      actualBank: (overdraft ? -1 : 1) * (parseAmount(actual) || 0),
    });
  }, [books, issued, deposits, charges, credits, actual, overdraft]);

  const matched = useMemo(() => {
    if (!bankText.trim() && !bookText.trim()) return null;
    const bank = parseTable(bankText, 'bank');
    const book = parseTable(bookText, 'books');
    if (bank.error && !bank.entries.length) return { error: bank.error };
    if (book.error && !book.entries.length) return { error: book.error };
    const result = reconcile(bank.entries, book.entries, { bookBalance: parseAmount(books) || 0, bankBalance: parseAmount(actual) || 0, asOf: '2026-11-30' });
    return { error: bank.error || book.error, result };
  }, [bankText, bookText, books, actual]);

  function loadSample() {
    setMode('type');
    setOverdraft(false);
    setBooks('100000'); setIssued('25000'); setDeposits('15000'); setCharges('500'); setCredits('9200'); setActual('118700');
    setDemoNote('Sample figures. The firm is made up.');
    gaEvent('tool_used', { tool: 'bank-reconciliation-statement' });
  }

  function loadDemo() {
    const demo = demoMonth();
    const toCsv = (rows: Entry[]) => ['date,narration,reference,debit,credit', ...rows.map((row) => `${row.date},"${row.narration.replace(/"/g, '')}",${row.reference},${row.signed < 0 ? Math.abs(row.signed) : ''},${row.signed > 0 ? row.signed : ''}`)].join('\n');
    setMode('match');
    setBankText(toCsv(demo.bank));
    setBookText(toCsv(demo.books));
    setBooks(String(demo.bookBalance));
    setActual(String(demo.bankBalance));
    setDemoNote(`Sample month: ${demo.books.length} book lines and ${demo.bank.length} bank lines. Names are made up. The statement is built to close.`);
    setFileError('');
  }

  async function onFile(file: File, side: 'bank' | 'books') {
    const lower = file.name.toLowerCase();
    if (lower.endsWith('.pdf')) { setFileError('PDF statements are not read in this version. Export the statement as Excel or CSV.'); return; }
    try {
      const text = lower.endsWith('.csv') || lower.endsWith('.txt') ? await file.text() : await fileToCsvText(file);
      if (side === 'bank') setBankText(text); else setBookText(text);
      setFileError('');
    } catch (err) {
      setFileError(err instanceof Error ? err.message : 'That file could not be read. Save it as .xlsx or CSV.');
    }
  }

  async function downloadExcel() {
    const { buildXlsx } = await import('../../_kit/lib/gstreco/xlsx');
    const rows: (string | number)[][] = [
      ['Balance as per books', typed.books],
      ['Add: cheques issued, not presented', typed.chequesIssued],
      ['Less: deposits not credited', typed.depositsNotCredited],
      ['Less: bank charges and other debits not in books', typed.bankDebits],
      ['Add: interest and credits not in books', typed.bankCredits],
      ['Balance as per bank (worked)', typed.computedBank],
      ['Balance as per bank (statement)', typed.actualBank],
      ['Difference', typed.difference],
    ];
    const run = matched && 'result' in matched ? matched.result : null;
    const sheets = [
      { name: 'BRS', rows: [['Line', 'Amount'], ...rows] as (string | number)[][] },
      ...(run ? [
        { name: 'In books only', rows: [['Date', 'Narration', 'Reference', 'Amount'], ...run.inBooksOnly.map((row) => [row.date, row.narration, row.reference, row.signed])] as (string | number)[][] },
        { name: 'In bank only', rows: [['Date', 'Narration', 'Class', 'Amount', 'Ledger suggestion'], ...run.inBankOnly.map((row) => [row.date, row.narration, classifyNarration(row.narration), row.signed, tallySuggestion(row)])] as (string | number)[][] },
        { name: 'Matched', rows: [['How', 'Amount', 'Books', 'Bank'], ...run.matched.map((pair) => [pair.how, pair.amount, pair.books.map((row) => row.narration).join('; '), pair.bank.map((row) => row.narration).join('; ')])] as (string | number)[][] },
      ] : []),
    ];
    const bytes = buildXlsx(sheets);
    downloadBytes('bank-reconciliation.xlsx', bytes, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    gaEvent('file_downloaded', { tool: 'bank-reconciliation-statement' });
  }

  const run = mode === 'match' && matched && 'result' in matched ? matched.result : null;
  const difference = run ? run.statement.difference : typed.difference;
  const hero = run ? run.statement.computedBank : typed.computedBank;

  return (
    <BatchFrame>
      <p className="ba-privacy">{PRIVACY}</p>
      <p className="ba-note">The format, with a worked example: <a href="/guides/bank-reconciliation-statement-format">bank reconciliation statement format</a>. In TallyPrime: <a href="/guides/bank-reconciliation-in-tallyprime">bank reconciliation in TallyPrime</a>.</p>
      <div className="ba-actions">
        <button type="button" className="ba-ghost" onClick={loadSample}>Load the worked example</button>
        <button type="button" className="ba-ghost" onClick={loadDemo}>Load a sample month</button>
        <button type="button" className="ba-ghost" onClick={() => { setBankText(''); setBookText(''); setFileError(''); setDemoNote(''); }}>Clear saved details</button>
      </div>
      <div className="ba-actions">
        <button type="button" className="ba-chip" aria-pressed={mode === 'type'} onClick={() => setMode('type')}>Type the BRS</button>
        <button type="button" className="ba-chip" aria-pressed={mode === 'match'} onClick={() => setMode('match')}>Match two files</button>
      </div>
      {demoNote && <p className="ba-note">{demoNote}</p>}
      <div className="ba-split">
        <section className="ba-card">
          <h2>{mode === 'type' ? 'The figures' : 'Bank statement and books'}</h2>
          {mode === 'type' ? (
            <div className="ba-grid cols-2">
              <label>Balance as per books (₹)<input inputMode="decimal" value={books} onChange={(event) => setBooks(event.target.value)} /></label>
              <label>Cheques issued, not presented (₹)<input inputMode="decimal" value={issued} onChange={(event) => setIssued(event.target.value)} /></label>
              <label>Deposits not yet credited (₹)<input inputMode="decimal" value={deposits} onChange={(event) => setDeposits(event.target.value)} /></label>
              <label>Bank debits not in the books (₹)<input inputMode="decimal" value={charges} onChange={(event) => setCharges(event.target.value)} /></label>
              <label>Bank credits not in the books (₹)<input inputMode="decimal" value={credits} onChange={(event) => setCredits(event.target.value)} /></label>
              <label>Balance on the bank statement (₹)<input inputMode="decimal" value={actual} onChange={(event) => setActual(event.target.value)} /></label>
              <label className="ba-check"><input type="checkbox" checked={overdraft} onChange={(event) => setOverdraft(event.target.checked)} /> These balances are overdrafts</label>
            </div>
          ) : (
            <>
              {fileError && <p className="ba-warn" role="alert">{fileError}</p>}
              <label>Bank statement CSV or Excel<input type="file" accept=".csv,.xlsx,text/csv" onChange={(event) => { const file = event.target.files?.[0]; if (file) void onFile(file, 'bank'); }} /></label>
              <label>Paste the bank statement<textarea value={bankText} onChange={(event) => setBankText(event.target.value)} placeholder="date,narration,reference,debit,credit" /></label>
              <label>Books CSV or Excel<input type="file" accept=".csv,.xlsx,text/csv" onChange={(event) => { const file = event.target.files?.[0]; if (file) void onFile(file, 'books'); }} /></label>
              <label>Paste the bank book<textarea value={bookText} onChange={(event) => setBookText(event.target.value)} placeholder="date,narration,reference,debit,credit" /></label>
              <div className="ba-grid cols-2">
                <label>Balance as per books (₹)<input inputMode="decimal" value={books} onChange={(event) => setBooks(event.target.value)} /></label>
                <label>Balance on the statement (₹)<input inputMode="decimal" value={actual} onChange={(event) => setActual(event.target.value)} /></label>
              </div>
              {matched && matched.error && <p className="ba-warn" role="alert">{matched.error}</p>}
            </>
          )}
        </section>
        <section className="ba-card ba-result">
          <p className="ba-kicker">{typed.overdraftBank ? 'Overdraft as per bank' : 'Balance as per bank'}</p>
          <h2>Worked from the books</h2>
          <p className="ba-hero">{inr(Math.abs(hero))}</p>
          <p>{difference === 0 ? 'Difference: ₹0.00' : 'Unexplained difference'}</p>
          {difference !== 0 && <p className="ba-warn">Difference {inr(difference)}. The statement does not close yet.</p>}
          <p className="ba-note">This is a helper, not an audit. A person still ticks the statement.</p>
          <div className="ba-scroll"><table><tbody>
            <tr><th>Balance as per books</th><td className="ba-num">{inr(run ? run.statement.books : typed.books)}</td></tr>
            <tr><th>Add cheques not presented</th><td className="ba-num">{inr(run ? run.statement.chequesIssued : typed.chequesIssued)}</td></tr>
            <tr><th>Less deposits not credited</th><td className="ba-num">{inr(run ? run.statement.depositsNotCredited : typed.depositsNotCredited)}</td></tr>
            <tr><th>Less bank debits not in books</th><td className="ba-num">{inr(run ? run.statement.bankDebits : typed.bankDebits)}</td></tr>
            <tr><th>Add bank credits not in books</th><td className="ba-num">{inr(run ? run.statement.bankCredits : typed.bankCredits)}</td></tr>
          </tbody></table></div>
          {(run ? run.statement.hints : typed.hints).map((hint) => <p key={hint} className="ba-warn">{hint}</p>)}
          {run && <p className="ba-hint">Matched {run.matched.length}. In books only {run.inBooksOnly.length}. In bank only {run.inBankOnly.length}. Possible {run.possible.length}. Duplicates {run.duplicates.length}.</p>}
          <div className="ba-actions"><button type="button" className="ba-btn" onClick={() => void downloadExcel()}>Download Excel</button></div>
          <StickyBar label={difference === 0 ? 'Difference' : 'To explain'} value={difference === 0 ? '₹0.00' : inr(difference)}>
            <button type="button" className="ba-btn" onClick={() => void downloadExcel()}>Excel</button>
          </StickyBar>
        </section>
      </div>
      {run && run.inBankOnly.length > 0 && (
        <section className="ba-card">
          <h2>In the bank, not in the books</h2>
          <div className="ba-scroll"><table>
            <thead><tr><th>Date</th><th>Narration</th><th>Class</th><th className="ba-num">Amount</th><th>Suggested ledger</th></tr></thead>
            <tbody>{run.inBankOnly.slice(0, 30).map((row) => <tr key={row.id}><td>{row.date}</td><td>{row.narration}</td><td>{classifyNarration(row.narration)}</td><td className="ba-num">{inr(row.signed)}</td><td>{tallySuggestion(row)}</td></tr>)}</tbody>
          </table></div>
        </section>
      )}
      <PromptPack prompts={[
        { title: 'Explain it to the owner', body: `Explain this bank reconciliation in five bullets. Balance as per books ${inr(typed.books)}. Cheques not presented ${inr(typed.chequesIssued)}. Deposits not credited ${inr(typed.depositsNotCredited)}. Worked bank balance ${inr(typed.computedBank)}. Difference ${inr(typed.difference)}.` },
        { title: 'Ledgers for bank-only lines', body: 'Suggest a ledger and a narration for each bank-only line in the reconciliation I paste next. Mark anything you are not sure about as [CHECK]. Do not invent party names.' },
        { title: 'Cheques older than 60 days', body: 'These cheques have not been presented. Draft a short, polite message to each payee asking them to deposit the cheque or confirm it is no longer needed. Leave the name as [PAYEE].' },
        { title: 'Month-end checklist', body: 'Write a month-end closing checklist for one bank account: import the statement, match the book, list charges, post the missing lines, and file the BRS with the month pack.' },
        { title: 'Practice questions', body: 'Make 5 practice bank reconciliation questions, with answers, at CA Foundation level, using Indian examples and rupees. Include one overdraft.' },
      ]} />
      <ResultEnquiry line="Reconciling several bank accounts every month? It can be done from the bank book on a schedule." prefill="I used the bank reconciliation tool for 1 bank account. I want help with: " />
      <RulesChecked checked="2026-12-08" sources={[
        { label: 'TallyHelp: bank reconciliation', href: 'https://help.tallysolutions.com/bank-reconciliation-tally/' },
        { label: 'TallyHelp: bank statement import', href: 'https://help.tallysolutions.com/bank-statement/' },
      ]} />
    </BatchFrame>
  );
}
