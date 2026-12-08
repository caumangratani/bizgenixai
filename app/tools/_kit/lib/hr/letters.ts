import { escapeText, FIXED_TERM_PARITY, longDate, serviceSpan } from './calc';

export type LetterType =
  | 'offer' | 'appointment' | 'internship-offer' | 'confirmation'
  | 'increment' | 'promotion' | 'transfer' | 'warning'
  | 'salary-certificate' | 'employment-verification' | 'noc' | 'bonafide'
  | 'resignation-acceptance' | 'relieving' | 'experience' | 'internship-certificate'
  | 'full-final' | 'termination';

export type LetterGroup = 'Joining' | 'During employment' | 'Leaving';

export const LETTERS: { id: LetterType; group: LetterGroup; name: string; aliases: string[] }[] = [
  { id: 'offer', group: 'Joining', name: 'Offer letter', aliases: ['offer'] },
  { id: 'appointment', group: 'Joining', name: 'Appointment letter', aliases: ['appointment'] },
  { id: 'internship-offer', group: 'Joining', name: 'Internship offer', aliases: ['internship-offer', 'intern-offer'] },
  { id: 'confirmation', group: 'Joining', name: 'Confirmation letter', aliases: ['confirmation'] },
  { id: 'increment', group: 'During employment', name: 'Salary increment letter', aliases: ['increment', 'salary-increment'] },
  { id: 'promotion', group: 'During employment', name: 'Promotion letter', aliases: ['promotion'] },
  { id: 'transfer', group: 'During employment', name: 'Transfer letter', aliases: ['transfer'] },
  { id: 'warning', group: 'During employment', name: 'Warning letter', aliases: ['warning'] },
  { id: 'salary-certificate', group: 'During employment', name: 'Salary certificate', aliases: ['salary-certificate', 'salary'] },
  { id: 'employment-verification', group: 'During employment', name: 'Employment verification letter', aliases: ['employment-verification', 'verification'] },
  { id: 'noc', group: 'During employment', name: 'No-objection letter', aliases: ['noc'] },
  { id: 'bonafide', group: 'During employment', name: 'Bonafide certificate', aliases: ['bonafide'] },
  { id: 'resignation-acceptance', group: 'Leaving', name: 'Resignation acceptance', aliases: ['resignation-acceptance', 'resignation'] },
  { id: 'relieving', group: 'Leaving', name: 'Relieving letter', aliases: ['relieving'] },
  { id: 'experience', group: 'Leaving', name: 'Experience certificate', aliases: ['experience'] },
  { id: 'internship-certificate', group: 'Leaving', name: 'Internship certificate', aliases: ['internship-certificate', 'internship'] },
  { id: 'full-final', group: 'Leaving', name: 'Full and final settlement', aliases: ['full-final', 'fnf'] },
  { id: 'termination', group: 'Leaving', name: 'Termination letter', aliases: ['termination'] },
];

/** PDF and Word of the same letter share one reference. A different letter takes the next number. */
export function assignExportRef(input: { lock: { key: string; ref: string } | null; key: string; liveRef: string; seq: number }): { ref: string; seq: number; lock: { key: string; ref: string } } {
  if (input.lock && input.lock.key === input.key) return { ref: input.lock.ref, seq: input.seq, lock: input.lock };
  return { ref: input.liveRef, seq: input.seq + 1, lock: { key: input.key, ref: input.liveRef } };
}

export function letterTypeFromQuery(value: string | null | undefined): LetterType | null {
  if (!value) return null;
  const key = value.trim().toLowerCase();
  return LETTERS.find((item) => item.id === key || item.aliases.includes(key))?.id ?? null;
}

export function letterMeta(id: LetterType) {
  return LETTERS.find((item) => item.id === id) ?? LETTERS[0];
}

export type Tone = 'formal' | 'warm';

export type LetterFields = {
  type: LetterType;
  tone: Tone;
  ref: string;
  date: string;
  companyName: string;
  companyAddress: string;
  signatory: string;
  designationSign: string;
  lin?: string;
  cin?: string;
  gstin?: string;
  employeeName: string;
  firstName: string;
  gender?: 'woman' | 'man' | '';
  parentName?: string;
  dob?: string;
  code?: string;
  uan?: string;
  esic?: string;
  designation: string;
  department?: string;
  employmentType?: string;
  skill?: string;
  doj?: string;
  lwd?: string;
  place?: string;
  manager?: string;
  ctc?: string;
  basic?: string;
  da?: string;
  hra?: string;
  allowances?: string;
  monthly?: string;
  notice?: string;
  probation?: string;
  duties?: string;
  epf?: string;
  effective?: string;
  oldCtc?: string;
  newCtc?: string;
  arrears?: string;
  issue?: string;
  explainDays?: string;
  purpose?: string;
  newPlace?: string;
  newDesignation?: string;
  conduct?: 'wish' | 'good' | 'none';
  duesClear?: boolean;
  earnings?: { label: string; amount: string }[];
  deductions?: { label: string; amount: string }[];
  net?: string;
  netWords?: string;
  payDate?: string;
  clauses?: { probation?: boolean; notice?: boolean; confidentiality?: boolean; documents?: boolean };
  footerBrand?: boolean;
};

