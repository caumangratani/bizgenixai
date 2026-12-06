import { addDays, today, isoDate } from './format';

/** Outstanding receivables sample, dates relative to today so the aging always looks real. Names are made up. */
export function sampleReceivablesCsv(): string {
  const t = today();
  const rows: [string, string, number, number, number][] = [
    // party, invoice, invoice days ago, credit days, pending amount
    ['Alpha Hardware (sample)', 'INV-1012', 128, 30, 184000],
    ['Alpha Hardware (sample)', 'INV-1047', 64, 30, 96500],
    ['Bravo Distributors (sample)', 'INV-1021', 102, 45, 312750],
    ['Bravo Distributors (sample)', 'INV-1088', 20, 45, 145000],
    ['Charlie Textiles (sample)', 'INV-1033', 75, 30, 58200],
    ['Delta Pharma Stores (sample)', 'INV-1051', 52, 30, 227400],
    ['Delta Pharma Stores (sample)', 'INV-1093', 12, 30, 88000],
    ['Echo Builders (sample)', 'INV-1009', 160, 60, 465000],
    ['Foxtrot Foods (sample)', 'INV-1072', 38, 30, 41800],
    ['Golf Electricals (sample)', 'INV-1080', 33, 15, 23600],
    ['Hotel India Caterers (sample)', 'INV-1095', 8, 30, 67250],
    ['India Kitchenware (sample)', 'INV-1061', 95, 30, 39900],
  ];
  const lines = ['Party Name,Invoice No,Invoice Date,Due Date,Pending Amount,Phone'];
  for (const [p, inv, ago, cr, amt] of rows) {
    const d = addDays(t, -ago);
    const due = addDays(d, cr);
    const dd = (x: Date) => isoDate(x).split('-').reverse().join('-'); // dd-mm-yyyy like Tally exports
    lines.push(`"${p}",${inv},${dd(d)},${dd(due)},"${amt.toLocaleString('en-IN')}.00",`);
  }
  return lines.join('\n');
}

export function sampleSalesRegisterCsv(): string {
  const t = today();
  const states = ['Gujarat', 'Gujarat', 'Maharashtra', 'Gujarat', 'Rajasthan', 'Karnataka', 'Gujarat', 'Delhi'];
  const custs = ['Alpha Hardware (sample)', 'Walk-in customer', 'Bravo Distributors (sample)', 'Charlie Textiles (sample)', 'Walk-in customer', 'Delta Pharma Stores (sample)', 'Echo Builders (sample)', 'Foxtrot Foods (sample)'];
  const gstins = ['24ABCDE1234F1Z6', '', '27ABCDE1234F1Z0', '24PQRST5678K1Z8', '', '29ABCDE1234F1ZW', '24LMNOP4321Q1ZA', '07ABCDE1234F1Z2'];
  const rates = [18, 5, 18, 5, 18, 5, 18, 0, 18, 18, 3, 5];
  const lines = ['Invoice Date,Invoice No,Customer,GSTIN,State,Taxable Value,GST Rate'];
  let n = 2001;
  for (let i = 0; i < 36; i++) {
    const d = addDays(t, -((i * 5) % 95) - 1);
    const k = i % custs.length;
    const taxable = Math.round((((i * 7919) % 90) + 10) * 1000 + ((i * 37) % 10) * 100);
    lines.push(`${isoDate(d).split('-').reverse().join('-')},S-${n++},"${custs[k]}",${gstins[k]},${states[k]},${taxable},${rates[i % rates.length]}%`);
  }
  return lines.join('\n');
}
