// Ratio, Schedule III note, working capital and indirect cash flow.
// Averages use opening and closing when last year is given, otherwise closing.
// Division by zero is a dash, not a number.

export type Unit = 'rupee' | 'lakh';

export type Figures = {
  revenue: number;
  otherIncome: number;
  cogs: number;
  /** Employee cost plus other expenses, excluding depreciation, finance cost and tax. */
  operatingExpenses: number;
  depreciation: number;
  financeCost: number;
  tax: number;
  equity: number;
  equityOpening?: number;
  ltBorrowings: number;
  stBorrowings: number;
  currentMaturities: number;
  tradePayables: number;
  tradePayablesOpening?: number;
  otherCurrentLiabilities: number;
  otherCurrentLiabilitiesOpening?: number;
  fixedAssets: number;
  inventory: number;
  inventoryOpening?: number;
  receivables: number;
  receivablesOpening?: number;
  cash: number;
  otherCurrentAssets: number;
  otherCurrentAssetsOpening?: number;
  principalRepaid: number;
  leasePayments: number;
  /** Share of revenue that is on credit. Default 1. */
  creditSalesShare: number;
  investments: number;
  investmentsOpening?: number;
  investmentIncome: number;
  deferredTax: number;
};

export type RatioRow = {
  id: string;
  name: string;
  section: 'Schedule III' | 'Liquidity' | 'Profitability' | 'Efficiency' | 'Leverage';
  scheduleIII: boolean;
  /** Unrounded. Null when the ratio cannot be computed. */
  value: number | null;
  display: string;
  formula: string;
  worked: string;
  meaning: string;
  /** Percent change vs last year, unrounded. */
  changePct: number | null;
  changeDisplay: string;
  reasonRequired: boolean;
  note?: string;
};

export type Analysis = {
  rows: RatioRow[];
  derived: Derived;
  health: string[];
  biggestLever: string;
  scheduleIII: RatioRow[];
};

export type Derived = {
  ebitda: number;
  ebit: number;
  pbt: number;
  pat: number;
  currentAssets: number;
  currentLiabilities: number;
  debt: number;
  netWorkingCapital: number;
  purchases: number;
  creditSales: number;
  openingsMissing: boolean;
  loss: boolean;
  operatingCashFlow: number | null;
  operatingCashFlowBeforeTax: number | null;
  cashFlowNote: string;
};

const MONEY_KEYS: (keyof Figures)[] = [
  'revenue', 'otherIncome', 'cogs', 'operatingExpenses', 'depreciation', 'financeCost', 'tax',
  'equity', 'equityOpening', 'ltBorrowings', 'stBorrowings', 'currentMaturities', 'tradePayables',
  'tradePayablesOpening', 'otherCurrentLiabilities', 'otherCurrentLiabilitiesOpening', 'fixedAssets',
  'inventory', 'inventoryOpening', 'receivables', 'receivablesOpening', 'cash', 'otherCurrentAssets',
  'otherCurrentAssetsOpening', 'principalRepaid', 'leasePayments', 'investments', 'investmentsOpening',
  'investmentIncome', 'deferredTax',
];

export function emptyFigures(): Figures {
  return {
    revenue: 0, otherIncome: 0, cogs: 0, operatingExpenses: 0, depreciation: 0, financeCost: 0, tax: 0,
    equity: 0, ltBorrowings: 0, stBorrowings: 0, currentMaturities: 0, tradePayables: 0,
    otherCurrentLiabilities: 0, fixedAssets: 0, inventory: 0, receivables: 0, cash: 0, otherCurrentAssets: 0,
    principalRepaid: 0, leasePayments: 0, creditSalesShare: 1, investments: 0, investmentIncome: 0, deferredTax: 0,
  };
}

export function scaleFigures(figures: Figures, factor: number): Figures {
  const next = { ...figures };
  for (const key of MONEY_KEYS) {
    const value = next[key];
    if (typeof value === 'number') (next[key] as number) = value * factor;
  }
  return next;
}

export function roundTo(n: number, places: number): number {
  const f = 10 ** places;
  return Math.round((n + Number.EPSILON) * f) / f;
}

const num = (n: number, places: number) => roundTo(n, places).toFixed(places);
const pct1 = (n: number) => `${num(n * 100, 1)}%`;