export type Block =
  | { type: 'heading'; text: string }
  | { type: 'meta'; rows: [string, string][] }
  | { type: 'paragraph'; text: string }
  | { type: 'bullets'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'sign'; name: string; designation: string }
  | { type: 'note'; text: string };

function dear(f: LetterFields): string {
  const name = f.firstName.trim() || f.employeeName.trim() || 'colleague';
  return f.tone === 'warm' ? `Dear ${name},` : `Dear ${name},`;
}

function open(f: LetterFields, formal: string, warm: string): string {
  return f.tone === 'warm' ? warm : formal;
}

export function renderLetter(raw: LetterFields): { title: string; blocks: Block[]; strongNote: boolean } {
  const f: LetterFields = {
    ...raw,
    employeeName: raw.employeeName.trim(),
    companyName: raw.companyName.trim(),
  };
  const title = letterMeta(f.type).name;
  const blocks: Block[] = [];
  const meta: [string, string][] = [];
  if (f.ref) meta.push(['Reference', f.ref]);
  if (f.date) meta.push(['Date', longDate(f.date)]);
  if (meta.length) blocks.push({ type: 'meta', rows: meta });
  blocks.push({ type: 'heading', text: title });

  const span = f.doj && f.lwd ? serviceSpan(f.doj, f.lwd) : null;
  const fixed = (f.employmentType || '').toLowerCase().includes('fixed');

  switch (f.type) {
    case 'offer':
      blocks.push({ type: 'paragraph', text: dear(f) });
      blocks.push({ type: 'paragraph', text: open(f,
        `We are pleased to offer you the position of ${f.designation || '[designation]'} at ${f.companyName || '[company]'}${f.department ? `, ${f.department}` : ''}.`,
        `We would like you to join us as ${f.designation || '[designation]'} at ${f.companyName || '[company]'}${f.department ? `, ${f.department}` : ''}.`) });
      blocks.push({ type: 'paragraph', text: `Date of joining: ${f.doj ? longDate(f.doj) : '[date]'}. Place of work: ${f.place || '[place]'}.` });
      if (f.ctc) {
        blocks.push({ type: 'paragraph', text: 'Salary annexure' });
        blocks.push({ type: 'table', headers: ['Component', 'Amount'], rows: [
          ['Annual CTC', f.ctc],
          ['Basic, monthly', f.basic || '—'],
          ['Dearness allowance, monthly', f.da || '—'],
          ['HRA, monthly', f.hra || '—'],
          ['Other allowances, monthly', f.allowances || '—'],
          ['Monthly gross', f.monthly || '—'],
        ] });
      }
      if (f.clauses?.probation !== false && f.probation) blocks.push({ type: 'paragraph', text: `Probation: ${f.probation}. Confirmation follows a written letter.` });
      if (f.clauses?.notice !== false && f.notice) blocks.push({ type: 'paragraph', text: `Notice period: ${f.notice}, on either side, after confirmation.` });
      if (f.clauses?.confidentiality) blocks.push({ type: 'paragraph', text: 'You will keep the company’s customer lists, prices and processes confidential during employment and after it ends.' });
      if (f.clauses?.documents) blocks.push({ type: 'paragraph', text: 'Please bring identity proof, address proof, bank details and previous employment papers on the joining day.' });
      if (fixed) blocks.push({ type: 'paragraph', text: FIXED_TERM_PARITY });
      blocks.push({ type: 'paragraph', text: 'This offer is not an appointment letter. A detailed appointment letter follows when you join. This letter is a draft for the employer to issue. It is not legal advice.' });
      break;
    case 'appointment':
      blocks.push({ type: 'paragraph', text: dear(f) });
      blocks.push({ type: 'paragraph', text: `This letter appoints you as ${f.designation || '[designation]'} with ${f.companyName || '[company]'}, with effect from ${f.doj ? longDate(f.doj) : '[date of joining]'}.` });
      blocks.push({ type: 'table', headers: ['Field', 'Detail'], rows: appointmentRows(f) });
      if (f.duties) blocks.push({ type: 'paragraph', text: `Broad duties: ${f.duties}` });
      if (f.gender === 'woman') blocks.push({ type: 'paragraph', text: 'Maternity benefit, where the law applies to this establishment, will be extended as the Code on Social Security provides.' });
      if (fixed) blocks.push({ type: 'paragraph', text: FIXED_TERM_PARITY });
      blocks.push({ type: 'paragraph', text: 'Rule 6 is a central rule. Check your state’s rules before you treat this letter as complete. This is a helper, not legal advice.' });
      break;
    case 'internship-offer':
      blocks.push({ type: 'paragraph', text: dear(f) });
      blocks.push({ type: 'paragraph', text: `We offer you an internship as ${f.designation || 'an intern'} from ${f.doj ? longDate(f.doj) : '[start]'} to ${f.lwd ? longDate(f.lwd) : '[end]'} at ${f.place || 'our office'}.` });
      blocks.push({ type: 'paragraph', text: `Stipend: ${f.monthly || f.ctc || 'as discussed'}. This is a stipend, not a salary, and the internship does not by itself create a permanent post.` });
      break;
    case 'confirmation':
      blocks.push({ type: 'paragraph', text: dear(f) });
      blocks.push({ type: 'paragraph', text: open(f,
        `Your probation has ended. You are confirmed as ${f.designation || '[designation]'} with effect from ${f.effective ? longDate(f.effective) : '[date]'}.`,
        `Your probation is complete. From ${f.effective ? longDate(f.effective) : '[date]'}, you are a confirmed ${f.designation || '[designation]'}.`) });
      if (f.notice) blocks.push({ type: 'paragraph', text: `Notice period after confirmation: ${f.notice}.` });
      break;
    case 'increment':
      blocks.push({ type: 'paragraph', text: dear(f) });
      blocks.push({ type: 'paragraph', text: open(f,
        `Your salary is revised with effect from ${f.effective ? longDate(f.effective) : '[date]'}.`,
        `We are glad to revise your salary from ${f.effective ? longDate(f.effective) : '[date]'}.`) });
      blocks.push({ type: 'table', headers: ['', 'Amount'], rows: [
        ['Earlier annual CTC', f.oldCtc || '—'],
        ['Revised annual CTC', f.newCtc || '—'],
        ['Revised monthly amount', f.monthly || '—'],
        ['Arrears, if any', f.arrears || 'Nil'],
      ] });
      break;
    case 'promotion':
      blocks.push({ type: 'paragraph', text: dear(f) });
      blocks.push({ type: 'paragraph', text: `You are promoted to ${f.newDesignation || f.designation || '[designation]'} with effect from ${f.effective ? longDate(f.effective) : '[date]'}${f.department ? `, in ${f.department}` : ''}.` });
      if (f.newCtc) blocks.push({ type: 'paragraph', text: `Revised annual CTC: ${f.newCtc}.` });
      break;
    case 'transfer':
      blocks.push({ type: 'paragraph', text: dear(f) });
      blocks.push({ type: 'paragraph', text: `Your place of work will be ${f.newPlace || '[place]'} with effect from ${f.effective ? longDate(f.effective) : '[date]'}.` });
      if (f.manager) blocks.push({ type: 'paragraph', text: `You will report to ${f.manager}.` });
      break;
    case 'warning':
      blocks.push({ type: 'paragraph', text: dear(f) });
      blocks.push({ type: 'paragraph', text: `This letter records the following, and asks for your written explanation within ${f.explainDays || '7'} days: ${f.issue || '[state the facts, dates and what was expected]'}.` });
      blocks.push({ type: 'paragraph', text: 'Please set out your explanation in writing. A decision will follow after that explanation is read.' });
      blocks.push({ type: 'note', text: 'Get advice before issuing. Follow your standing orders or service rules.' });
      break;
    case 'salary-certificate':
      blocks.push({ type: 'paragraph', text: 'To whom it may concern,' });
      blocks.push({ type: 'paragraph', text: `This is to certify that ${f.employeeName || '[name]'} is employed with ${f.companyName || '[company]'} as ${f.designation || '[designation]'} since ${f.doj ? longDate(f.doj) : '[date]'}.` });
      blocks.push({ type: 'paragraph', text: `Monthly gross pay is ${f.monthly || '[amount]'}. This certificate is issued on request.` });
      break;
    case 'employment-verification':
      blocks.push({ type: 'paragraph', text: 'To whom it may concern,' });
      blocks.push({ type: 'paragraph', text: `This confirms that ${f.employeeName || '[name]'} (employee code ${f.code || '—'}) is employed with ${f.companyName || '[company]'} as ${f.designation || '[designation]'} from ${f.doj ? longDate(f.doj) : '[date]'}.` });
      break;
    case 'noc':
      blocks.push({ type: 'paragraph', text: 'To whom it may concern,' });
      blocks.push({ type: 'paragraph', text: `${f.companyName || '[company]'} has no objection to ${f.employeeName || '[name]'}, ${f.designation || '[designation]'}, for the following purpose: ${f.purpose || '[purpose]'}.` });
      break;
    case 'bonafide':
      blocks.push({ type: 'paragraph', text: 'To whom it may concern,' });
      blocks.push({ type: 'paragraph', text: `This is to certify that ${f.employeeName || '[name]'} is a bonafide employee of ${f.companyName || '[company]'}, working as ${f.designation || '[designation]'} since ${f.doj ? longDate(f.doj) : '[date]'}.` });
      break;
    case 'resignation-acceptance':
      blocks.push({ type: 'paragraph', text: dear(f) });
      blocks.push({ type: 'paragraph', text: `Your resignation is accepted. Your last working day will be ${f.lwd ? longDate(f.lwd) : '[date]'}.` });
      blocks.push({ type: 'paragraph', text: 'Please complete the handover and return company property before that day. A relieving letter follows once the exit steps are done.' });
      break;
    case 'relieving':
      blocks.push({ type: 'paragraph', text: 'To whom it may concern,' });
      blocks.push({ type: 'paragraph', text: open(f,
        `This is to confirm that ${f.employeeName || '[name]'} has been relieved from the services of ${f.companyName || '[company]'} on ${f.lwd ? longDate(f.lwd) : '[date]'}. The last designation was ${f.designation || '[designation]'}.`,
        `${f.employeeName || '[name]'} worked with us as ${f.designation || '[designation]'} and was relieved on ${f.lwd ? longDate(f.lwd) : '[date]'}.`) });
      if (f.duesClear) blocks.push({ type: 'paragraph', text: 'Dues recorded on our books have been cleared.' });
      if (f.conduct === 'wish') blocks.push({ type: 'paragraph', text: 'We wish them well.' });
      if (f.conduct === 'good') blocks.push({ type: 'paragraph', text: 'Their conduct during employment was good.' });
      blocks.push({ type: 'paragraph', text: 'Full and final wages are payable within two working days of leaving, where the Code on Wages applies. Please confirm the date that applies to this employee.' });
      break;
    case 'experience':
      blocks.push({ type: 'paragraph', text: 'To whom it may concern,' });
      blocks.push({ type: 'paragraph', text: `${f.employeeName || '[name]'} was employed with ${f.companyName || '[company]'} from ${f.doj ? longDate(f.doj) : '[joining]'} to ${f.lwd ? longDate(f.lwd) : '[last day]'} as ${f.designation || '[designation]'}.` });
      if (span?.text) blocks.push({ type: 'paragraph', text: `The period of service is ${span.text}.` });
      if (f.conduct === 'good') blocks.push({ type: 'paragraph', text: 'Their conduct during this period was good.' });
      if (f.conduct === 'wish') blocks.push({ type: 'paragraph', text: 'We wish them well.' });
      blocks.push({ type: 'paragraph', text: 'Where model standing orders apply to an industrial establishment with 300 or more workers, a service certificate is due within 10 days of leaving. Please confirm whether that rule applies here.' });
      break;
    case 'internship-certificate':
      blocks.push({ type: 'paragraph', text: 'To whom it may concern,' });
      blocks.push({ type: 'paragraph', text: `${f.employeeName || '[name]'} completed an internship with ${f.companyName || '[company]'} as ${f.designation || 'an intern'} from ${f.doj ? longDate(f.doj) : '[start]'} to ${f.lwd ? longDate(f.lwd) : '[end]'}.` });
      break;
    case 'full-final':
      blocks.push({ type: 'paragraph', text: dear(f) });
      blocks.push({ type: 'paragraph', text: `Full and final settlement for ${f.employeeName || '[name]'}, last working day ${f.lwd ? longDate(f.lwd) : '[date]'}.` });
      blocks.push({ type: 'table', headers: ['Head', 'Amount (₹)'], rows: [
        ...(f.earnings ?? []).map((row) => [row.label, row.amount] as [string, string]),
        ...(f.deductions ?? []).map((row) => [row.label, `− ${row.amount}`] as [string, string]),
        ['Net payable', f.net || '—'],
      ] });
      if (f.netWords) blocks.push({ type: 'paragraph', text: `Amount in words: ${f.netWords}` });
      if (f.payDate) blocks.push({ type: 'paragraph', text: `Payment date: ${longDate(f.payDate)}.` });
      blocks.push({ type: 'paragraph', text: 'Wages on leaving are payable within two working days, where the Code on Wages applies. Leave encashment here uses the divisor you chose. That divisor is a policy choice.' });
      break;
    case 'termination':
      blocks.push({ type: 'paragraph', text: dear(f) });
      blocks.push({ type: 'paragraph', text: `Your employment with ${f.companyName || '[company]'} will end on ${f.lwd ? longDate(f.lwd) : '[date]'}.` });
      if (f.issue) blocks.push({ type: 'paragraph', text: f.issue });
      blocks.push({ type: 'note', text: 'Get advice before issuing. Follow your standing orders or service rules.' });
      break;
    default:
      break;
  }

  blocks.push({ type: 'sign', name: f.signatory || '', designation: f.designationSign || '' });
  const strongNote = f.type === 'warning' || f.type === 'termination';
  return { title, blocks, strongNote };
}

