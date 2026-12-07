export const STATES: [string, string][] = [
  ['01', 'Jammu and Kashmir'], ['02', 'Himachal Pradesh'], ['03', 'Punjab'], ['04', 'Chandigarh'], ['05', 'Uttarakhand'], ['06', 'Haryana'],
  ['07', 'Delhi'], ['08', 'Rajasthan'], ['09', 'Uttar Pradesh'], ['10', 'Bihar'], ['11', 'Sikkim'], ['12', 'Arunachal Pradesh'], ['13', 'Nagaland'],
  ['14', 'Manipur'], ['15', 'Mizoram'], ['16', 'Tripura'], ['17', 'Meghalaya'], ['18', 'Assam'], ['19', 'West Bengal'], ['20', 'Jharkhand'],
  ['21', 'Odisha'], ['22', 'Chhattisgarh'], ['23', 'Madhya Pradesh'], ['24', 'Gujarat'], ['25', 'Daman and Diu (old code)'],
  ['26', 'Dadra and Nagar Haveli and Daman and Diu'], ['27', 'Maharashtra'], ['28', 'Andhra Pradesh (old code)'], ['29', 'Karnataka'], ['30', 'Goa'],
  ['31', 'Lakshadweep'], ['32', 'Kerala'], ['33', 'Tamil Nadu'], ['34', 'Puducherry'], ['35', 'Andaman and Nicobar Islands'], ['36', 'Telangana'],
  ['37', 'Andhra Pradesh'], ['38', 'Ladakh'], ['97', 'Other Territory'], ['99', 'Centre Jurisdiction'],
];
export const stateName = (code: string) => STATES.find(([c]) => c === code)?.[1];
const CH = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function gstinCheckChar(first14: string): string {
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    const v = CH.indexOf(first14[i]);
    const p = v * (i % 2 === 0 ? 1 : 2);
    sum += Math.floor(p / 36) + (p % 36);
  }
  return CH[(36 - (sum % 36)) % 36];
}

export type GstinCheck = { input: string; gstin: string; ok: boolean; state?: string; pan?: string; problems: string[] };
export function checkGstin(raw: string): GstinCheck {
  const g = raw.trim().toUpperCase().replace(/\s/g, '');
  const problems: string[] = [];
  if (g.length !== 15) problems.push(`Has ${g.length} characters; a GSTIN has 15.`);
  else {
    if (!/^[0-9]{2}/.test(g)) problems.push('Must start with a 2-digit state code.');
    else if (!stateName(g.slice(0, 2))) problems.push(`State code ${g.slice(0, 2)} is not a valid GST state code.`);
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(g.slice(2, 12))) problems.push('Characters 3–12 should be a PAN (5 letters, 4 digits, 1 letter).');
    if (!/^[1-9A-Z]$/.test(g[12])) problems.push('Character 13 (registration number) must be 1–9 or A–Z.');
    if (g[13] !== 'Z') problems.push('Character 14 is normally "Z".');
    if (/^[0-9A-Z]{14}$/.test(g.slice(0, 14)) && gstinCheckChar(g.slice(0, 14)) !== g[14])
      problems.push(`Check digit does not match (expected ${gstinCheckChar(g.slice(0, 14))}). Likely a typo.`);
  }
  return { input: raw, gstin: g, ok: problems.length === 0, state: stateName(g.slice(0, 2)), pan: g.slice(2, 12), problems };
}
