import { amountInWords, type CurrencyCode } from '../format';
import type { ComputeInput, DocMode, DocTotals, HsnRow, LineIn, LineOut, RateKind } from './types';

/** Half-up to the nearest paisa. */
export function rupeesToPaise(n: number): number {
  if (!isFinite(n)) return 0;
  const sign = n < 0 ? -1 : 1;
  return sign * Math.round(Math.abs(n) * 100 + 1e-8);
}

export function paiseToRupees(p: number): number {
  return Math.round(p) / 100;
}

function percentOfPaise(paise: number, percent: number): number {
  if (!percent || !paise) return 0;
  const sign = paise < 0 ? -1 : 1;
  return sign * Math.round((Math.abs(paise) * percent) / 100);
}

/** Union territories that charge UTGST rather than SGST. Delhi, Puducherry and Jammu & Kashmir use SGST. */
export const UTGST_CODES = new Set(['04', '26', '31', '35', '38']);

export const EXPORT_LUT = 'SUPPLY MEANT FOR EXPORT UNDER BOND OR LETTER OF UNDERTAKING WITHOUT PAYMENT OF INTEGRATED TAX';
export const EXPORT_WITH_TAX = 'SUPPLY MEANT FOR EXPORT ON PAYMENT OF INTEGRATED TAX';
export const SEZ_LUT = 'SUPPLY TO SEZ UNIT OR SEZ DEVELOPER FOR AUTHORISED OPERATIONS UNDER BOND OR LETTER OF UNDERTAKING WITHOUT PAYMENT OF INTEGRATED TAX';
export const SEZ_WITH_TAX = 'SUPPLY MEANT FOR EXPORT/SUPPLY TO SEZ UNIT OR SEZ DEVELOPER FOR AUTHORISED OPERATIONS ON PAYMENT OF INTEGRATED TAX';

const TITLES: Record<DocMode, string> = {
  tax: 'Tax Invoice',
  bill: 'Bill of Supply',
  proforma: 'Proforma Invoice',
  quote: 'Quotation',
  export: 'Export Invoice',
  credit: 'Credit Note',
  debit: 'Debit Note',
};

export function documentTitle(mode: DocMode): string {
  return TITLES[mode];
}

export function rateLabel(kind: RateKind, gstRate: number): string {
  if (kind === 'exempt') return 'Exempt';
  if (kind === 'nil') return 'Nil rated';
  if (kind === 'nongst') return 'Non-GST';
  return `${trimRate(gstRate)}%`;
}

function trimRate(n: number): string {
  return String(Math.round(n * 100) / 100);
}

function splitIntra(taxPaise: number, ut: boolean): { cgst: number; sgst: number; utgst: number; igst: number } {
  const abs = Math.abs(taxPaise);
  const sign = taxPaise < 0 ? -1 : 1;
  const first = Math.ceil(abs / 2);
  const second = abs - first;
  if (ut) return { cgst: sign * first, sgst: 0, utgst: sign * second, igst: 0 };
  return { cgst: sign * first, sgst: sign * second, utgst: 0, igst: 0 };
}

function allocate(bases: number[], discountRupees: number): number[] {
  const base = bases.map(rupeesToPaise);
  const total = base.reduce((s, n) => s + Math.max(0, n), 0);
  const want = rupeesToPaise(discountRupees);
  if (total <= 0 || want <= 0) return bases.map(() => 0);
  const capped = Math.min(want, total);
  const out: number[] = [];
  let used = 0;
  const positive = base.map((n) => Math.max(0, n));
  for (let i = 0; i < positive.length; i++) {
    if (i === positive.length - 1) out.push(capped - used);
    else {
      const share = Math.floor((capped * positive[i]) / total);
      out.push(share);
      used += share;
    }
  }
  return out;
}

function lineKind(line: LineIn, bill: boolean): RateKind {
  if (bill) return 'exempt';
  return line.kind ?? 'tax';
}