function appointmentRows(f: LetterFields): string[][] {
  return [
    ['Name', f.employeeName || '—'],
    ['Date of birth', f.dob ? longDate(f.dob) : '—'],
    ["Father's or mother's name", f.parentName || '—'],
    ['LIN of the establishment', f.lin || '—'],
    ['UAN', f.uan || '—'],
    ['ESIC number', f.esic || '—'],
    ['Designation', f.designation || '—'],
    ['Type of employment', f.employmentType || '—'],
    ['Skill category', f.skill || '—'],
    ['Date of joining', f.doj ? longDate(f.doj) : '—'],
    ['Wages: basic', f.basic || '—'],
    ['Wages: dearness allowance', f.da || '—'],
    ['Other allowances', f.allowances || '—'],
    ['EPF and ESIC', f.epf || '—'],
    ['Place of work', f.place || '—'],
  ];
}

export function letterToText(raw: LetterFields): string {
  const { title, blocks } = renderLetter(raw);
  const lines: string[] = [raw.companyName, raw.companyAddress, '', title];
  for (const block of blocks) {
    if (block.type === 'meta') lines.push(...block.rows.map(([k, v]) => `${k}: ${v}`));
    else if (block.type === 'heading') lines.push('', block.text);
    else if (block.type === 'paragraph' || block.type === 'note') lines.push('', block.text);
    else if (block.type === 'bullets') lines.push(...block.items.map((item) => `• ${item}`));
    else if (block.type === 'table') {
      lines.push(block.headers.join(' | '));
      for (const row of block.rows) lines.push(row.join(' | '));
    } else if (block.type === 'sign') lines.push('', 'For ' + raw.companyName, block.name, block.designation);
  }
  return lines.join('\n');
}

