import { buildIcs, DEFAULT_REMINDERS, type IcsEvent } from '../ics';
import { buildXlsx, type XSheet } from '../gstreco/xlsx';
import type { Occurrence } from './types';

function uidPart(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function occurrencesToIcs(items: Occurrence[], clientName?: string): string {
  const prefix = clientName ? `${uidPart(clientName)}-` : '';
  const events: IcsEvent[] = items.map((item) => ({
    uid: `${prefix}${item.id}@bizgenix.ai`,
    start: item.date.replace(/-/g, ''),
    summary: clientName ? `${clientName}: ${item.title}` : item.title,
    description: [item.plain, item.periodLabel, item.penalty, item.verifyNote, item.extendedNote, item.sourceUrl].filter(Boolean).join('\n'),
    alarms: DEFAULT_REMINDERS,
  }));
  return buildIcs(events, clientName ? `${clientName} compliance dates` : 'Bizgenix compliance dates');
}

export function occurrencesWorkbook(items: Occurrence[], profileName: string): Uint8Array {
  const sheet: XSheet = {
    name: 'Due dates',
    widths: [14, 12, 22, 28, 42, 18, 36],
    rows: [
      ['Date', 'Weekday', 'Law', 'Item', 'What', 'Period', 'Note'],
      ...items.map((item) => [
        item.date,
        item.weekday,
        item.law,
        item.title,
        item.plain,
        item.periodLabel,
        [item.flagText, item.extendedNote, item.verifyNote, item.optional ? 'Optional' : '', item.expected ? 'Expected, please verify' : ''].filter(Boolean).join(' '),
      ]),
    ],
  };
  const cover: XSheet = {
    name: 'About',
    widths: [28, 80],
    rows: [
      ['Profile', profileName],
      ['Saved on', 'This file was downloaded from bizgenix.ai. Your profile is saved only on your device.'],
      ['Advice', 'This is a helper, not legal or tax advice. Confirm each date before you file.'],
    ],
  };
  return buildXlsx([cover, sheet]);
}