function average(closing: number, opening: number | undefined): { value: number; usedClosing: boolean } {
  if (opening == null) return { value: closing, usedClosing: true };
  return { value: (opening + closing) / 2, usedClosing: false };
}

function change(current: number | null, prior: number | undefined): { pct: number | null; display: string; reason: boolean } {
  if (current == null || prior == null || !isFinite(prior) || prior === 0) {
    return { pct: null, display: prior === 0 ? 'last year was zero' : '–', reason: false };
  }
  const pct = ((current - prior) / Math.abs(prior)) * 100;
  const reason = Math.abs(pct) > 25;
  const sign = pct > 0 ? '+' : '';
  return { pct, display: `${sign}${num(pct, 1)}%`, reason };
}

export function derive(f: Figures): Derived {
  const ebitda = f.revenue - f.cogs - f.operatingExpenses;
  const ebit = ebitda - f.depreciation + f.otherIncome;
  const pbt = ebit - f.financeCost;
  const pat = pbt - f.tax;
  const currentAssets = f.inventory + f.receivables + f.cash + f.otherCurrentAssets;
  const currentLiabilities = f.stBorrowings + f.currentMaturities + f.tradePayables + f.otherCurrentLiabilities;
  const debt = f.ltBorrowings + f.stBorrowings + f.currentMaturities;
  const inv = average(f.inventory, f.inventoryOpening);
  const purchases = f.inventoryOpening == null ? f.cogs : f.cogs + f.inventory - f.inventoryOpening;
  const openingsMissing = f.equityOpening == null || f.inventoryOpening == null || f.receivablesOpening == null || f.tradePayablesOpening == null;
  const dInv = f.inventoryOpening == null ? 0 : f.inventory - f.inventoryOpening;
  const dRec = f.receivablesOpening == null ? 0 : f.receivables - f.receivablesOpening;
  const dPay = f.tradePayablesOpening == null ? 0 : f.tradePayables - f.tradePayablesOpening;
  const dOca = f.otherCurrentAssetsOpening == null ? 0 : f.otherCurrentAssets - f.otherCurrentAssetsOpening;
  const dOcl = f.otherCurrentLiabilitiesOpening == null ? 0 : f.otherCurrentLiabilities - f.otherCurrentLiabilitiesOpening;
  const beforeTax = pbt + f.depreciation + f.financeCost - dInv - dRec - dOca + dPay + dOcl;
  const cashFlowNote = openingsMissing
    ? 'Where last year is blank, that change is taken as zero and the average uses the closing figure.'
    : 'Operating cash flow adds back depreciation and finance cost, then the change in working capital, then subtracts tax.';
  return {
    ebitda, ebit, pbt, pat, currentAssets, currentLiabilities, debt,
    netWorkingCapital: currentAssets - currentLiabilities,
    purchases, creditSales: f.revenue * (f.creditSalesShare || 0),
    openingsMissing, loss: pat < 0,
    operatingCashFlowBeforeTax: beforeTax,
    operatingCashFlow: beforeTax - f.tax,
    cashFlowNote: inv.usedClosing && f.inventoryOpening == null ? cashFlowNote : cashFlowNote,
  };
}

type PriorMap = Partial<Record<string, number>>;

function row(partial: Omit<RatioRow, 'changePct' | 'changeDisplay' | 'reasonRequired'> & { prior?: number }): RatioRow {
  const ch = change(partial.value, partial.prior);
  return { ...partial, changePct: ch.pct, changeDisplay: ch.display, reasonRequired: ch.reason };
}

