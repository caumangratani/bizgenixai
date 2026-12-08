// PAN format AAAAA9999A. The 4th character is the holder type.
// The allowed list is the commonly published one. The tool asks you to verify it (fact note in the brief).

const HOLDERS: Record<string, string> = {
  P: 'Individual',
  C: 'Company',
  H: 'HUF',
  F: 'Firm',
  A: 'AOP',
  T: 'Trust',
  B: 'Body of individuals',
  L: 'Local authority',
  J: 'Artificial juridical person',
  G: 'Government',
};

export const PAN_HOLDER_CODES = Object.keys(HOLDERS).join(', ');

export type PanCheck = {
  pan: string;
  status: 'empty' | 'valid' | 'warning' | 'invalid';
  holder?: string;
  holderCode?: string;
  message: string;
};

export function checkPan(raw: string): PanCheck {
  const pan = raw.trim().toUpperCase();
  if (!pan) return { pan: '', status: 'empty', message: 'PAN is missing.' };
  if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) {
    return { pan, status: 'invalid', message: `PAN ${pan} is not in the form AAAAA9999A (${pan.length} characters).` };
  }
  const holderCode = pan[3];
  const holder = HOLDERS[holderCode];
  if (!holder) {
    return {
      pan, status: 'warning', holderCode,
      message: `4th character ${holderCode} is not a holder type (allowed ${PAN_HOLDER_CODES}; please verify this list).`,
    };
  }
  return { pan, status: 'valid', holder, holderCode, message: `Valid format. 4th character ${holderCode} is ${holder}.` };
}