export function letterToHtml(raw: LetterFields): string {
  const { blocks } = renderLetter(raw);
  const parts: string[] = [];
  for (const block of blocks) {
    if (block.type === 'heading') parts.push(`<h1>${escapeText(block.text)}</h1>`);
    else if (block.type === 'paragraph') parts.push(`<p>${escapeText(block.text)}</p>`);
    else if (block.type === 'note') parts.push(`<p><strong>${escapeText(block.text)}</strong></p>`);
    else if (block.type === 'meta') parts.push(`<p>${block.rows.map(([k, v]) => `${escapeText(k)}: ${escapeText(v)}`).join('<br>')}</p>`);
    else if (block.type === 'table') {
      const head = block.headers.map((h) => `<th>${escapeText(h)}</th>`).join('');
      const body = block.rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeText(cell)}</td>`).join('')}</tr>`).join('');
      parts.push(`<table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`);
    } else if (block.type === 'sign') parts.push(`<p>${escapeText(block.name)}<br>${escapeText(block.designation)}</p>`);
    else if (block.type === 'bullets') parts.push(`<ul>${block.items.map((item) => `<li>${escapeText(item)}</li>`).join('')}</ul>`);
  }
  return parts.join('\n');
}

export function bulkPlan(codes: string[], letter: LetterType, fy: string): { file: string; ref: string; code: string }[] {
  return codes.map((code, index) => ({
    code,
    ref: String(index + 1).padStart(3, '0'),
    file: `${code}-${letter}-${fy}.pdf`,
  }));
}
