'use client';
/* Logos and signatures are data URLs saved on the device, so next/image cannot optimize them. */
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useRef, useState } from 'react';
import { gaEvent } from '../../Analytics';
import { PromptPack } from '../_kit/components/PromptPack';
import { ResultEnquiry } from '../_kit/components/ResultEnquiry';
import { RulesChecked } from '../_kit/components/RulesChecked';
import { PRIVACY } from '../_kit/components/ToolByline';
import { blankFirm, newId, type Firm } from '../_kit/lib/company';
import { downloadBytes, downloadText } from '../_kit/lib/download';
import { zipStore } from '../_kit/lib/gstreco/xlsx';
import { browserJsonStore } from '../_kit/lib/store';
import {
  FIXED_TERM_PARITY, incrementWork, leaveEncashment, longDate, missingAppointmentFields, salaryToLastDay, serviceSpan, settlementNet, settlementWords, wageWarning,
  type DayMethod,
} from '../_kit/lib/hr/calc';
import { HR_CHECKED, HR_NOTE, HR_SOURCES } from '../_kit/lib/hr/rules';
import {
  LETTERS, assignExportRef, bulkPlan, letterMeta, letterToHtml, letterToText, letterTypeFromQuery, renderLetter,
  type LetterFields, type LetterType, type Tone,
} from '../_kit/lib/hr/letters';
import '../_kit/batch.css';
import '../_kit/docs.css';

type Employee = {
  id: string;
  name: string;
  firstName: string;
  gender: '' | 'woman' | 'man';
  parentName: string;
  dob: string;
  code: string;
  uan: string;
  esic: string;
  designation: string;
  department: string;
  employmentType: string;
  skill: string;
  doj: string;
  lwd: string;
  place: string;
  manager: string;
  ctc: string;
  basic: string;
  da: string;
  hra: string;
  allowances: string;
  monthly: string;
  notice: string;
  probation: string;
};

type Issued = { id: string; ref: string; date: string; employee: string; type: LetterType; fields: LetterFields };

const employeesStore = () => browserJsonStore<{ employees: Employee[]; issued: Issued[]; prefix: string; seq: number }>('bgx-hr-letters-', 1);
const companyStore = () => browserJsonStore<Firm[]>('bgx-company-', 1);

function blankEmployee(): Employee {
  return {
    id: '', name: '', firstName: '', gender: '', parentName: '', dob: '', code: '', uan: '', esic: '',
    designation: '', department: '', employmentType: 'Regular', skill: '', doj: '', lwd: '', place: '', manager: '',
    ctc: '', basic: '', da: '', hra: '', allowances: '', monthly: '', notice: '30 days', probation: '3 months',
  };
}

function todayIso(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

async function readImage(file: File): Promise<string> {
  const name = file.name.toLowerCase();
  if (!(file.type === 'image/png' || file.type === 'image/jpeg' || file.type === 'image/svg+xml' || /\.(png|jpe?g|svg)$/.test(name))) {
    throw new Error('Use a PNG, JPG or SVG file.');
  }
  const data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read that file.'));
    reader.onload = () => resolve(String(reader.result || ''));
    reader.readAsDataURL(file);
  });
  if (name.endsWith('.svg') || file.type === 'image/svg+xml') return data;
  const img = new Image();
  await new Promise<void>((resolve, reject) => { img.onload = () => resolve(); img.onerror = () => reject(new Error('Could not read that image.')); img.src = data; });
  const scale = Math.min(1, 600 / Math.max(img.width, img.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(img.width * scale));
  canvas.height = Math.max(1, Math.round(img.height * scale));
  canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL(file.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.9);
}

