// Hand-written iCalendar (RFC 5545). CRLF line endings, fold at 75 octets.

export type IcsAlarm = { trigger: string; description: string };

export type IcsEvent = {
  uid: string;
  /** YYYYMMDD all-day start. */
  start: string;
  summary: string;
  description: string;
  alarms?: IcsAlarm[];
};

const enc = new TextEncoder();

export function foldIcsLine(line: string): string {
  const chars = [...line];
  const out: string[] = [];
  let current = '';
  let currentBytes = 0;
  for (const ch of chars) {
    const n = enc.encode(ch).length;
    const max = out.length === 0 ? 75 : 74;
    if (current && currentBytes + n > max) {
      out.push(current);
      current = ch;
      currentBytes = n;
    } else {
      current += ch;
      currentBytes += n;
    }
  }
  if (current) out.push(current);
  return out.map((part, i) => (i === 0 ? part : ` ${part}`)).join('\r\n');
}

export function icsEscape(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r\n|\n|\r/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

function nextDate(yyyymmdd: string): string {
  const y = +yyyymmdd.slice(0, 4);
  const m = +yyyymmdd.slice(4, 6);
  const d = +yyyymmdd.slice(6, 8);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + 1);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${dt.getUTCFullYear()}${p(dt.getUTCMonth() + 1)}${p(dt.getUTCDate())}`;
}

function eventBlock(event: IcsEvent): string[] {
  const lines = [
    'BEGIN:VEVENT',
    `UID:${event.uid}`,
    `DTSTAMP:${event.start}T000000Z`,
    `DTSTART;VALUE=DATE:${event.start}`,
    `DTEND;VALUE=DATE:${nextDate(event.start)}`,
    `SUMMARY:${icsEscape(event.summary)}`,
    `DESCRIPTION:${icsEscape(event.description)}`,
  ];
  for (const alarm of event.alarms ?? []) {
    lines.push(
      'BEGIN:VALARM',
      `TRIGGER:${alarm.trigger}`,
      'ACTION:DISPLAY',
      `DESCRIPTION:${icsEscape(alarm.description)}`,
      'END:VALARM',
    );
  }
  lines.push('END:VEVENT');
  return lines;
}

/** One calendar file. All-day events, reminders default to 3 days and 1 day before. */
export function buildIcs(events: IcsEvent[], calendarName = 'Bizgenix compliance dates'): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bizgenix AI//Compliance Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${icsEscape(calendarName)}`,
    ...events.flatMap(eventBlock),
    'END:VCALENDAR',
  ];
  return `${lines.map(foldIcsLine).join('\r\n')}\r\n`;
}

export const DEFAULT_REMINDERS: IcsAlarm[] = [
  { trigger: '-P3D', description: 'Due in 3 days' },
  { trigger: '-P1D', description: 'Due tomorrow' },
];
