import { calculateTds, depositDueDate, type Payee, type TdsResult } from './calc';
import { checkPan } from './pan';
import { tdsRule, type NatureKey } from './rules';

export type BulkRow = {
  row: number;
  date: string;
  party: string;
  pan: string;
  nature: NatureKey;
  amount: number;
  gst: number;
  payee: Payee;
};

export type BulkLine = BulkRow & {
  result: TdsResult;
  panStatus: ReturnType<typeof checkPan>;
  error?: string;
};

export type ChallanLine = {
  month: string;
  code: string;
  section: string;
  nature: string;
  tds: number;
  due: string;
};

export type BulkSummary = {
  lines: BulkLine[];
  errors: { row: number; message: string }[];
  parties: { party: string; pan: string; tds: number; bills: number }[];
  challans: ChallanLine[];
  missed: { party: string; row: number; why: string }[];
};

export function runBulk(rows: BulkRow[], opts?: { excludeGst?: boolean; specifiedPerson?: boolean; buyerTurnoverAbove10Cr?: boolean }): BulkSummary {
  const sorted = [...rows].sort((a, b) => a.party.localeCompare(b.party) || a.nature.localeCompare(b.nature) || a.date.localeCompare(b.date) || a.row - b.row);
  const state = new Map<string, { paid: number; taxed: number }>();
  const lines: BulkLine[] = [];
  const errors: { row: number; message: string }[] = [];

  for (const row of sorted) {
    if (!row.date) {
      errors.push({ row: row.row, message: `Row ${row.row} has no date. Fix it in your file or delete the row.` });
      continue;
    }
    if (!row.party) {
      errors.push({ row: row.row, message: `Row ${row.row} has no party name.` });
      continue;
    }
    if (!(row.amount > 0)) {
      errors.push({ row: row.row, message: `Row ${row.row} has no amount.` });
      continue;
    }
    const key = `${row.party.trim().toLowerCase()}|${row.nature}`;
    const prev = state.get(key) ?? { paid: 0, taxed: 0 };
    const pan = checkPan(row.pan);
    const hasPan = pan.status === 'valid' || pan.status === 'warning';
    const used = calculateTds({
      nature: row.nature,
      payee: row.payee,
      pan: hasPan,
      bill: row.amount,
      gst: row.gst,
      excludeGst: opts?.excludeGst !== false,
      paidSoFar: prev.paid,
      alreadyTaxedBase: prev.taxed,
      creditDate: row.date,
      paymentDate: row.date,
      deductedDate: row.date,
      specifiedPerson: opts?.specifiedPerson !== false,
      buyerTurnoverAbove10Cr: opts?.buyerTurnoverAbove10Cr !== false,
    });
    if (used.deduct) prev.taxed += used.base;
    prev.paid += opts?.excludeGst === false ? row.amount + row.gst : row.amount;
    state.set(key, prev);
    lines.push({ ...row, result: used, panStatus: pan });
  }

  const partiesMap = new Map<string, { party: string; pan: string; tds: number; bills: number }>();
  for (const line of lines) {
    const key = line.party.trim().toLowerCase();
    const cur = partiesMap.get(key) ?? { party: line.party, pan: line.pan, tds: 0, bills: 0 };
    cur.tds += line.result.tds;
    cur.bills += 1;
    if (!cur.pan && line.pan) cur.pan = line.pan;
    partiesMap.set(key, cur);
  }

  const challanMap = new Map<string, ChallanLine>();
  for (const line of lines) {
    if (!line.result.deduct) continue;
    const month = line.date.slice(0, 7);
    const code = line.result.code;
    const key = `${month}|${code}|${line.nature}`;
    const rule = tdsRule(line.nature);
    const due = depositDueDate(line.date, rule.challanCumStatement);
    const cur = challanMap.get(key) ?? { month, code, section: line.result.sectionText, nature: rule.label, tds: 0, due };
    cur.tds += line.result.tds;
    challanMap.set(key, cur);
  }

  const missed = lines
    .filter((line) => !line.result.deduct || line.panStatus.status === 'invalid' || line.panStatus.status === 'empty')
    .map((line) => ({ party: line.party, row: line.row, why: line.panStatus.status === 'empty' ? 'PAN missing' : line.panStatus.status === 'invalid' ? line.panStatus.message : line.result.why }));

  return {
    lines,
    errors,
    parties: [...partiesMap.values()].sort((a, b) => b.tds - a.tds || a.party.localeCompare(b.party)),
    challans: [...challanMap.values()].sort((a, b) => a.month.localeCompare(b.month) || a.code.localeCompare(b.code)),
    missed,
  };
}