export default function Letters() {
  const [type, setType] = useState<LetterType>(() => {
    if (typeof window === 'undefined') return 'offer';
    return letterTypeFromQuery(new URLSearchParams(window.location.search).get('type')) ?? 'offer';
  });
  const [tone, setTone] = useState<Tone>('formal');
  const [firm, setFirm] = useState<Firm>(blankFirm());
  const [employee, setEmployee] = useState<Employee>(blankEmployee());
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [issued, setIssued] = useState<Issued[]>([]);
  const [prefix, setPrefix] = useState('HR');
  const [seq, setSeq] = useState(1);
  const [lock, setLock] = useState<{ key: string; ref: string } | null>(null);
  const seqRef = useRef(1);
  const [date, setDate] = useState(todayIso());
  const [effective, setEffective] = useState(todayIso());
  const [issue, setIssue] = useState('');
  const [explainDays, setExplainDays] = useState('7');
  const [conduct, setConduct] = useState<'wish' | 'good' | 'none'>('wish');
  const [duesClear, setDuesClear] = useState(true);
  const [purpose, setPurpose] = useState('');
  const [newPlace, setNewPlace] = useState('');
  const [newDesignation, setNewDesignation] = useState('');
  const [duties, setDuties] = useState('');
  const [epf, setEpf] = useState('EPF applies where the wage is within the ceiling. ESIC applies where the wage is within the ceiling.');
  const [clauses, setClauses] = useState({ probation: true, notice: true, confidentiality: true, documents: true });
  const [percent, setPercent] = useState('10');
  const [method, setMethod] = useState<DayMethod>('calendar');
  const [leaveDays, setLeaveDays] = useState('0');
  const [divisor, setDivisor] = useState('26');
  const [noticeCut, setNoticeCut] = useState('0');
  const [advance, setAdvance] = useState('0');
  const [showWage, setShowWage] = useState(true);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const [err, setErr] = useState('');
  const [sample, setSample] = useState(false);

  useEffect(() => {
    (async () => {
      const firms = await companyStore().load();
      if (firms?.[0]) setFirm(firms[0]);
      const saved = await employeesStore().load();
      if (!saved) return;
      setEmployees(saved.employees || []);
      setIssued(saved.issued || []);
      if (saved.prefix) setPrefix(saved.prefix);
      if (saved.seq) { seqRef.current = saved.seq; setSeq(saved.seq); }
    })();
  }, []);

  const liveRef = `${prefix}/${String(date.slice(2, 4))}-${String(Number(date.slice(2, 4)) + 1).padStart(2, '0')}/${String(seq).padStart(3, '0')}`;
  const letterKey = JSON.stringify({
    type, tone, date, employee, legalName: firm.legalName, address: firm.address, duties, epf, effective, issue,
    explainDays, purpose, newPlace, newDesignation, conduct, duesClear, percent, method, leaveDays, divisor, noticeCut, advance, clauses, prefix,
  });
  const ref = lock?.key === letterKey ? lock.ref : liveRef;

  function exportRef(): string {
    const next = assignExportRef({ lock, key: letterKey, liveRef, seq: seqRef.current });
    if (next.lock !== lock) setLock(next.lock);
    if (next.seq !== seqRef.current) {
      seqRef.current = next.seq;
      setSeq(next.seq);
      void employeesStore().save({ employees, issued, prefix, seq: next.seq });
    }
    return next.ref;
  }
  const gross = parseFloat(employee.monthly) || 0;
  const salary = employee.lwd ? salaryToLastDay(gross, employee.lwd, method) : 0;
  const encash = leaveEncashment(parseFloat(employee.basic) || 0, parseFloat(leaveDays) || 0, parseFloat(divisor) || 26);
  const net = settlementNet([salary, encash.rupees], [parseFloat(noticeCut) || 0, parseFloat(advance) || 0]);
  const span = employee.doj && employee.lwd ? serviceSpan(employee.doj, employee.lwd) : null;
  const basicNum = parseFloat(employee.basic) || 0;
  const ctcNum = parseFloat(employee.ctc) || 0;
  const raised = incrementWork(ctcNum, parseFloat(percent) || 0, effective, date);
  const wage = showWage ? wageWarning(basicNum, parseFloat(employee.da) || 0, 0, ctcNum || (basicNum ? basicNum / 0.4 : 0)) : null;
  const missing = type === 'appointment' ? missingAppointmentFields({
    name: employee.name, dob: employee.dob, parentName: employee.parentName, lin: firm.lin, uan: employee.uan, esic: employee.esic,
    designation: employee.designation, employmentType: employee.employmentType, skill: employee.skill, doj: employee.doj,
    basic: employee.basic, da: employee.da, allowances: employee.allowances, epf, duties, signatory: firm.signatoryName,
  }) : [];

  const fields: LetterFields = useMemo(() => ({
    type, tone, ref, date, companyName: firm.legalName, companyAddress: firm.address, signatory: firm.signatoryName,
    designationSign: firm.signatoryTitle, lin: firm.lin, cin: firm.cin, gstin: firm.gstin,
    employeeName: employee.name, firstName: employee.firstName || employee.name.split(' ')[0] || '', gender: employee.gender,
    parentName: employee.parentName, dob: employee.dob, code: employee.code, uan: employee.uan, esic: employee.esic,
    designation: employee.designation, department: employee.department, employmentType: employee.employmentType, skill: employee.skill,
    doj: employee.doj, lwd: employee.lwd, place: employee.place, manager: employee.manager,
    ctc: employee.ctc ? `₹${Number(employee.ctc).toLocaleString('en-IN')}` : '',
    basic: employee.basic ? `₹${Number(employee.basic).toLocaleString('en-IN')}` : '',
    da: employee.da ? `₹${Number(employee.da).toLocaleString('en-IN')}` : '',
    hra: employee.hra ? `₹${Number(employee.hra).toLocaleString('en-IN')}` : '',
    allowances: employee.allowances,
    notice: employee.notice, probation: employee.probation, duties, epf, effective,
    oldCtc: employee.ctc ? `₹${Number(employee.ctc).toLocaleString('en-IN')}` : '',
    newCtc: ctcNum ? `₹${raised.newCtc.toLocaleString('en-IN')}` : '',
    arrears: raised.arrears ? `₹${raised.arrears.toLocaleString('en-IN')} for ${raised.months} months` : 'Nil',
    monthly: type === 'increment' && raised.monthly ? `₹${raised.monthly.toLocaleString('en-IN')}` : (employee.monthly ? `₹${Number(employee.monthly).toLocaleString('en-IN')}` : ''),
    issue, explainDays, purpose, newPlace, newDesignation, conduct, duesClear,
    earnings: [{ label: 'Salary to last day', amount: salary.toLocaleString('en-IN') }, { label: 'Leave encashment', amount: encash.rupees.toLocaleString('en-IN') }],
    deductions: [{ label: 'Notice shortfall', amount: (parseFloat(noticeCut) || 0).toLocaleString('en-IN') }, { label: 'Advance', amount: (parseFloat(advance) || 0).toLocaleString('en-IN') }],
    net: net.toLocaleString('en-IN'), netWords: settlementWords(net), payDate: date,
    clauses, footerBrand: firm.footerBrand,
  }), [type, tone, ref, date, firm, employee, duties, epf, effective, issue, explainDays, purpose, newPlace, newDesignation, conduct, duesClear, salary, encash.rupees, noticeCut, advance, net, clauses, ctcNum, raised]);

  const rendered = renderLetter(fields);
  const groups = ['Joining', 'During employment', 'Leaving'] as const;

  async function saveEmployee() {
    if (!employee.name.trim()) { setErr('Add the employee name first. Nothing was cleared.'); return; }
    const id = employee.id || newId();
    const row = { ...employee, id };
    const next = employees.some((item) => item.id === id) ? employees.map((item) => item.id === id ? row : item) : [...employees, row];
    setEmployee(row);
    setEmployees(next);
    await employeesStore().save({ employees: next, issued, prefix, seq });
    setNote('Employee saved on this device.');
    setErr('');
  }

  async function saveFirm() {
    const id = firm.id || newId();
    const next = { ...firm, id };
    setFirm(next);
    const existing = (await companyStore().load()) ?? [];
    const firms = existing.some((item) => item.id === id) ? existing.map((item) => item.id === id ? next : item) : [next, ...existing];
    await companyStore().save(firms);
    setNote('Letterhead saved on this device. The invoice maker uses the same firm.');
  }

  async function downloadPdf() {
    if (!firm.legalName.trim() || !employee.name.trim()) { setErr('Add the company name and the employee name. The form is unchanged.'); return; }
    if (span?.error) { setErr(span.error); return; }
    setBusy(true);
    setErr('');
    try {
      const used = exportRef();
      const { buildLetterPdf } = await import('../_kit/lib/hr/pdf');
      const bytes = await buildLetterPdf({ ...fields, ref: used }, firm);
      const safe = employee.name.replace(/[\\/:*?"<>|]+/g, '').trim().slice(0, 40) || 'letter';
      downloadBytes(`${used.replace(/[\\/]/g, '-')}-${safe}.pdf`, bytes, 'application/pdf');
      const row: Issued = { id: newId(), ref: used, date, employee: employee.name, type, fields: { ...fields, ref: used } };
      const nextIssued = [row, ...issued];
      setIssued(nextIssued);
      await employeesStore().save({ employees, issued: nextIssued, prefix, seq: seqRef.current });
      gaEvent('file_downloaded', { slug: 'hr-letter-generator' });
      setNote(missing.length ? `PDF downloaded. ${missing.length} appointment fields are still empty.` : 'PDF downloaded. Nothing was uploaded.');
    } catch (error) {
      setErr(`Could not make the PDF. ${(error as Error).message}`);
    }
    setBusy(false);
  }

  function downloadDoc() {
    const used = exportRef();
    const html = `<html><head><meta charset="utf-8"><title>${letterMeta(type).name}</title></head><body>${letterToHtml({ ...fields, ref: used })}</body></html>`;
    downloadText(`${used.replace(/[\\/]/g, '-')}.doc`, html, 'application/msword');
    setNote('Word file downloaded.');
  }

  async function bulk(file: File) {
    const Papa = (await import('papaparse')).default;
    const text = await file.text();
    const parsed = Papa.parse<Record<string, string>>(text, { header: true, skipEmptyLines: true });
    const rows = parsed.data.filter((row) => row.name || row.Name || row.code || row.Code);
    if (!rows.length) { setErr('The file has no employee rows. Keep the header row: code, name, designation.'); return; }
    setBusy(true);
    try {
      const { buildLetterPdf } = await import('../_kit/lib/hr/pdf');
      const codes = rows.map((row, index) => (row.code || row.Code || `E${String(index + 1).padStart(2, '0')}`).trim());
      const plan = bulkPlan(codes, type, ref.split('/')[1] || '26-27');
      const files: { name: string; data: Uint8Array }[] = [];
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const local: LetterFields = { ...fields, employeeName: row.name || row.Name || codes[i], designation: row.designation || row.Designation || employee.designation, code: codes[i], ref: `${prefix}/${plan[i].ref}` };
        const bytes = await buildLetterPdf(local, firm);
        files.push({ name: plan[i].file, data: bytes });
      }
      const register = ['Ref,Employee,Letter,Date', ...plan.map((item, i) => `${item.ref},${rows[i].name || rows[i].Name || ''},${type},${date}`)].join('\n');
      files.push({ name: 'register.csv', data: new TextEncoder().encode(register) });
      downloadBytes(`${type}-letters.zip`, zipStore(files), 'application/zip');
      setNote(`${files.length - 1} letters packed in a zip, with a register.`);
    } catch (error) {
      setErr(`Could not build the zip. ${(error as Error).message}`);
    }
    setBusy(false);
  }

  function loadSample() {
    setFirm({ ...blankFirm(), id: firm.id || 'sample-hr', legalName: 'Sample Traders Pvt Ltd', address: '12, CG Road, Ahmedabad 380009', state: '24', gstin: '24AAACB1234C1ZL', signatoryName: 'A. Shah', signatoryTitle: 'Director', lin: 'LIN-SAMPLE', footerBrand: false });
    setEmployee({ ...blankEmployee(), id: 'sample-emp', name: 'R. Mehta', firstName: 'R.', gender: 'woman', parentName: 'K. Mehta', dob: '1994-04-02', code: 'E01', designation: 'Accountant', department: 'Finance', employmentType: 'Regular', skill: 'Skilled', doj: '2022-06-01', lwd: '2026-11-30', place: 'Ahmedabad', ctc: '600000', basic: '240000', monthly: '50000', notice: '30 days', probation: '3 months' });
    setDuties('Keep the books, raise invoices and reconcile the bank.');
    setSample(true);
    setErr('');
  }

  const toneable = type === 'offer' || type === 'increment' || type === 'experience' || type === 'relieving';

  return (
    <div className="ba doc-pad">
      <p className="ba-privacy">{PRIVACY}</p>
      <div className="ba-actions no-print">
        <button type="button" className="ba-ghost" onClick={loadSample}>Load sample data</button>
        <button type="button" className="ba-ghost" onClick={() => { employeesStore().clear(); setEmployees([]); setIssued([]); setEmployee(blankEmployee()); setNote('Saved letters cleared on this device.'); }}>Clear saved details</button>
      </div>
      {sample && <p className="ba-warn">Sample data. Names and numbers are made up.</p>}
      {note && <p className="ok-line">{note}</p>}
      {err && <p className="ba-error" role="alert">{err}</p>}

      <div className="doc-work">
        <div>
          {groups.map((group) => (
            <div key={group}>
              <p className="ba-kicker">{group}</p>
              <div className="chip-row">
                {LETTERS.filter((item) => item.group === group).map((item) => (
                  <button key={item.id} type="button" className="ba-chip" aria-pressed={type === item.id} onClick={() => { setType(item.id); const url = new URL(window.location.href); url.searchParams.set('type', item.id); window.history.replaceState(null, '', url.pathname + url.search); }}>{item.name.replace(' letter', '').replace(' certificate', '')}</button>
                ))}
              </div>
            </div>
          ))}

          <section className="ba-card">
            <h2>Letterhead</h2>
            <div className="ba-grid cols-2">
              <label>Company name<input value={firm.legalName} onChange={(event) => setFirm({ ...firm, legalName: event.target.value })} /></label>
              <label>Address<textarea value={firm.address} onChange={(event) => setFirm({ ...firm, address: event.target.value })} /></label>
              <label>Signatory<input value={firm.signatoryName} onChange={(event) => setFirm({ ...firm, signatoryName: event.target.value })} /></label>
              <label>Designation<input value={firm.signatoryTitle} onChange={(event) => setFirm({ ...firm, signatoryTitle: event.target.value })} /></label>
              <label>LIN (optional)<input value={firm.lin} onChange={(event) => setFirm({ ...firm, lin: event.target.value })} /></label>
              <label>CIN or GSTIN (optional)<input value={firm.gstin} onChange={(event) => setFirm({ ...firm, gstin: event.target.value.toUpperCase() })} /></label>
              <label>Reference prefix<input value={prefix} onChange={(event) => setPrefix(event.target.value.toUpperCase().slice(0, 8))} /></label>
              <label>Next number<input inputMode="numeric" value={String(seq)} onChange={(event) => setSeq(Math.max(1, parseInt(event.target.value || '1', 10) || 1))} /></label>
            </div>
            <p className="ba-hint">Next reference {ref}. The series lives on this device.</p>
            <label>Logo
              <input type="file" accept="image/png,image/jpeg,image/svg+xml,.png,.jpg,.jpeg,.svg" onChange={async (event) => {
                const file = event.target.files?.[0];
                event.target.value = '';
                if (!file) return;
                try { setFirm({ ...firm, logo: await readImage(file) }); setErr(''); }
                catch (error) { setErr((error as Error).message); }
              }} />
            </label>
            <label>Signature or stamp
              <input type="file" accept="image/png,image/jpeg,image/svg+xml,.png,.jpg,.jpeg,.svg" onChange={async (event) => {
                const file = event.target.files?.[0];
                event.target.value = '';
                if (!file) return;
                try { setFirm({ ...firm, signature: await readImage(file) }); }
                catch (error) { setErr((error as Error).message); }
              }} />
            </label>
            <label className="ba-check"><input type="checkbox" checked={firm.footerBrand} onChange={(event) => setFirm({ ...firm, footerBrand: event.target.checked })} />Add “Made with Bizgenix AI” footer</label>
            <button type="button" className="ba-ghost" onClick={saveFirm}>Save letterhead</button>
          </section>

          <section className="ba-card">
            <h2>Employee</h2>
            {employees.length > 0 && (
              <label>Saved employees
                <select value={employee.id} onChange={(event) => { const found = employees.find((item) => item.id === event.target.value); if (found) setEmployee(found); }}>
                  <option value="">Choose</option>
                  {employees.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                </select>
              </label>
            )}
            <div className="ba-grid cols-2">
              <label>Name<input value={employee.name} onChange={(event) => setEmployee({ ...employee, name: event.target.value })} /></label>
              <label>First name, for the greeting<input value={employee.firstName} onChange={(event) => setEmployee({ ...employee, firstName: event.target.value })} /></label>
              <label>Designation<input value={employee.designation} onChange={(event) => setEmployee({ ...employee, designation: event.target.value })} /></label>
              <label>Department<input value={employee.department} onChange={(event) => setEmployee({ ...employee, department: event.target.value })} /></label>
              <label>Type of employment
                <select value={employee.employmentType} onChange={(event) => setEmployee({ ...employee, employmentType: event.target.value })}>
                  {['Regular', 'Fixed-term', 'Contract', 'Intern'].map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label>Skill category
                <select value={employee.skill} onChange={(event) => setEmployee({ ...employee, skill: event.target.value })}>
                  <option value="">Select</option>
                  {['Unskilled', 'Semi-skilled', 'Skilled', 'Highly skilled'].map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label>Date of joining<input type="date" value={employee.doj} onChange={(event) => setEmployee({ ...employee, doj: event.target.value })} /></label>
              <label>Last working day<input type="date" value={employee.lwd} onChange={(event) => setEmployee({ ...employee, lwd: event.target.value })} /></label>
              <label>Date of birth<input type="date" value={employee.dob} onChange={(event) => setEmployee({ ...employee, dob: event.target.value })} /></label>
              <label>Father or mother<input value={employee.parentName} onChange={(event) => setEmployee({ ...employee, parentName: event.target.value })} /></label>
              <label>Employee code<input value={employee.code} onChange={(event) => setEmployee({ ...employee, code: event.target.value })} /></label>
              <label>UAN<input value={employee.uan} onChange={(event) => setEmployee({ ...employee, uan: event.target.value })} /></label>
              <label>ESIC number<input value={employee.esic} onChange={(event) => setEmployee({ ...employee, esic: event.target.value })} /></label>
              <label>Place of work<input value={employee.place} onChange={(event) => setEmployee({ ...employee, place: event.target.value })} /></label>
              <label>Annual CTC<input inputMode="decimal" value={employee.ctc} onChange={(event) => setEmployee({ ...employee, ctc: event.target.value })} /></label>
              <label>Basic, annual<input inputMode="decimal" value={employee.basic} onChange={(event) => setEmployee({ ...employee, basic: event.target.value })} /></label>
              <label>Monthly gross<input inputMode="decimal" value={employee.monthly} onChange={(event) => setEmployee({ ...employee, monthly: event.target.value })} /></label>
            </div>
            <button type="button" className="ba-ghost" onClick={saveEmployee}>Save this employee</button>
            {span?.error && <p className="ba-error">{span.error}</p>}
            {span?.text && <p className="ba-hint">Service: {span.text}.</p>}
            {employee.employmentType === 'Fixed-term' && <p className="ba-hint">{FIXED_TERM_PARITY}</p>}
          </section>

          <section className="ba-card">
            <h2>This letter</h2>
            <label>Date<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
            {toneable && (
              <div className="chip-row">
                <button type="button" className="ba-chip" aria-pressed={tone === 'formal'} onClick={() => setTone('formal')}>Formal</button>
                <button type="button" className="ba-chip" aria-pressed={tone === 'warm'} onClick={() => setTone('warm')}>Warm</button>
              </div>
            )}
            {(type === 'offer' || type === 'appointment' || type === 'confirmation') && (
              <>
                <label>Probation<input value={employee.probation} onChange={(event) => setEmployee({ ...employee, probation: event.target.value })} /></label>
                <label>Notice<input value={employee.notice} onChange={(event) => setEmployee({ ...employee, notice: event.target.value })} /></label>
                <label>Broad duties<textarea value={duties} onChange={(event) => setDuties(event.target.value)} /></label>
              </>
            )}
            {type === 'offer' && (
              <div>
                <label className="ba-check"><input type="checkbox" checked={clauses.probation} onChange={(event) => setClauses({ ...clauses, probation: event.target.checked })} />Probation clause</label>
                <label className="ba-check"><input type="checkbox" checked={clauses.notice} onChange={(event) => setClauses({ ...clauses, notice: event.target.checked })} />Notice clause</label>
                <label className="ba-check"><input type="checkbox" checked={clauses.confidentiality} onChange={(event) => setClauses({ ...clauses, confidentiality: event.target.checked })} />Confidentiality</label>
                <label className="ba-check"><input type="checkbox" checked={clauses.documents} onChange={(event) => setClauses({ ...clauses, documents: event.target.checked })} />Documents to bring</label>
                <label className="ba-check"><input type="checkbox" checked={showWage} onChange={(event) => setShowWage(event.target.checked)} />Show the 50% wage check</label>
                {wage && <p className="ba-warn">{wage}</p>}
              </div>
            )}
            {type === 'appointment' && (
              <>
                <label>EPF and ESIC<textarea value={epf} onChange={(event) => setEpf(event.target.value)} /></label>
                <p className="ba-hint">{HR_NOTE}</p>
                <ul className="find-list">
                  {missing.length === 0 ? <li className="warn">Every listed field has an entry. You still check the state’s rule.</li> : missing.map((item) => <li key={item} className="warn">{item} is empty. Download is still allowed.</li>)}
                </ul>
              </>
            )}
            {(type === 'increment' || type === 'confirmation' || type === 'promotion' || type === 'transfer') && (
              <label>Effective date<input type="date" value={effective} onChange={(event) => setEffective(event.target.value)} /></label>
            )}
            {type === 'increment' && <label>Increase %<input inputMode="decimal" value={percent} onChange={(event) => setPercent(event.target.value)} /></label>}
            {type === 'promotion' && <label>New designation<input value={newDesignation} onChange={(event) => setNewDesignation(event.target.value)} /></label>}
            {type === 'transfer' && <label>New place of work<input value={newPlace} onChange={(event) => setNewPlace(event.target.value)} /></label>}
            {(type === 'warning' || type === 'termination') && (
              <>
                <label>Facts, with dates<textarea value={issue} onChange={(event) => setIssue(event.target.value)} /></label>
                <label>Days to reply<input inputMode="numeric" value={explainDays} onChange={(event) => setExplainDays(event.target.value)} /></label>
                <p className="ba-warn">Get advice before issuing. Follow your standing orders or service rules.</p>
              </>
            )}
            {(type === 'relieving' || type === 'experience') && (
              <>
                <div className="chip-row">
                  <button type="button" className="ba-chip" aria-pressed={conduct === 'wish'} onClick={() => setConduct('wish')}>We wish them well</button>
                  <button type="button" className="ba-chip" aria-pressed={conduct === 'good'} onClick={() => setConduct('good')}>Conduct was good</button>
                  <button type="button" className="ba-chip" aria-pressed={conduct === 'none'} onClick={() => setConduct('none')}>No conduct line</button>
                </div>
                {type === 'relieving' && <label className="ba-check"><input type="checkbox" checked={duesClear} onChange={(event) => setDuesClear(event.target.checked)} />Cleared of dues</label>}
              </>
            )}
            {type === 'noc' && <label>Purpose<textarea value={purpose} onChange={(event) => setPurpose(event.target.value)} /></label>}
            {type === 'full-final' && (
              <div className="ba-grid cols-2">
                <label>Day-count method
                  <select value={method} onChange={(event) => setMethod(event.target.value as DayMethod)}>
                    <option value="calendar">Calendar days in the month</option>
                    <option value="26">26 days</option>
                    <option value="30">30 days</option>
                  </select>
                </label>
                <label>Leave days<input inputMode="decimal" value={leaveDays} onChange={(event) => setLeaveDays(event.target.value)} /></label>
                <label>Encashment divisor<input inputMode="decimal" value={divisor} onChange={(event) => setDivisor(event.target.value)} /></label>
                <label>Notice shortfall (₹)<input inputMode="decimal" value={noticeCut} onChange={(event) => setNoticeCut(event.target.value)} /></label>
                <label>Advance (₹)<input inputMode="decimal" value={advance} onChange={(event) => setAdvance(event.target.value)} /></label>
                <p className="ba-hint">Salary to last day ₹{salary.toLocaleString('en-IN')}. Leave encashment ₹{encash.rupees.toLocaleString('en-IN')} (the divisor is your policy). Net ₹{net.toLocaleString('en-IN')}.</p>
              </div>
            )}
            <p className="ba-hint">This is a helper, not legal advice.</p>
          </section>

          <section className="ba-card no-print">
            <h2>Bulk</h2>
            <p>A CSV with columns code, name and designation. One letter type for every row, packed as a zip of PDFs plus a register.</p>
            <label>Employee file
              <input type="file" accept=".csv,text/csv,.xlsx" onChange={async (event) => {
                const file = event.target.files?.[0];
                event.target.value = '';
                if (file) await bulk(file);
              }} />
            </label>
          </section>
        </div>

        <div className="doc-stage" id="doc-preview">
          <p className="ba-kicker">Live preview</p>
          <article className="letter-sheet" aria-label="Letter preview">
            <header>
              {firm.logo ? <img src={firm.logo} alt="" /> : null}
              <div>
                <h3>{firm.legalName || 'Your company'}</h3>
                <p>{firm.address}</p>
              </div>
            </header>
            <hr className="letter-rule" />
            {rendered.blocks.map((block, index) => {
              if (block.type === 'heading') return <h3 key={index}>{block.text}</h3>;
              if (block.type === 'meta') return <p key={index}>{block.rows.map(([k, v]) => `${k}: ${v}`).join(' · ')}</p>;
              if (block.type === 'paragraph') return <p key={index}>{block.text}</p>;
              if (block.type === 'note') return <p key={index} className="ba-warn">{block.text}</p>;
              if (block.type === 'table') return (
                <div className="ba-scroll" key={index}>
                  <table>
                    <thead><tr>{block.headers.map((head) => <th key={head}>{head}</th>)}</tr></thead>
                    <tbody>{block.rows.map((row, ri) => <tr key={ri}>{row.map((cell, ci) => <td key={ci}>{cell}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              );
              if (block.type === 'sign') return (
                <div className="letter-sign" key={index}>
                  {firm.signature ? <img src={firm.signature} alt="" /> : <p className="doc-signed">{block.name || 'Signatory'}</p>}
                  <p>For {firm.legalName || 'the company'}</p>
                  <p>{block.designation}</p>
                </div>
              );
              return null;
            })}
            {firm.footerBrand && <p className="doc-brand">Made with Bizgenix AI</p>}
          </article>
          <p className="ba-hint">Preview text is escaped. A name cannot change the page.</p>
        </div>
      </div>

      <div className="ba-actions no-print">
        <button type="button" className="ba-btn" onClick={downloadPdf} disabled={busy}>{busy ? 'Making the PDF…' : 'Download PDF'}</button>
        <button type="button" className="ba-ghost" onClick={downloadDoc}>Download Word</button>
        <button type="button" className="ba-ghost" onClick={async () => { await navigator.clipboard.writeText(letterToText(fields)); setNote('Letter copied as text.'); }}>Copy text</button>
      </div>

      <section className="ba-card no-print">
        <h2>Issued on this device</h2>
        <div className="ba-scroll">
          <table>
            <thead><tr><th>Reference</th><th>Date</th><th>Employee</th><th>Letter</th></tr></thead>
            <tbody>
              {issued.length === 0 && <tr><td colSpan={4}>Letters you download are listed here.</td></tr>}
              {issued.map((row) => (
                <tr key={row.id}><td>{row.ref}</td><td>{longDate(row.date)}</td><td>{row.employee}</td><td>{letterMeta(row.type).name}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="no-print">
        <PromptPack
          names={[employee.name, firm.legalName, employee.parentName].filter(Boolean)}
          prompts={[
            { title: 'Warmer offer', body: `Rewrite this offer letter in a warmer tone for a ${employee.designation || '[ROLE]'} candidate without changing any numbers or terms:\n${letterToText(fields)}` },
            { title: 'Duties paragraph', body: `Draft the job duties paragraph for a ${employee.designation || '[DESIGNATION]'} in a [INDUSTRY] company in 5 bullet points for an appointment letter.` },
            { title: 'Labour Code check', body: `Check this appointment letter for anything missing compared with a standard Indian appointment letter under the Labour Codes, and list what to add. This is not legal advice.\n${letterToText(fields)}` },
            { title: 'Fair warning letter', body: `Write a fair, factual warning letter for ${issue || '[ISSUE]'} that happened on [DATES], asking for an explanation within ${explainDays || '[N]'} days, without insulting language.` },
            { title: 'Note with the relieving letter', body: `Write a short, kind message to send with this relieving letter. Last working day ${employee.lwd || '[DATE]'}. Employee ${employee.name || '[NAME]'}.` },
            { title: 'Onboarding checklist', body: `Make an onboarding checklist for a new ${employee.designation || '[ROLE]'} joining on ${employee.doj || '[DATE]'}: documents, accounts, first-week plan.` },
            { title: 'Increment conversation', body: `Turn this increment letter into a 2-minute talk I can give the employee in person:\n${letterToText(fields)}` },
            { title: 'Ask HR for the letter', body: `Write a polite email to my HR asking for my relieving letter and experience certificate. My last working day was ${employee.lwd || '[DATE]'}.` },
          ]}
        />
        <ResultEnquiry
          line="Issuing letters, salary slips and PF every month? We can set up your HR and payroll paperwork once."
          button="Get HR paperwork help"
          prefill="I used the HR letter generator for a __-person team. I want help with: (appointment letters under the Labour Codes / payroll / HR policies)"
        />
        <RulesChecked checked={HR_CHECKED} sources={HR_SOURCES} />
      </div>
      <div className="doc-sticky no-print">
        <a className="ba-ghost" href="#doc-preview">Preview</a>
        <button type="button" className="ba-btn" onClick={downloadPdf}>Download</button>
      </div>
    </div>
  );
}
