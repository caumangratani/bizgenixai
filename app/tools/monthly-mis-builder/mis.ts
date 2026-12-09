// app/tools/monthly-mis-builder/mis.ts — pure calculation for the Monthly MIS builder. No network.
// Comments are rule-based and say which rule fired; nothing is "predicted".

export type MisInput = {
  month: string;              // e.g. "November 2026"
  sales: number;              // net sales this month
  salesTarget?: number;
  salesLastMonth?: number;
  salesLastYear?: number;     // same month last year
  cogs: number;               // cost of goods sold (purchases +/- stock change, or materials consumed)
  expenses: number;           // operating expenses this month (salaries, rent, power, marketing, other)
  expenseBudget?: number;
  interest?: number;
  cashBank: number;           // closing cash and bank
  receivables: number;        // closing debtors
  overdue60?: number;         // part of receivables overdue more than 60 days
  payables: number;           // closing creditors
  payablesDue15?: number;     // part of payables due in the next 15 days
  stock: number;              // closing stock value
  top5Sales?: number;         // sales this month to the top 5 customers
};

export type Kpi = { id: string; label: string; value: number | null; unit: '₹' | '%' | 'days'; note?: string; flag?: 'good' | 'watch' | 'act' };
export type Comment = { rule: string; text: string; amount: number; action?: string };
export type MisResult = { kpis: Kpi[]; comments: Comment[]; actions: Comment[] };

const r1 = (n: number) => Math.round(n * 10) / 10;
const pctOf = (a: number, b?: number) => (b && b > 0 ? (a / b) * 100 : null);
const change = (a: number, b?: number) => (b && b > 0 ? ((a - b) / b) * 100 : null);
const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
const DAYS = 30;

