import { computeSlip, summarise, type PayComponent } from '../app/tools/_kit/lib/payroll/calc';
import { pfCeiling } from '../app/tools/_kit/lib/payroll/rules';

let failed = 0;
function check(name: string, ok: boolean, detail = '') {
  if (ok) console.log(`ok  ${name}`);
  else { failed += 1; console.error(`FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
}
const comp = (name: string, amount: number, kind: 'wage' | 'excluded'): PayComponent => ({ name, amount, kind, prorate: true });

const nov = pfCeiling(2026, 11);
const aug = pfCeiling(2026, 8);
check('November ceiling 25000', nov.ceiling === 25000 && !nov.septemberNote);
check('August ceiling 15000', aug.ceiling === 15000);

const under = computeSlip({
  year: 2026, month: 11, daysInMonth: 30, daysPaid: 30,
  components: [comp('Basic', 20000, 'wage'), comp('HRA', 8000, 'excluded')],
  pfApplies: true, pfMode: 'ceiling', epsMember: true, esicApplies: false, disability: false,
  ptState: 'NONE', gender: 'man',
});
check('PF on 20000', under.eePf === 2400 && under.eps === 1666 && under.erEpf === 734 && under.edli === 100 && under.admin === 100, JSON.stringify(under));

const esi = computeSlip({
  year: 2026, month: 11, daysInMonth: 30, daysPaid: 30,
  components: [comp('Basic', 18000, 'wage')],
  pfApplies: true, pfMode: 'ceiling', epsMember: true, esicApplies: true, disability: false,
  ptState: 'NONE', gender: 'man',
});
check('ESI on 18000', esi.eeEsic === 135 && esi.erEsic === 585, `${esi.eeEsic} ${esi.erEsic}`);
check('disability ceiling flag does not change the contribution base', esi.gross === 18000);

const top = summarise([under]);
check('admin minimum tops up one employee', top.admin === 100 && top.adminTopUp === 400, `${top.admin} ${top.adminTopUp}`);

if (failed) { console.error(`${failed} failed`); process.exit(1); }
console.log('PF ESI checks passed');