export function computeDocument(input: ComputeInput): DocTotals {
  const mode = input.mode;
  const bill = mode === 'bill';
  const priceMode = input.priceMode ?? 'exclusive';
  const supply = input.supply ?? (mode === 'export' ? 'export' : 'domestic');
  const exportPay = input.exportPay ?? 'lut';
  const currency: CurrencyCode = input.currency ?? (supply === 'export' ? 'INR' : 'INR');
  const zeroRated = (supply === 'export' || supply === 'sez') && exportPay === 'lut';
  const inter = zeroRated || supply === 'export' || supply === 'sez' || input.sellerState !== input.placeOfSupply || input.placeOfSupply === 'XX';
  const intra = !inter && !zeroRated && supply === 'domestic';
  const ut = intra && UTGST_CODES.has(input.placeOfSupply);
  const showTax = !bill;

  const prepared = input.lines.map((line) => {
    const kind = lineKind(line, bill);
    const gstRate = kind === 'tax' && !bill ? (line.gstRate ?? 0) : 0;
    const cessPct = kind === 'tax' && !bill && !zeroRated ? (line.cessPct ?? 0) : 0;
    const gross = rupeesToPaise(line.qty * line.rate);
    const pct = line.discountPct ?? 0;
    const amt = line.discountAmt ?? 0;
    let disc = pct ? percentOfPaise(gross, pct) : rupeesToPaise(amt);
    if (Math.abs(disc) > Math.abs(gross)) disc = gross;
    const net = gross - disc;
    return { line, kind, gstRate, cessPct, disc, net };
  });

  const docDisc = !bill && priceMode === 'exclusive' ? allocate(prepared.map((p) => paiseToRupees(p.net)), input.docDiscount ?? 0) : prepared.map(() => 0);

  const lines: LineOut[] = prepared.map((p, i) => {
    const taxableBase = p.net - docDisc[i];
    let taxable = taxableBase;
    let gstTax = 0;
    let cess = 0;
    if (p.kind !== 'tax' || bill || zeroRated || p.gstRate <= 0 && (p.cessPct ?? 0) <= 0) {
      taxable = taxableBase;
      gstTax = 0;
      cess = 0;
    } else if (priceMode === 'inclusive') {
      const divisor = 1 + (p.gstRate + p.cessPct) / 100;
      const taxableRupees = paiseToRupees(taxableBase) / divisor;
      taxable = rupeesToPaise(taxableRupees);
      const bundle = taxableBase - taxable;
      if (p.cessPct > 0 && p.gstRate + p.cessPct > 0) {
        gstTax = Math.round((bundle * p.gstRate) / (p.gstRate + p.cessPct));
        cess = bundle - gstTax;
      } else {
        gstTax = bundle;
      }
    } else {
      taxable = taxableBase;
      gstTax = percentOfPaise(taxable, p.gstRate);
      cess = percentOfPaise(taxable, p.cessPct);
    }
    const parts = intra ? splitIntra(gstTax, ut) : { cgst: 0, sgst: 0, utgst: 0, igst: gstTax };
    return {
      description: p.line.description,
      hsn: p.line.hsn,
      qty: p.line.qty,
      unit: p.line.unit || 'Nos',
      rate: p.line.rate,
      discount: paiseToRupees(p.disc + docDisc[i]),
      gstRate: p.kind === 'tax' ? (p.line.gstRate ?? 0) : 0,
      kind: p.kind,
      rateLabel: rateLabel(p.kind, p.kind === 'tax' ? (p.line.gstRate ?? 0) : 0),
      cessPct: p.cessPct,
      taxable: paiseToRupees(taxable),
      cgst: paiseToRupees(parts.cgst),
      sgst: paiseToRupees(parts.sgst),
      utgst: paiseToRupees(parts.utgst),
      igst: paiseToRupees(parts.igst),
      cess: paiseToRupees(cess),
      tax: paiseToRupees(gstTax),
    };
  });

  const sum = (pick: (l: LineOut) => number) => paiseToRupees(lines.reduce((s, l) => s + rupeesToPaise(pick(l)), 0));
  const taxable = sum((l) => l.taxable);
  const cgst = sum((l) => l.cgst);
  const sgst = sum((l) => l.sgst);
  const utgst = sum((l) => l.utgst);
  const igst = sum((l) => l.igst);
  const cess = sum((l) => l.cess);
  const taxAll = paiseToRupees(rupeesToPaise(cgst) + rupeesToPaise(sgst) + rupeesToPaise(utgst) + rupeesToPaise(igst));
  const tcsBase = rupeesToPaise(taxable) + rupeesToPaise(taxAll) + rupeesToPaise(cess);
  const tcs = percentOfPaise(tcsBase, input.tcsPct ?? 0);
  const before = (input.reverseCharge ? rupeesToPaise(taxable) + rupeesToPaise(cess) : tcsBase) + tcs;
  const beforeRupees = paiseToRupees(before);
  const roundedPaise = input.roundOff ? Math.round(before / 100) * 100 : before;
  const roundOff = paiseToRupees(roundedPaise - before);

  const hsnMap = new Map<string, HsnRow>();
  for (const line of lines) {
    const key = `${line.hsn}|${line.rateLabel}`;
    const row = hsnMap.get(key) ?? { hsn: line.hsn || '—', rateLabel: line.rateLabel, taxable: 0, cgst: 0, sgst: 0, utgst: 0, igst: 0, cess: 0 };
    row.taxable = paiseToRupees(rupeesToPaise(row.taxable) + rupeesToPaise(line.taxable));
    row.cgst = paiseToRupees(rupeesToPaise(row.cgst) + rupeesToPaise(line.cgst));
    row.sgst = paiseToRupees(rupeesToPaise(row.sgst) + rupeesToPaise(line.sgst));
    row.utgst = paiseToRupees(rupeesToPaise(row.utgst) + rupeesToPaise(line.utgst));
    row.igst = paiseToRupees(rupeesToPaise(row.igst) + rupeesToPaise(line.igst));
    row.cess = paiseToRupees(rupeesToPaise(row.cess) + rupeesToPaise(line.cess));
    hsnMap.set(key, row);
  }

  let endorsement: string | null = null;
  if (supply === 'export') endorsement = exportPay === 'lut' ? EXPORT_LUT : EXPORT_WITH_TAX;
  if (supply === 'sez') endorsement = exportPay === 'lut' ? SEZ_LUT : SEZ_WITH_TAX;

  return {
    title: documentTitle(mode),
    showTax,
    intra,
    useUtgst: ut,
    lines,
    taxable,
    cgst,
    sgst,
    utgst,
    igst,
    cess: paiseToRupees(rupeesToPaise(cess)),
    tcs: paiseToRupees(tcs),
    totalBeforeRound: beforeRupees,
    roundOff,
    payable: paiseToRupees(roundedPaise),
    hsn: [...hsnMap.values()],
    endorsement,
    reverseCharge: !!input.reverseCharge,
    currency,
  };
}

