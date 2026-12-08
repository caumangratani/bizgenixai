import { parseDate } from '../format';
import type { DocMode } from './types';

const ALLOWED = /^[A-Za-z0-9/-]*$/;

export type NumberCheck = { ok: boolean; length: number; problems: string[] };

/** Rule 46: up to 16 characters, letters, numbers, hyphen and slash, unique in the financial year. */
export function checkInvoiceNumber(raw: string): NumberCheck {
  const value = raw.trim();
  const problems: string[] = [];
  if (!value) problems.push('Enter a document number.');
  if (value && !ALLOWED.test(value)) problems.push('Only letters, numbers, - and / are allowed.');
  if (value.length > 16) problems.push(`${value.length} characters, limit 16.`);
  return { ok: problems.length === 0, length: value.length, problems };
}

/** Financial year label from a document date. April starts the year. 8 Dec 2026 → 26-27. */
export function fyLabel(iso: string): string {
  const d = parseDate(iso) ?? new Date();
  const start = d.getMonth() >= 3 ? d.getFullYear() : d.getFullYear() - 1;
  return `${String(start).slice(2)}-${String(start + 1).slice(2)}`;
}

export function nextNumber(existing: string[], prefix: string, fy: string, width: number): string {
  const safe = prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`^${safe}/${fy}/(\\d+)$`);
  let max = 0;
  for (const value of existing) {
    const match = value.trim().match(re);
    if (match) max = Math.max(max, parseInt(match[1], 10));
  }
  const serial = String(max + 1).padStart(Math.max(1, width), '0');
  return `${prefix}/${fy}/${serial}`;
}

export const SERIES_PREFIX: Record<DocMode, string> = {
  tax: 'INV',
  bill: 'BOS',
  proforma: 'PI',
  quote: 'Q',
  export: 'EXP',
  credit: 'CN',
  debit: 'DN',
};

export function suggestNumber(existing: string[], mode: DocMode, iso: string, prefix?: string, width = 4): string {
  return nextNumber(existing, prefix || SERIES_PREFIX[mode], fyLabel(iso), width);
}

export type Converted = { number: string; lines: unknown[]; reference: string };

export function convertQuotation<T>(quoteNumber: string, lines: T[], existingInvoiceNumbers: string[], prefix: string, fy: string, width: number): { number: string; lines: T[]; reference: string } {
  return {
    number: nextNumber(existingInvoiceNumbers, prefix, fy, width),
    lines: lines.map((line) => ({ ...(line as object) }) as T),
    reference: `Ref: ${quoteNumber}`,
  };
}