export function analyse(current: Figures, priorRatios: PriorMap = {}): Analysis {
  const d = derive(current);
  const ca = d.currentAssets;
  const cl = d.currentLiabilities;
  const noInventory = current.inventory === 0 && (current.inventoryOpening == null || current.inventoryOpening === 0);
  const avgEquity = average(current.equity, current.equityOpening);
  const avgInv = average(current.inventory, current.inventoryOpening);
  const avgRec = average(current.receivables, current.receivablesOpening);
  const avgPay = average(current.tradePayables, current.tradePayablesOpening);
  const avgInvst = average(current.investments, current.investmentsOpening);
  const creditSales = d.creditSales;
  const capitalEmployed = current.equity + d.debt + current.deferredTax;

  const ratio = (numr: number, den: number): number | null => (den === 0 ? null : numr / den);

  const currentRatio = ratio(ca, cl);
  const quick = ratio(ca - current.inventory, cl);
  const cashRatio = ratio(current.cash, cl);
  let debtEquity: number | null = null;
  let debtEquityDisplay = '–';
  let debtNote: string | undefined;
  if (current.equity < 0) {
    debtNote = 'negative net worth';
    debtEquityDisplay = 'negative net worth';
  } else if (current.equity === 0) {
    debtNote = 'equity is zero';
  } else {
    debtEquity = d.debt / current.equity;
    debtEquityDisplay = num(debtEquity, 2);
  }

  const dscrDen = current.financeCost + current.leasePayments + current.principalRepaid;
  const dscr = dscrDen === 0 ? null : (d.pat + current.depreciation + current.financeCost) / dscrDen;
  const roe = avgEquity.value === 0 ? null : d.pat / avgEquity.value;
  const invTurn = noInventory || avgInv.value === 0 || current.cogs === 0 ? null : current.cogs / avgInv.value;
  const invDays = invTurn == null ? null : (avgInv.value / current.cogs) * 365;
  const recTurn = avgRec.value === 0 || creditSales === 0 ? null : creditSales / avgRec.value;
  const debtorDays = recTurn == null ? null : (avgRec.value / creditSales) * 365;
  const payTurn = avgPay.value === 0 || d.purchases === 0 ? null : d.purchases / avgPay.value;
  const creditorDays = payTurn == null ? null : (avgPay.value / d.purchases) * 365;
  const cashCycle = debtorDays != null && invDays != null && creditorDays != null ? debtorDays + invDays - creditorDays : null;
  const nwc = d.netWorkingCapital;
  const netCapital = nwc === 0 ? null : current.revenue / nwc;
  const netProfit = current.revenue === 0 ? null : d.pat / current.revenue;
  const roce = capitalEmployed === 0 ? null : d.ebit / capitalEmployed;
  const roi = current.investments === 0 && current.investmentIncome === 0 ? null : (avgInvst.value === 0 ? null : current.investmentIncome / avgInvst.value);
  const gross = current.revenue === 0 ? null : (current.revenue - current.cogs) / current.revenue;
  const ebitdaMargin = current.revenue === 0 ? null : d.ebitda / current.revenue;
  const operating = current.revenue === 0 ? null : d.ebit / current.revenue;
  const pbtMargin = current.revenue === 0 ? null : d.pbt / current.revenue;
  const interestCover = current.financeCost === 0 ? null : d.ebit / current.financeCost;
  const debtToEbitda = d.ebitda === 0 ? null : d.debt / d.ebitda;
  const fixedAssetTurn = current.fixedAssets === 0 ? null : current.revenue / current.fixedAssets;

  const showTimes = (v: number | null, extra?: string) => (v == null ? '–' : `${num(v, 2)}${extra ?? ''}`);
  const showDays = (v: number | null) => (v == null ? '–' : `${Math.round(v)} days`);

  const rows: RatioRow[] = [
    row({
      id: 'current', name: 'Current ratio', section: 'Schedule III', scheduleIII: true,
      value: currentRatio, display: showTimes(currentRatio), prior: priorRatios.current,
      formula: 'Current assets ÷ current liabilities',
      worked: `${num(ca, 2)} ÷ ${num(cl, 2)}`,
      meaning: currentRatio == null ? 'Current liabilities are zero.' : `Current assets cover current liabilities ${num(currentRatio, 2)} times.`,
    }),
    row({
      id: 'quick', name: 'Quick ratio', section: 'Liquidity', scheduleIII: false,
      value: quick, display: showTimes(quick), prior: priorRatios.quick,
      formula: '(Current assets − inventory) ÷ current liabilities',
      worked: `${num(ca - current.inventory, 2)} ÷ ${num(cl, 2)}`,
      meaning: 'A tighter look at liquidity, leaving stock out.',
    }),
    row({
      id: 'cash', name: 'Cash ratio', section: 'Liquidity', scheduleIII: false,
      value: cashRatio, display: showTimes(cashRatio), prior: priorRatios.cash,
      formula: 'Cash and bank ÷ current liabilities',
      worked: `${num(current.cash, 2)} ÷ ${num(cl, 2)}`,
      meaning: 'Cash on hand against bills due soon.',
    }),
    row({
      id: 'debtEquity', name: 'Debt-equity', section: 'Schedule III', scheduleIII: true,
      value: debtEquity, display: debtEquityDisplay, prior: priorRatios.debtEquity, note: debtNote,
      formula: 'Total debt ÷ shareholders’ equity. Debt is long-term borrowings, short-term borrowings and current maturities.',
      worked: debtEquity == null ? (debtNote || '–') : `${num(d.debt, 2)} ÷ ${num(current.equity, 2)}`,
      meaning: debtNote || `Debt is ${num(debtEquity ?? 0, 2)} times equity.`,
    }),
    row({
      id: 'dscr', name: 'DSCR', section: 'Schedule III', scheduleIII: true,
      value: dscr, display: showTimes(dscr), prior: priorRatios.dscr,
      note: dscr == null ? 'no finance cost, lease or principal repayment' : undefined,
      formula: '(PAT + depreciation + finance cost) ÷ (finance cost + lease payments + principal repaid)',
      worked: dscr == null ? '–' : `${num(d.pat + current.depreciation + current.financeCost, 2)} ÷ ${num(dscrDen, 2)}`,
      meaning: dscr == null ? 'There is nothing to cover this year.' : `Cash-like profit covers debt service ${num(dscr, 2)} times.`,
    }),
    row({
      id: 'roe', name: 'Return on equity', section: 'Schedule III', scheduleIII: true,
      value: roe, display: roe == null ? '–' : pct1(roe), prior: priorRatios.roe,
      note: avgEquity.usedClosing ? 'Average uses closing equity. Last year’s equity was not entered.' : undefined,
      formula: 'PAT ÷ average equity',
      worked: roe == null ? '–' : `${num(d.pat, 2)} ÷ ${num(avgEquity.value, 2)}`,
      meaning: d.loss ? 'The year shows a loss, so the return on equity is negative.' : 'Profit for the owners, on the equity in the business.',
    }),
    row({
      id: 'inventoryTurnover', name: 'Inventory turnover', section: 'Schedule III', scheduleIII: true,
      value: invTurn, display: noInventory ? '–' : showTimes(invTurn, ' times'), prior: priorRatios.inventoryTurnover,
      note: noInventory ? 'no inventory' : avgInv.usedClosing ? 'Average uses closing inventory.' : undefined,
      formula: 'COGS ÷ average inventory',
      worked: invTurn == null ? '–' : `${num(current.cogs, 2)} ÷ ${num(avgInv.value, 2)}`,
      meaning: noInventory ? 'No stock, so this ratio is skipped.' : 'How many times stock turns over in the year.',
    }),
    row({
      id: 'inventoryDays', name: 'Inventory days', section: 'Efficiency', scheduleIII: false,
      value: invDays, display: showDays(invDays), prior: priorRatios.inventoryDays,
      formula: 'Average inventory ÷ COGS × 365',
      worked: invDays == null ? '–' : `${num(avgInv.value, 2)} ÷ ${num(current.cogs, 2)} × 365`,
      meaning: 'Days stock sits before it is sold.',
    }),
    row({
      id: 'receivablesTurnover', name: 'Trade receivables turnover', section: 'Schedule III', scheduleIII: true,
      value: recTurn, display: showTimes(recTurn, ' times'), prior: priorRatios.receivablesTurnover,
      formula: 'Net credit sales ÷ average trade receivables',
      worked: recTurn == null ? '–' : `${num(creditSales, 2)} ÷ ${num(avgRec.value, 2)}`,
      meaning: 'How many times customer dues are collected in the year.',
    }),
    row({
      id: 'debtorDays', name: 'Debtor days', section: 'Efficiency', scheduleIII: false,
      value: debtorDays, display: showDays(debtorDays), prior: priorRatios.debtorDays,
      formula: 'Average receivables ÷ credit sales × 365',
      worked: debtorDays == null ? '–' : `${num(avgRec.value, 2)} ÷ ${num(creditSales, 2)} × 365`,
      meaning: 'Days customers take to pay.',
    }),
    row({
      id: 'payablesTurnover', name: 'Trade payables turnover', section: 'Schedule III', scheduleIII: true,
      value: payTurn, display: showTimes(payTurn, ' times'), prior: priorRatios.payablesTurnover,
      formula: 'Net credit purchases ÷ average trade payables. Purchases = COGS + closing stock − opening stock.',
      worked: payTurn == null ? '–' : `${num(d.purchases, 2)} ÷ ${num(avgPay.value, 2)}`,
      meaning: 'How many times supplier dues turn over.',
    }),
    row({
      id: 'creditorDays', name: 'Creditor days', section: 'Efficiency', scheduleIII: false,
      value: creditorDays, display: showDays(creditorDays), prior: priorRatios.creditorDays,
      formula: 'Average payables ÷ purchases × 365',
      worked: creditorDays == null ? '–' : `${num(avgPay.value, 2)} ÷ ${num(d.purchases, 2)} × 365`,
      meaning: 'Days you take to pay suppliers.',
    }),
    row({
      id: 'cashCycle', name: 'Cash cycle', section: 'Efficiency', scheduleIII: false,
      value: cashCycle == null ? null : Math.round(debtorDays!) + Math.round(invDays!) - Math.round(creditorDays!),
      display: cashCycle == null ? '–' : `${Math.round(debtorDays!) + Math.round(invDays!) - Math.round(creditorDays!)} days`,
      prior: priorRatios.cashCycle,
      formula: 'Debtor days + inventory days − creditor days',
      worked: cashCycle == null ? '–' : `${Math.round(debtorDays!)} + ${Math.round(invDays!)} − ${Math.round(creditorDays!)}`,
      meaning: 'Days your money stays out in stock and customers, after supplier credit.',
    }),
    row({
      id: 'netCapitalTurnover', name: 'Net capital turnover', section: 'Schedule III', scheduleIII: true,
      value: netCapital, display: showTimes(netCapital), prior: priorRatios.netCapitalTurnover,
      formula: 'Revenue ÷ working capital (current assets − current liabilities)',
      worked: netCapital == null ? '–' : `${num(current.revenue, 2)} ÷ ${num(nwc, 2)}`,
      meaning: nwc <= 0 ? 'Working capital is not positive, so this turnover is not shown as a ratio.' : 'Revenue earned per rupee of net working capital.',
    }),
    row({
      id: 'netProfit', name: 'Net profit ratio', section: 'Schedule III', scheduleIII: true,
      value: netProfit, display: netProfit == null ? '–' : pct1(netProfit), prior: priorRatios.netProfit,
      formula: 'PAT ÷ revenue',
      worked: netProfit == null ? '–' : `${num(d.pat, 2)} ÷ ${num(current.revenue, 2)}`,
      meaning: d.loss ? 'The year shows a loss.' : 'Profit left after tax, as a share of revenue.',
    }),
    row({
      id: 'gross', name: 'Gross margin', section: 'Profitability', scheduleIII: false,
      value: gross, display: gross == null ? '–' : pct1(gross), prior: priorRatios.gross,
      formula: '(Revenue − COGS) ÷ revenue',
      worked: gross == null ? '–' : `${num(current.revenue - current.cogs, 2)} ÷ ${num(current.revenue, 2)}`,
      meaning: 'What remains after the direct cost of goods.',
    }),
    row({
      id: 'ebitda', name: 'EBITDA margin', section: 'Profitability', scheduleIII: false,
      value: ebitdaMargin, display: ebitdaMargin == null ? '–' : pct1(ebitdaMargin), prior: priorRatios.ebitda,
      formula: '(Revenue − COGS − operating expenses) ÷ revenue',
      worked: ebitdaMargin == null ? '–' : `${num(d.ebitda, 2)} ÷ ${num(current.revenue, 2)}`,
      meaning: 'Operating surplus before depreciation, finance cost and tax.',
    }),
    row({
      id: 'operating', name: 'Operating profit ratio', section: 'Profitability', scheduleIII: false,
      value: operating, display: operating == null ? '–' : pct1(operating), prior: priorRatios.operating,
      formula: 'EBIT ÷ revenue',
      worked: operating == null ? '–' : `${num(d.ebit, 2)} ÷ ${num(current.revenue, 2)}`,
      meaning: 'Profit from operations before finance cost and tax.',
    }),
    row({
      id: 'pbt', name: 'PBT margin', section: 'Profitability', scheduleIII: false,
      value: pbtMargin, display: pbtMargin == null ? '–' : pct1(pbtMargin), prior: priorRatios.pbt,
      formula: 'Profit before tax ÷ revenue',
      worked: pbtMargin == null ? '–' : `${num(d.pbt, 2)} ÷ ${num(current.revenue, 2)}`,
      meaning: 'Profit after finance cost, before tax.',
    }),
    row({
      id: 'roce', name: 'ROCE', section: 'Schedule III', scheduleIII: true,
      value: roce, display: roce == null ? '–' : pct1(roce), prior: priorRatios.roce,
      formula: 'EBIT ÷ capital employed (equity + total debt + deferred tax)',
      worked: roce == null ? '–' : `${num(d.ebit, 2)} ÷ ${num(capitalEmployed, 2)}`,
      meaning: 'Return on the long-term money in the business.',
    }),
    row({
      id: 'roi', name: 'Return on investment', section: 'Schedule III', scheduleIII: true,
      value: roi, display: roi == null ? 'not applicable' : pct1(roi), prior: priorRatios.roi,
      note: roi == null ? 'not applicable' : undefined,
      formula: 'Income from investments ÷ average investments',
      worked: roi == null ? 'No investments were entered.' : `${num(current.investmentIncome, 2)} ÷ ${num(avgInvst.value, 2)}`,
      meaning: roi == null ? 'Not applicable when there are no investments.' : 'Income earned on the investments you hold.',
    }),
    row({
      id: 'interestCoverage', name: 'Interest coverage', section: 'Leverage', scheduleIII: false,
      value: interestCover, display: interestCover == null ? '–' : num(interestCover, 2), prior: priorRatios.interestCoverage,
      note: current.financeCost === 0 ? 'no finance cost' : undefined,
      formula: 'EBIT ÷ finance cost',
      worked: interestCover == null ? 'no finance cost' : `${num(d.ebit, 2)} ÷ ${num(current.financeCost, 2)}`,
      meaning: current.financeCost === 0 ? 'There is no finance cost to cover.' : `Operating profit covers interest ${num(interestCover!, 2)} times.`,
    }),
    row({
      id: 'debtToEbitda', name: 'Total debt / EBITDA', section: 'Leverage', scheduleIII: false,
      value: debtToEbitda, display: showTimes(debtToEbitda), prior: priorRatios.debtToEbitda,
      formula: 'Total debt ÷ EBITDA',
      worked: debtToEbitda == null ? '–' : `${num(d.debt, 2)} ÷ ${num(d.ebitda, 2)}`,
      meaning: 'Years of EBITDA it would take to equal the debt. A bank reading, not a legal limit.',
    }),
    row({
      id: 'fixedAssetTurnover', name: 'Fixed-asset turnover', section: 'Efficiency', scheduleIII: false,
      value: fixedAssetTurn, display: showTimes(fixedAssetTurn), prior: priorRatios.fixedAssetTurnover,
      formula: 'Revenue ÷ net fixed assets (closing)',
      worked: fixedAssetTurn == null ? '–' : `${num(current.revenue, 2)} ÷ ${num(current.fixedAssets, 2)}`,
      meaning: 'Revenue earned per rupee of net fixed assets.',
    }),
  ];

  const health: string[] = [];
  if (currentRatio != null) {
    health.push(`Current ratio ${num(currentRatio, 2)}: current assets cover current liabilities ${num(currentRatio, 2)} times. MPBF method II is often worked with a current ratio of at least 1.33. That figure is a bank method, not a legal rule. Your sanction letter decides.`);
  }
  if (d.loss) health.push('The year shows a loss. Margins and return on equity are negative for that reason.');
  if (cashCycle != null) health.push(`Cash cycle is ${Math.round(debtorDays!) + Math.round(invDays!) - Math.round(creditorDays!)} days: debtor days plus inventory days, less creditor days.`);
  if (dscr != null) health.push(`DSCR ${num(dscr, 2)}: profit after adding back depreciation and finance cost, divided by finance cost, lease payments and principal repaid.`);
  if (interestCover == null && current.financeCost === 0) health.push('Interest coverage is not computed: there is no finance cost.');
  if (d.openingsMissing) health.push('Some averages use the closing figure only, because last year was left blank.');

  const perDay = (base: number) => (base / 365) * 10;
  const levers = [
    { name: 'collecting 10 days faster', money: perDay(creditSales) },
    { name: 'holding 10 days less stock', money: perDay(current.cogs) },
    { name: 'taking 10 more days to pay suppliers', money: perDay(d.purchases) },
  ].filter((item) => item.money > 0);
  levers.sort((a, b) => b.money - a.money);
  const biggestLever = levers.length
    ? `The largest 10-day move is ${levers[0].name}, about ${num(levers[0].money, 2)} in this file’s unit.`
    : 'Enter sales and costs to see which 10-day move frees the most cash.';
  if (levers.length) health.push(biggestLever);

  return { rows, derived: d, health, biggestLever, scheduleIII: rows.filter((item) => item.scheduleIII) };
}