export function buildMis(i: MisInput): MisResult {
  const gp = i.sales - i.cogs;
  const gm = pctOf(gp, i.sales);
  const op = gp - i.expenses - (i.interest ?? 0);
  const npm = pctOf(op, i.sales);
  const debtorDays = i.sales > 0 ? (i.receivables / i.sales) * DAYS : null;
  const stockDays = i.cogs > 0 ? (i.stock / i.cogs) * DAYS : null;
  const creditorDays = i.cogs > 0 ? (i.payables / i.cogs) * DAYS : null;
  const cycle = debtorDays != null && stockDays != null && creditorDays != null ? debtorDays + stockDays - creditorDays : null;
  const monthlyOut = i.cogs + i.expenses + (i.interest ?? 0);
  const cashDays = monthlyOut > 0 ? (i.cashBank / monthlyOut) * DAYS : null;
  const vsTarget = pctOf(i.sales, i.salesTarget);
  const vsLast = change(i.sales, i.salesLastMonth);
  const vsLy = change(i.sales, i.salesLastYear);
  const overdueShare = i.overdue60 != null ? pctOf(i.overdue60, i.receivables) : null;
  const top5Share = i.top5Sales != null ? pctOf(i.top5Sales, i.sales) : null;
  const expVsBudget = change(i.expenses, i.expenseBudget);

  const kpis: Kpi[] = [
    { id: 'sales', label: 'Sales', value: i.sales, unit: '₹' },
    { id: 'vsTarget', label: 'Sales against target', value: vsTarget == null ? null : r1(vsTarget), unit: '%', flag: vsTarget == null ? undefined : vsTarget >= 100 ? 'good' : vsTarget >= 90 ? 'watch' : 'act' },
    { id: 'vsLast', label: 'Change on last month', value: vsLast == null ? null : r1(vsLast), unit: '%' },
    { id: 'vsLy', label: 'Change on same month last year', value: vsLy == null ? null : r1(vsLy), unit: '%' },
    { id: 'gm', label: 'Gross margin', value: gm == null ? null : r1(gm), unit: '%' },
    { id: 'exp', label: 'Expenses against budget', value: expVsBudget == null ? null : r1(expVsBudget), unit: '%', note: 'Positive means over budget.', flag: expVsBudget == null ? undefined : expVsBudget > 5 ? 'act' : expVsBudget > 0 ? 'watch' : 'good' },
    { id: 'op', label: 'Operating profit', value: op, unit: '₹', flag: op < 0 ? 'act' : 'good' },
    { id: 'npm', label: 'Operating margin', value: npm == null ? null : r1(npm), unit: '%' },
    { id: 'cash', label: 'Cash and bank', value: i.cashBank, unit: '₹' },
    { id: 'cashDays', label: 'Days of costs the cash covers', value: cashDays == null ? null : Math.round(cashDays), unit: 'days', flag: cashDays == null ? undefined : cashDays < 30 ? 'act' : cashDays < 60 ? 'watch' : 'good' },
    { id: 'debtorDays', label: 'Debtor days', value: debtorDays == null ? null : Math.round(debtorDays), unit: 'days', note: 'On this month’s sales.' },
    { id: 'overdue', label: 'Receivables overdue 60+ days', value: overdueShare == null ? null : r1(overdueShare), unit: '%', flag: overdueShare == null ? undefined : overdueShare > 20 ? 'act' : overdueShare > 10 ? 'watch' : 'good' },
    { id: 'stockDays', label: 'Stock days', value: stockDays == null ? null : Math.round(stockDays), unit: 'days' },
    { id: 'creditorDays', label: 'Creditor days', value: creditorDays == null ? null : Math.round(creditorDays), unit: 'days' },
    { id: 'cycle', label: 'Cash cycle', value: cycle == null ? null : Math.round(cycle), unit: 'days', note: 'Debtor days + stock days − creditor days.' },
    { id: 'top5', label: 'Top 5 customers’ share of sales', value: top5Share == null ? null : r1(top5Share), unit: '%', flag: top5Share == null ? undefined : top5Share > 50 ? 'watch' : 'good' },
  ];

  const comments: Comment[] = [];
  if (vsTarget != null && i.salesTarget) {
    const gap = i.salesTarget - i.sales;
    comments.push(gap > 0
      ? { rule: 'Sales below target', amount: gap, text: `Sales were ${r1(vsTarget)}% of target, ${inr(gap)} short.`, action: 'List the customers and products that fell short against last month, and agree what changes next month.' }
      : { rule: 'Sales at or above target', amount: 0, text: `Sales beat the target by ${inr(-gap)}.` });
  }
  if (op < 0) comments.push({ rule: 'Operating loss', amount: -op, text: `The month made an operating loss of ${inr(-op)}.`, action: 'Check gross margin and the three largest expense heads before next month’s purchases.' });
  if (expVsBudget != null && expVsBudget > 0 && i.expenseBudget) comments.push({ rule: 'Expenses over budget', amount: i.expenses - i.expenseBudget, text: `Expenses ran ${inr(i.expenses - i.expenseBudget)} (${r1(expVsBudget)}%) over budget.`, action: 'Find the head that ran over and decide whether it is one-off or recurring.' });
  if (i.overdue60 != null && overdueShare != null && overdueShare > 10) comments.push({ rule: 'Old receivables', amount: i.overdue60, text: `${inr(i.overdue60)} (${r1(overdueShare)}% of receivables) is overdue by more than 60 days.`, action: 'Call the five largest overdue customers this week, with a named owner for each.' });
  if (cashDays != null && cashDays < 45) comments.push({ rule: 'Thin cash', amount: Math.max(0, monthlyOut * 1.5 - i.cashBank), text: `Cash and bank cover about ${Math.round(cashDays)} days of this month’s costs.`, action: 'Prepare a 4-week cash plan: money in, money out, and what can wait.' });
  if (i.payablesDue15 != null && i.payablesDue15 > i.cashBank) comments.push({ rule: 'Payables due soon exceed cash', amount: i.payablesDue15 - i.cashBank, text: `${inr(i.payablesDue15)} is due to suppliers in 15 days, more than the ${inr(i.cashBank)} in cash and bank.`, action: 'Bring forward collections or agree dates with suppliers now, not on the due date.' });
  if (cycle != null && cycle > 60) comments.push({ rule: 'Long cash cycle', amount: (i.sales / DAYS) * 15, text: `Each rupee takes about ${Math.round(cycle)} days to come back as cash. Cutting 15 days would free about ${inr((i.sales / DAYS) * 15)}.`, action: 'Pick one lever: faster collection, less slow stock, or longer supplier terms.' });
  if (top5Share != null && top5Share > 50) comments.push({ rule: 'Customer concentration', amount: 0, text: `The top 5 customers made ${r1(top5Share)}% of sales. Losing one would hurt.` });
  if (gm != null && gm < 0) comments.push({ rule: 'Negative gross margin', amount: -gp, text: 'Cost of goods sold is higher than sales. Check the stock figure and purchase entries first.' });

  const actions = comments.filter(c => c.action).sort((a, b) => b.amount - a.amount).slice(0, 3);
  return { kpis, comments, actions };
}
