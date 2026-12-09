// scripts/monthly-mis-check.ts
import assert from 'node:assert/strict';
import { buildMis } from '../app/tools/monthly-mis-builder/mis';

const r = buildMis({ month: 'November 2026', sales: 3000000, salesTarget: 3500000, salesLastMonth: 2800000, cogs: 2100000, expenses: 650000, expenseBudget: 600000, cashBank: 900000, receivables: 4500000, overdue60: 1200000, payables: 1400000, payablesDue15: 1000000, stock: 2800000, top5Sales: 1700000 });
const k = Object.fromEntries(r.kpis.map(x => [x.id, x.value]));
assert.equal(k.gm, 30);
assert.equal(k.op, 250000);
assert.equal(k.debtorDays, 45);
assert.equal(k.stockDays, 40);
assert.equal(k.creditorDays, 20);
assert.equal(k.cycle, 65);
assert.equal(k.vsTarget, 85.7);
assert.equal(k.cashDays, 10);
assert.ok(r.actions.length === 3);
assert.ok(r.comments.some(c => c.rule === 'Old receivables'));
assert.ok(r.comments.some(c => c.rule === 'Payables due soon exceed cash'));
console.log('monthly-mis-check: ok');