export type TurnoverResult = {
  requirement: number;
  bank: number;
  margin: number;
  above: boolean;
  note?: string;
};

/** 25% of projected turnover, of which the bank finances 20% and the borrower brings 5%. Fact F2, up to ₹5 crore. */
export function turnoverMethod(projected: number, unit: Unit): TurnoverResult {
  const rupees = unit === 'lakh' ? projected * 100_000 : projected;
  const above = rupees > 50_000_000;
  return {
    requirement: projected * 0.25,
    bank: projected * 0.2,
    margin: projected * 0.05,
    above,
    note: above
      ? 'Above ₹5 crore: banks usually assess on projected cash flows or MPBF. This method is shown for reference.'
      : 'For a working-capital limit up to ₹5 crore: 20% bank finance and 5% margin, 25% of projected turnover in all.',
  };
}

export type MpbfResult = {
  gap: number;
  methodI: number;
  methodII: number;
  bankBorrowing: number;
  withinBoth: boolean;
  note: string;
};

/** Older bank methods, kept because many CMA files still show them. Not a current RBI mandate. */
export function mpbf(current: Figures): MpbfResult {
  const d = derive(current);
  const clExBank = d.currentLiabilities - current.stBorrowings;
  const gap = d.currentAssets - clExBank;
  const methodI = 0.75 * gap;
  const methodII = 0.75 * d.currentAssets - clExBank;
  return {
    gap,
    methodI,
    methodII,
    bankBorrowing: current.stBorrowings,
    withinBoth: current.stBorrowings <= methodI && current.stBorrowings <= methodII,
    note: 'Older bank method, many banks still use it in CMA. It is not a current RBI mandate. Labelled here as a bank method, for reference.',
  };
}

