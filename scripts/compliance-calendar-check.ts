// Worked cases from the 8 Dec 2026 compliance-calendar brief. Today is 8 Dec 2026 unless a case says otherwise.
import { buildCalendar, between, nextDays } from '../app/tools/_kit/lib/calendar/engine';
import { occurrencesToIcs } from '../app/tools/_kit/lib/calendar/exportCalendar';
import { weekdayIndex, weekdayName } from '../app/tools/_kit/lib/isoDate';
import { sampleCompany, sampleComposition, sampleQrmp, sampleQrmpUp, sampleSmallTurnover, sampleTds } from '../app/tools/_kit/lib/calendar/sample';
import type { Occurrence } from '../app/tools/_kit/lib/calendar/types';

let failed = 0;
function check(name: string, ok: boolean, detail = '') {
  if (ok) console.log(`ok  ${name}`);
  else { failed += 1; console.error(`FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
}

const TODAY = '2026-12-08';
const on = (items: Occurrence[], ruleId: string, period: string) => items.find((item) => item.ruleId === ruleId && item.period === period);

const t1 = buildCalendar(sampleCompany());
const window = nextDays(t1, TODAY, 30);
const sig = (item: Occurrence) => `${item.date}|${item.ruleId}|${item.period}`;
const expected = [
  '2026-12-11|gstr1_m|2026-11',
  '2026-12-15|adv_tax|2026-12',
  '2026-12-15|pf|2026-11',
  '2026-12-15|esic|2026-11',
  '2026-12-15|pt_gj|2026-11',
  '2026-12-20|gstr3b_m|2026-11',
  '2026-12-31|gstr9|FY2025-26',
  '2026-12-31|gstr9c|FY2025-26',
  '2027-01-06|wages|2026-12',
  '2027-01-07|tds_dep|2026-12',
];
check('T1 next 30 days', window.map(sig).sort().join(',') === [...expected].sort().join(','), window.map(sig).sort().join('\n'));
const gstr3b = on(window, 'gstr3b_m', '2026-11');
check('T1 GSTR-3B falls on a Sunday', !!gstr3b?.flagText?.includes('falls on a Sunday') && gstr3b.date === '2026-12-20');
check('T1 advance tax is the 75% instalment', (on(window, 'adv_tax', '2026-12')?.plain || '').includes('75%'));
check('T1 GSTR-9 and GSTR-9C both present', !!on(window, 'gstr9', 'FY2025-26') && !!on(window, 'gstr9c', 'FY2025-26'));
check('T1 wages shown on the 6th', (on(window, 'wages', '2026-12')?.plain || '').includes('before the 7th'));

const t2 = buildCalendar(sampleQrmp());
const q3 = (rule: string, period: string) => on(t2, rule, period);
check('T2 PMT-06 October is 25 Nov', q3('pmt06', '2026-10')?.date === '2026-11-25');
check('T2 PMT-06 November is 25 Dec', q3('pmt06', '2026-11')?.date === '2026-12-25');
check('T2 GSTR-1 Q3 is 13 Jan', q3('gstr1_q', '2026-Q3')?.date === '2027-01-13');
check('T2 GSTR-3B Q3 is 22 Jan', q3('gstr3b_q', '2026-Q3')?.date === '2027-01-22');
const adv = t2.filter((item) => item.ruleId === 'adv_tax').map((item) => item.date);
check('T2 advance tax only 15 Mar 2027', adv.length === 1 && adv[0] === '2027-03-15', adv.join(','));
check('T2 October PMT-06 is before 8 Dec', (q3('pmt06', '2026-10')?.date || '') < TODAY);

const t3 = buildCalendar(sampleQrmpUp());
check('T3 GSTR-3B Q3 is 24 Jan', on(t3, 'gstr3b_q', '2026-Q3')?.date === '2027-01-24');

const t4 = buildCalendar(sampleComposition());
check('T4 CMP-08 Q3 is 18 Jan 2027', on(t4, 'cmp08', '2026-Q3')?.date === '2027-01-18');
check('T4 GSTR-4 FY 2026-27 is 30 Jun 2027', on(t4, 'gstr4', 'FY2026-27')?.date === '2027-06-30');

const t5 = buildCalendar(sampleSmallTurnover());
const gstr9 = on(t5, 'gstr9', 'FY2025-26');
check('T5 GSTR-9 optional', !!gstr9?.optional && (gstr9.plain.includes('optional') || gstr9.plain.includes('not required')));
check('T5 no GSTR-9C', !t5.some((item) => item.ruleId === 'gstr9c'));

const t6 = buildCalendar(sampleTds());
check('T6 Q3 statement 31 Jan 2027', on(t6, 'tds_ret', '2026-Q3')?.date === '2027-01-31');
check('T6 Form 131 for Q3 is 15 Feb 2027', on(t6, 'tds_cert', '2026-Q3')?.date === '2027-02-15');
check('T6 March TDS deposit is 30 Apr 2027', on(t6, 'tds_dep', '2027-03')?.date === '2027-04-30');

check('T7 15 Dec 2026 is Tuesday', weekdayName('2026-12-15') === 'Tuesday' && weekdayIndex('2026-12-15') === new Date(Date.UTC(2026, 11, 15)).getUTCDay());
const febDeposit = on(t6, 'tds_dep', '2027-01');
check('T7 7 Feb 2027 is Sunday and flagged', febDeposit?.date === '2027-02-07' && !!febDeposit.flagText?.includes('falls on a Sunday') && weekdayIndex('2027-02-07') === 0);

const t8 = buildCalendar(sampleCompany(), [{
  ruleId: 'gstr9', period: 'FY2025-26', oldDate: '2026-12-31', newDate: '2027-01-31', announcedOn: '2026-12-20', source: 'Sample extension order',
}]);
const moved = on(t8, 'gstr9', 'FY2025-26');
check('T8 GSTR-9 moves to 31 Jan 2027', moved?.date === '2027-01-31' && moved.originalDate === '2026-12-31');
check('T8 extended note keeps the old date', !!moved?.extendedNote?.includes('Extended') && !!moved.extendedNote.includes('31 December 2026') && !!moved.extendedNote.includes('31 January 2027'));

const advItem = on(t1, 'adv_tax', '2026-12');
const ics = occurrencesToIcs(advItem ? [advItem] : []);
check('T9 DTSTART', ics.includes('DTSTART;VALUE=DATE:20261215'));
check('T9 stable UID', ics.includes('UID:adv_tax-2026-12@bizgenix.ai'));
check('T9 two reminders', ics.split('BEGIN:VALARM').length - 1 === 2 && ics.includes('TRIGGER:-P3D') && ics.includes('TRIGGER:-P1D'));
const again = occurrencesToIcs(advItem ? [advItem] : []);
check('T9 UID does not change on a second export', again === ics);
const bare = ics.replace(/\r\n/g, '');
check('T9 CRLF only', ics.includes('\r\n') && !bare.includes('\n') && !bare.includes('\r'));
const tooLong = ics.split('\r\n').filter((line) => new TextEncoder().encode(line).length > 75);
check('T9 lines fold at 75 octets', tooLong.length === 0, tooLong[0] || '');

const dec = between(t1, '2026-12-01', '2026-12-31');
check('December still holds 15 Dec, 20 Dec and 31 Dec', ['2026-12-15', '2026-12-20', '2026-12-31'].every((date) => dec.some((item) => item.date === date)));

if (failed) {
  console.error(`\n${failed} failed`);
  process.exit(1);
}
console.log('\nall compliance calendar checks passed');
