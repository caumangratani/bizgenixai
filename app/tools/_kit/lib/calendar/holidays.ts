// National holidays we flag. A due date that lands on one is NOT moved (fact D10 is unverified).
export const NATIONAL_HOLIDAYS: Record<string, string> = {
  '2026-01-26': 'Republic Day',
  '2026-08-15': 'Independence Day',
  '2026-10-02': 'Gandhi Jayanti',
  '2027-01-26': 'Republic Day',
  '2027-08-15': 'Independence Day',
  '2027-10-02': 'Gandhi Jayanti',
  '2028-01-26': 'Republic Day',
};

/** QRMP GSTR-3B Category I states: due on the 22nd. Everyone else: the 24th. Fact D2. */
const CATEGORY_I = new Set([
  'gujarat',
  'maharashtra',
  'karnataka',
  'goa',
  'kerala',
  'tamil nadu',
  'telangana',
  'andhra pradesh',
  'madhya pradesh',
  'chhattisgarh',
  'dadra and nagar haveli and daman and diu',
  'dadra and nagar haveli',
  'daman and diu',
  'puducherry',
  'andaman and nicobar islands',
  'lakshadweep',
]);

const ALIASES: Record<string, string> = {
  tn: 'tamil nadu',
  mp: 'madhya pradesh',
  ap: 'andhra pradesh',
  daman: 'daman and diu',
  dnh: 'dadra and nagar haveli',
  'daman and dnh': 'dadra and nagar haveli and daman and diu',
  'dadra': 'dadra and nagar haveli',
  pondicherry: 'puducherry',
  andaman: 'andaman and nicobar islands',
  'a&n': 'andaman and nicobar islands',
  'andaman and nicobar': 'andaman and nicobar islands',
};

export function normalState(state: string): string {
  const key = state.trim().toLowerCase().replace(/\./g, '').replace(/\s+/g, ' ');
  return ALIASES[key] || key;
}

export function qrmpGstr3bDay(state: string): 22 | 24 {
  return CATEGORY_I.has(normalState(state)) ? 22 : 24;
}