export function wordsFor(totals: DocTotals): string {
  return amountInWords(totals.payable, totals.currency);
}

export const GST_RATE_CHOICES: { value: string; label: string; kind: RateKind; rate: number }[] = [
  { value: '0', label: '0%', kind: 'tax', rate: 0 },
  { value: '0.25', label: '0.25%', kind: 'tax', rate: 0.25 },
  { value: '1.5', label: '1.5%', kind: 'tax', rate: 1.5 },
  { value: '3', label: '3%', kind: 'tax', rate: 3 },
  { value: '5', label: '5%', kind: 'tax', rate: 5 },
  { value: '18', label: '18%', kind: 'tax', rate: 18 },
  { value: '40', label: '40%', kind: 'tax', rate: 40 },
  { value: 'exempt', label: 'Exempt', kind: 'exempt', rate: 0 },
  { value: 'nil', label: 'Nil rated', kind: 'nil', rate: 0 },
  { value: 'nongst', label: 'Non-GST', kind: 'nongst', rate: 0 },
  { value: '12', label: '12% (older document)', kind: 'tax', rate: 12 },
  { value: '28', label: '28% (older document)', kind: 'tax', rate: 28 },
];

export function choiceFromRate(kind: RateKind | undefined, rate: number | undefined): string {
  if (kind === 'exempt' || kind === 'nil' || kind === 'nongst') return kind;
  const found = GST_RATE_CHOICES.find((c) => c.kind === 'tax' && c.rate === (rate ?? 18));
  return found ? found.value : String(rate ?? 18);
}