export type DrawingPowerInput = {
  inventory: number;
  unpaidCreditors: number;
  lessCreditors: boolean;
  /** 0.25 means a 25% margin. */
  stockMargin: number;
  eligibleReceivables: number;
  debtorMargin: number;
  sanctioned: number;
  outstanding: number;
};

export type DrawingPower = {
  drawingPower: number;
  used: number;
  headroom: number;
  note: string;
};

export function drawingPower(input: DrawingPowerInput): DrawingPower {
  const stockBase = input.lessCreditors ? input.inventory - input.unpaidCreditors : input.inventory;
  const dp = stockBase * (1 - input.stockMargin) + input.eligibleReceivables * (1 - input.debtorMargin);
  const used = Math.min(dp, input.sanctioned);
  return {
    drawingPower: dp,
    used,
    headroom: used - input.outstanding,
    note: 'Your bank’s sanction letter sets the margins, the age cut-off and whether unpaid creditors are deducted. Edit them. These are not a legal rule.',
  };
}

/** Shree Fasteners (sample), figures in ₹ lakh. */
export function sampleFasteners(): Figures {
  return {
    revenue: 1200,
    otherIncome: 0,
    cogs: 840,
    operatingExpenses: 192,
    depreciation: 24,
    financeCost: 36,
    tax: 27,
    equity: 360,
    equityOpening: 300,
    ltBorrowings: 140,
    stBorrowings: 120,
    currentMaturities: 20,
    tradePayables: 110,
    tradePayablesOpening: 100,
    otherCurrentLiabilities: 30,
    fixedAssets: 330,
    inventory: 180,
    inventoryOpening: 160,
    receivables: 200,
    receivablesOpening: 180,
    cash: 30,
    otherCurrentAssets: 40,
    principalRepaid: 20,
    leasePayments: 0,
    creditSalesShare: 1,
    investments: 0,
    investmentIncome: 0,
    deferredTax: 0,
  };
}
