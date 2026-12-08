'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { gaEvent } from '../../Analytics';
import { PromptPack } from '../_kit/components/PromptPack';
import { ResultEnquiry } from '../_kit/components/ResultEnquiry';
import { RulesChecked } from '../_kit/components/RulesChecked';
import { DocSheet } from '../_kit/components/DocSheet';
import { PRIVACY } from '../_kit/components/ToolByline';
import { blankFirm, newId, type Firm } from '../_kit/lib/company';
import { downloadBytes, downloadText } from '../_kit/lib/download';
import { STATES, checkGstin, stateName } from '../_kit/lib/gst';
import { browserJsonStore } from '../_kit/lib/store';
import { ACCENTS, COPIES_GOODS, COPIES_SERVICES, addIsoDays, blankDraft, blankItem, fileBase, firmFromSample, formatMoney, suggestFor, todayIso, totalsFor, type Draft, type ItemRow, type SavedDoc } from '../_kit/lib/invoice/draft';
import { invoiceXlsx, linesCsv, registerXlsx } from '../_kit/lib/invoice/files';
import { GST_RATE_CHOICES } from '../_kit/lib/invoice/calc';
import { checkInvoiceNumber, SERIES_PREFIX } from '../_kit/lib/invoice/number';
import { reviewDocument } from '../_kit/lib/invoice/checks';
import { INVOICE_CHECKED, INVOICE_SOURCES, RATE_NOTE } from '../_kit/lib/invoice/rules';
import { SAMPLE_CLIENTS, SAMPLE_NOTE, SAMPLE_PRODUCTS, SAMPLE_SELLER, sampleLines } from '../_kit/lib/invoice/sample';
import type { DocMode } from '../_kit/lib/invoice/types';
import '../_kit/batch.css';
import '../_kit/docs.css';

type Client = { id: string; name: string; gstin: string; address: string; state: string; email: string; phone: string };
type Bucket = { firms: Firm[]; activeId: string; docs: SavedDoc[]; clients: Client[] };

const store = () => browserJsonStore<Bucket>('bgx-gst-docs-', 1);
const companyStore = () => browserJsonStore<Firm[]>('bgx-company-', 1);

const INVOICE_MODES: { id: DocMode; label: string }[] = [
  { id: 'tax', label: 'Tax invoice' },
  { id: 'bill', label: 'Bill of supply' },
  { id: 'proforma', label: 'Proforma' },
  { id: 'export', label: 'Export' },
  { id: 'credit', label: 'Credit note' },
  { id: 'debit', label: 'Debit note' },
];
const QUOTE_MODES: { id: DocMode; label: string }[] = [
  { id: 'quote', label: 'Quotation' },
  { id: 'proforma', label: 'Proforma invoice' },
];

async function readImage(file: File): Promise<string> {
  const name = file.name.toLowerCase();
  const ok = file.type === 'image/png' || file.type === 'image/jpeg' || file.type === 'image/svg+xml' || /\.(png|jpe?g|svg)$/.test(name);
  if (!ok) throw new Error('Use a PNG, JPG or SVG file.');
  if (file.size > 2_500_000) throw new Error('That file is over 2.5 MB. Export a smaller image and try again.');
  const data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read that file.'));
    reader.onload = () => resolve(String(reader.result || ''));
    reader.readAsDataURL(file);
  });
  if (file.type === 'image/svg+xml' || name.endsWith('.svg')) return data;
  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('Could not read that image.'));
    img.src = data;
  });
  const scale = Math.min(1, 600 / Math.max(img.width, img.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(img.width * scale));
  canvas.height = Math.max(1, Math.round(img.height * scale));
  canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL(file.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.9);
}

export default function Maker({ page }: { page: 'invoice' | 'quote' }) {
  const router = useRouter();
  const modes = page === 'quote' ? QUOTE_MODES : INVOICE_MODES;
  const [firm, setFirm] = useState<Firm>(blankFirm());
  const [firms, setFirms] = useState<Firm[]>([]);
  const [draft, setDraft] = useState<Draft>(() => blankDraft(page === 'quote' ? 'quote' : 'tax'));
  const [clients, setClients] = useState<Client[]>([]);
  const [docs, setDocs] = useState<SavedDoc[]>([]);
  const [sample, setSample] = useState(false);
  const [busy, setBusy] = useState('');
  const [note, setNote] = useState('');
  const [err, setErr] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    let gone = false;
    (async () => {
      const bucket = await store().load();
      const shared = await companyStore().load();
      if (gone) return;
      const loadedFirms = (shared && shared.length ? shared : bucket?.firms) ?? [];
      if (loadedFirms.length) {
        setFirms(loadedFirms);
        setFirm(loadedFirms.find((item) => item.id === bucket?.activeId) || loadedFirms[0]);
      }
      if (bucket?.clients) setClients(bucket.clients);
      if (bucket?.docs) setDocs(bucket.docs);
      const from = new URLSearchParams(window.location.search).get('from');
      if (from && bucket?.docs) {
        const found = bucket.docs.find((doc) => doc.id === from);
        if (found) {
          const next = suggestFor({ ...found.draft, mode: 'tax', prefix: 'INV' }, bucket.docs.filter((doc) => doc.mode === 'tax').map((doc) => doc.number));
          setDraft({ ...found.draft, id: '', mode: 'tax', prefix: 'INV', reference: `Ref: ${found.number}`, number: next, supply: 'domestic' });
          setNote(`Copied from ${found.number}. The invoice number is the next one in your invoice series.`);
        }
      }
    })();
    return () => { gone = true; };
  }, []);

  const totals = useMemo(() => totalsFor(draft, firm.state || '24'), [draft, firm.state]);
  const sellerGst = firm.gstin.trim().length === 15 ? checkGstin(firm.gstin) : null;
  const buyerGst = draft.buyerGstin.trim().length === 15 ? checkGstin(draft.buyerGstin) : null;
  const numberCheck = checkInvoiceNumber(draft.number);
  const duplicate = docs.some((doc) => doc.number.trim() === draft.number.trim() && doc.id !== draft.id);
  const findings = reviewDocument({
    mode: draft.mode,
    buyerGstin: draft.buyerGstin,
    buyerState: draft.buyerState || draft.placeOfSupply,
    buyerAddress: draft.buyerAddress,
    sellerGstin: firm.gstin,
    taxable: totals.taxable,
    lines: totals.lines.map((line) => ({ hsn: line.hsn })),
    turnover: firm.turnover,
    placeOfSupply: draft.placeOfSupply,
    sellerState: firm.state,
    supply: draft.supply,
    currency: draft.currency,
    country: draft.country,
    numberProblems: draft.number ? numberCheck.problems : [],
    duplicateNumber: duplicate,
    b2b: !!draft.buyerGstin.trim() || draft.supply === 'domestic' && !!draft.buyerGstin,
  });

  async function persistBucket(next: Partial<Bucket>) {
    const bucket: Bucket = {
      firms: next.firms ?? firms,
      activeId: firm.id,
      docs: next.docs ?? docs,
      clients: next.clients ?? clients,
    };
    await store().save(bucket);
    if (next.firms) await companyStore().save(next.firms);
  }

  function patch(partial: Partial<Draft>) {
    setDraft((current) => ({ ...current, ...partial }));
    setSample(false);
    setErr('');
  }

  function patchItem(id: string, partial: Partial<ItemRow>) {
    setDraft((current) => ({ ...current, items: current.items.map((item) => item.id === id ? { ...item, ...partial } : item) }));
    setSample(false);
  }

  function loadSample() {
    const seller = firmFromSample({ ...SAMPLE_SELLER, id: firm.id || 'sample-firm', terms: draft.mode === 'quote' ? 'Prices are valid until the date above.' : SAMPLE_SELLER.terms });
    setFirm(seller);
    const client = page === 'quote' ? SAMPLE_CLIENTS[0] : SAMPLE_CLIENTS[0];
    const lines = sampleLines(draft.mode === 'quote' ? 'quote' : 'tax');
    setDraft((current) => ({
      ...current,
      buyerName: client.name,
      buyerGstin: client.gstin,
      buyerAddress: client.address,
      buyerState: client.state,
      placeOfSupply: client.state,
      buyerEmail: client.email,
      buyerPhone: client.phone,
      items: lines.map((line) => ({ ...blankItem(), ...line, discount: line.discount })),
      number: current.number || suggestFor(current, docs.map((doc) => doc.number)),
    }));
    setClients(SAMPLE_CLIENTS.map((item) => ({ ...item })));
    setSample(true);
    setErr('');
  }

  async function saveFirm() {
    const id = firm.id || newId();
    const nextFirm = { ...firm, id };
    const next = firms.some((item) => item.id === id) ? firms.map((item) => item.id === id ? nextFirm : item) : [...firms, nextFirm];
    setFirm(nextFirm);
    setFirms(next);
    await persistBucket({ firms: next });
    setNote('Firm saved on this device.');
  }

  async function saveClient() {
    if (!draft.buyerName.trim()) { setErr('Add the customer name before saving the customer.'); return; }
    const existing = clients.find((item) => item.name.toLowerCase() === draft.buyerName.trim().toLowerCase());
    const row: Client = { id: existing?.id || newId(), name: draft.buyerName.trim(), gstin: draft.buyerGstin, address: draft.buyerAddress, state: draft.buyerState || draft.placeOfSupply, email: draft.buyerEmail, phone: draft.buyerPhone };
    const next = existing ? clients.map((item) => item.id === existing.id ? row : item) : [...clients, row];
    setClients(next);
    await persistBucket({ clients: next });
    setNote('Customer saved on this device.');
  }

  function rememberDoc(status: SavedDoc['status']): SavedDoc[] {
    const id = draft.id || newId();
    const row: SavedDoc = {
      id, number: draft.number || 'Draft', date: draft.date, client: draft.buyerName || 'Customer', mode: draft.mode,
      taxable: totals.taxable, tax: totals.cgst + totals.sgst + totals.utgst + totals.igst, total: totals.payable, status,
      draft: { ...draft, id }, firmId: firm.id,
    };
    const next = docs.some((doc) => doc.id === id) ? docs.map((doc) => doc.id === id ? row : doc) : [row, ...docs];
    setDocs(next);
    setDraft((current) => ({ ...current, id }));
    return next;
  }

  async function downloadPdf() {
    setErr('');
    if (!firm.legalName.trim() || !draft.buyerName.trim()) { setErr('Add your business name and the customer name first. The form is still here.'); return; }
    setBusy('pdf');
    try {
      const { buildInvoicePdf } = await import('../_kit/lib/invoice/pdf');
      const bytes = await buildInvoicePdf(draft, firm, totals);
      downloadBytes(`${fileBase(draft.number, draft.buyerName)}.pdf`, bytes, 'application/pdf');
      const next = rememberDoc('Sent');
      await persistBucket({ docs: next, firms: firms.some((item) => item.id === firm.id) ? firms : [...firms, firm] });
      gaEvent('file_downloaded', { slug: page === 'quote' ? 'gst-quotation-generator' : 'gst-invoice-generator' });
      setNote('PDF downloaded. Nothing was uploaded.');
    } catch (error) {
      setErr(`Could not make the PDF. ${(error as Error).message} If a name uses Gujarati or Hindi letters, use Print instead.`);
    }
    setBusy('');
  }

  function downloadExcel() {
    downloadBytes(`${fileBase(draft.number, draft.buyerName)}.xlsx`, invoiceXlsx(draft, firm, totals), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    gaEvent('file_downloaded', { slug: page === 'quote' ? 'gst-quotation-generator' : 'gst-invoice-generator' });
    setNote('Excel downloaded.');
  }

  function printSheet() {
    const node = document.getElementById('doc-preview');
    if (!node) return;
    const popup = window.open('', '_blank', 'noopener,noreferrer');
    if (!popup) { setErr('The browser blocked the print window. Allow pop-ups, or use Download PDF.'); return; }
    popup.document.write(`<!doctype html><html><head><title>${draft.number || 'Document'}</title><meta name="viewport" content="width=device-width"><style>
      body{font-family:Inter,Arial,sans-serif;color:#1F2A24;margin:24px} table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
      th,td{padding:8px;border-bottom:1px solid #E4E2D8;text-align:left} th{background:#1E6138;color:#fff} .num{text-align:right}
      h3{font-family:Georgia,serif;color:#1E6138;margin:0} .doc-total{border-bottom:3px solid #C8862A;font-size:26px;font-weight:600}
      .doc-parties{display:grid;grid-template-columns:1fr 1fr;gap:12px;background:#F4F7F5;padding:12px;border-radius:12px}
      .doc-foot{display:flex;justify-content:space-between;gap:16px;margin-top:16px} img{max-width:120px;max-height:48px}
    </style></head><body>${node.innerHTML}</body></html>`);
    popup.document.close();
    popup.focus();
    popup.print();
  }

  async function convert() {
    const nextDocs = rememberDoc('Draft');
    await persistBucket({ docs: nextDocs });
    const id = draft.id || nextDocs[0]?.id;
    router.push(`/tools/gst-invoice-generator?from=${id}`);
  }

  async function clearAll() {
    setFirms([]);
    setFirm(blankFirm());
    setClients([]);
    setDocs([]);
    setDraft(blankDraft(page === 'quote' ? 'quote' : 'tax'));
    store().clear();
    companyStore().clear();
    setNote('Saved details cleared on this device.');
  }

  const names = [firm.legalName, firm.tradeName, draft.buyerName].filter(Boolean);
  const prompts = [
    { title: 'WhatsApp with the invoice', body: `Write a polite WhatsApp message sending invoice ${draft.number || '[NUMBER]'} for ${formatMoney(totals.payable, draft.currency)} to ${draft.buyerName || '[CUSTOMER]'}, due on ${draft.due || '[DUE DATE]'}, with the UPI ID ${firm.upi || '[UPI]'}. Keep it under 60 words, warm and clear.` },
    { title: 'Payment reminder', body: `Draft a firm but friendly payment reminder for invoice ${draft.number || '[NUMBER]'} of ${formatMoney(totals.payable, draft.currency)}, now [DAYS] days overdue. Give three versions: day 1, day 15 and day 30.` },
    { title: 'Check against rule 46', body: `Check this invoice against GST rule 46 and list anything missing or wrong. Seller ${firm.legalName}, GSTIN ${firm.gstin || '[GSTIN]'}. Buyer ${draft.buyerName}, GSTIN ${draft.buyerGstin || 'unregistered'}. Number ${draft.number}. Place of supply ${draft.placeOfSupply}. Lines: ${totals.lines.map((line) => `${line.description} HSN ${line.hsn} ${line.rateLabel}`).join('; ')}. Say which points a CA should confirm.` },
    { title: 'Clearer line descriptions', body: `Rewrite these line descriptions so a buyer understands exactly what they get, max 12 words each: ${totals.lines.map((line) => line.description).filter(Boolean).join(' | ') || '[LINES]'}.` },
    { title: 'Cover note for the quotation', body: `Write a short cover email for quotation ${draft.number || '[NUMBER]'} to ${draft.buyerName || '[CUSTOMER]'} for ${totals.lines.map((line) => line.description).filter(Boolean).join(', ') || '[ITEMS]'}, valid till ${draft.due || '[DATE]'}. Add one line on why to confirm this week, no pressure tactics.` },
    { title: 'Payment and delivery terms', body: `Suggest clear payment terms, delivery terms and a validity clause for this quotation in plain English. Total ${formatMoney(totals.payable, draft.currency)}. Current terms: ${draft.terms || '[SUMMARY]'}.` },
    { title: 'Likely HSN and rate', body: `Suggest the likely HSN or SAC code and GST rate for: ${totals.lines.map((line) => line.description).filter(Boolean).join('; ') || '[DESCRIPTION]'}. Show your reasoning and tell me to confirm on the CBIC rate notification before using it.` },
  ];

  const visibleDocs = docs.filter((doc) => !query || `${doc.number} ${doc.client}`.toLowerCase().includes(query.toLowerCase()));
  const copies = draft.services ? COPIES_SERVICES : COPIES_GOODS;

  return (
    <div className="ba doc-pad">
      <p className="ba-privacy">{PRIVACY}</p>
      <div className="ba-actions no-print">
        <button type="button" className="ba-ghost" onClick={loadSample}>Load sample data</button>
        <button type="button" className="ba-ghost" onClick={clearAll}>Clear saved details</button>
      </div>
      {sample && <p className="ba-warn">{SAMPLE_NOTE}</p>}
      {note && <p className="ok-line">{note}</p>}
      {err && <p className="ba-error" role="alert">{err}</p>}

      <div className="doc-work">
        <div>
          <div className="chip-row" role="group" aria-label="Document type">
            {modes.map((mode) => (
              <button key={mode.id} type="button" className="ba-chip" aria-pressed={draft.mode === mode.id} onClick={() => patch({ mode: mode.id, supply: mode.id === 'export' ? 'export' : draft.supply === 'export' ? 'domestic' : draft.supply, prefix: draft.prefix === SERIES_PREFIX[draft.mode] ? SERIES_PREFIX[mode.id] : draft.prefix, due: addIsoDays(draft.date || todayIso(), mode.id === 'quote' ? 15 : 15) })}>{mode.label}</button>
            ))}
          </div>

          <section className="ba-card">
            <h2>Your business</h2>
            {firms.length > 1 && (
              <label>Saved firm
                <select value={firm.id} onChange={(event) => { const next = firms.find((item) => item.id === event.target.value); if (next) setFirm(next); }}>
                  {firms.map((item) => <option key={item.id} value={item.id}>{item.legalName || 'Untitled firm'}</option>)}
                </select>
              </label>
            )}
            <div className="ba-grid cols-2">
              <label>Legal name<input value={firm.legalName} onChange={(event) => setFirm({ ...firm, legalName: event.target.value })} /></label>
              <label>Trade name<input value={firm.tradeName} onChange={(event) => setFirm({ ...firm, tradeName: event.target.value })} /></label>
              <label className="grow">Address<textarea value={firm.address} onChange={(event) => setFirm({ ...firm, address: event.target.value })} /></label>
              <label>State
                <select value={firm.state} onChange={(event) => setFirm({ ...firm, state: event.target.value })}>
                  {STATES.map(([code, name]) => <option key={code} value={code}>{code} · {name}</option>)}
                </select>
              </label>
              <label>GSTIN
                <input className="uppercase" maxLength={15} value={firm.gstin} onChange={(event) => {
                  const gstin = event.target.value.toUpperCase().replace(/\s/g, '');
                  const code = gstin.slice(0, 2);
                  const known = STATES.some(([state]) => state === code);
                  setFirm({ ...firm, gstin, state: known ? code : firm.state });
                }} />
              </label>
            </div>
            {sellerGst && <p className={sellerGst.ok ? 'ba-hint' : 'ba-error'}>{sellerGst.ok ? `Format OK · ${sellerGst.state} · PAN ${sellerGst.pan}. This does not mean the GSTIN is active.` : sellerGst.problems[0]}</p>}
            <div className="ba-grid cols-2">
              <label>Phone<input value={firm.phone} onChange={(event) => setFirm({ ...firm, phone: event.target.value })} /></label>
              <label>Email<input value={firm.email} onChange={(event) => setFirm({ ...firm, email: event.target.value })} /></label>
              <label>UPI ID<input value={firm.upi} placeholder="name@bank" onChange={(event) => setFirm({ ...firm, upi: event.target.value })} /></label>
              <label>Turnover band
                <select value={firm.turnover} onChange={(event) => setFirm({ ...firm, turnover: event.target.value as Firm['turnover'] })}>
                  <option value="upto5">Up to ₹5 crore (4-digit HSN)</option>
                  <option value="above5">Above ₹5 crore (6-digit HSN)</option>
                </select>
              </label>
              <label>Bank<input value={firm.bankName} onChange={(event) => setFirm({ ...firm, bankName: event.target.value })} /></label>
              <label>Account name<input value={firm.accountName} onChange={(event) => setFirm({ ...firm, accountName: event.target.value })} /></label>
              <label>Account number<input value={firm.accountNumber} onChange={(event) => setFirm({ ...firm, accountNumber: event.target.value })} /></label>
              <label>IFSC<input value={firm.ifsc} onChange={(event) => setFirm({ ...firm, ifsc: event.target.value.toUpperCase() })} /></label>
              <label>Branch<input value={firm.branch} onChange={(event) => setFirm({ ...firm, branch: event.target.value })} /></label>
              <label>Signatory<input value={firm.signatoryName} onChange={(event) => setFirm({ ...firm, signatoryName: event.target.value })} /></label>
              <label>Designation<input value={firm.signatoryTitle} onChange={(event) => setFirm({ ...firm, signatoryTitle: event.target.value })} /></label>
            </div>
            <div className="ba-grid cols-2">
              <ImageField label="Logo (PNG, JPG or SVG)" value={firm.logo} onPick={async (file) => setFirm({ ...firm, logo: await readImage(file) })} onClear={() => setFirm({ ...firm, logo: '' })} />
              <ImageField label="Signature or stamp" value={firm.signature || firm.seal} onPick={async (file) => setFirm({ ...firm, signature: await readImage(file) })} onClear={() => setFirm({ ...firm, signature: '', seal: '' })} />
            </div>
            <p className="ba-hint">A typed name is used when you do not upload a signature. Files stay on this device.</p>
            <label className="ba-check"><input type="checkbox" checked={firm.footerBrand} onChange={(event) => setFirm({ ...firm, footerBrand: event.target.checked })} />Add “Made with Bizgenix AI” footer</label>
            <div className="ba-actions"><button type="button" className="ba-ghost" onClick={saveFirm}>Save this firm</button><button type="button" className="ba-ghost" onClick={() => { const fresh = { ...blankFirm(), id: newId() }; setFirms([...firms, firm.id ? firm : fresh]); setFirm(fresh); }}>New firm</button></div>
          </section>

          <section className="ba-card">
            <h2>Customer</h2>
            {clients.length > 0 && (
              <label>Saved customers
                <select value="" onChange={(event) => {
                  const client = clients.find((item) => item.id === event.target.value);
                  if (!client) return;
                  patch({ buyerName: client.name, buyerGstin: client.gstin, buyerAddress: client.address, buyerState: client.state, placeOfSupply: client.state || draft.placeOfSupply, buyerEmail: client.email, buyerPhone: client.phone });
                }}>
                  <option value="">Choose a customer</option>
                  {clients.map((client) => <option key={client.id} value={client.id}>{client.name}</option>)}
                </select>
              </label>
            )}
            <div className="ba-grid cols-2">
              <label>Name<input value={draft.buyerName} onChange={(event) => patch({ buyerName: event.target.value })} /></label>
              <label>GSTIN, or leave blank if unregistered
                <input className="uppercase" maxLength={15} value={draft.buyerGstin} onChange={(event) => {
                  const gstin = event.target.value.toUpperCase().replace(/\s/g, '');
                  const code = gstin.slice(0, 2);
                  const known = STATES.some(([state]) => state === code);
                  patch({ buyerGstin: gstin, buyerState: known ? code : draft.buyerState, placeOfSupply: known ? code : draft.placeOfSupply });
                }} />
              </label>
              <label>Billing address<textarea value={draft.buyerAddress} onChange={(event) => patch({ buyerAddress: event.target.value })} /></label>
              <label>Shipping address, if different<textarea value={draft.shipAddress} onChange={(event) => patch({ shipAddress: event.target.value })} /></label>
              <label>State
                <select value={draft.buyerState} onChange={(event) => patch({ buyerState: event.target.value, placeOfSupply: draft.supply === 'domestic' ? event.target.value : draft.placeOfSupply })}>
                  <option value="">Select</option>
                  {STATES.map(([code, name]) => <option key={code} value={code}>{code} · {name}</option>)}
                </select>
              </label>
              <label>Phone / email<input value={draft.buyerPhone} onChange={(event) => patch({ buyerPhone: event.target.value })} /></label>
            </div>
            {buyerGst && !buyerGst.ok && <p className="ba-error">{buyerGst.problems[0]}</p>}
            {buyerGst?.ok && <p className="ba-hint">Format OK · {buyerGst.state} · PAN {buyerGst.pan}.</p>}
            <button type="button" className="ba-ghost" onClick={saveClient}>Save this customer</button>
          </section>

          <section className="ba-card">
            <h2>Document</h2>
            <div className="ba-grid cols-2">
              <label>Number
                <input value={draft.number} onChange={(event) => patch({ number: event.target.value.toUpperCase() })} />
              </label>
              <label>Series prefix<input value={draft.prefix} onChange={(event) => patch({ prefix: event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) })} /></label>
              <label>Date<input type="date" value={draft.date} onChange={(event) => patch({ date: event.target.value })} /></label>
              <label>{draft.mode === 'quote' ? 'Valid until' : 'Due date'}<input type="date" value={draft.due} onChange={(event) => patch({ due: event.target.value })} /></label>
              <label>Place of supply
                <select value={draft.placeOfSupply} onChange={(event) => patch({ placeOfSupply: event.target.value })}>
                  <option value="">Select</option>
                  {STATES.map(([code, name]) => <option key={code} value={code}>{code} · {name}</option>)}
                  <option value="XX">Outside India</option>
                </select>
              </label>
              <label>Supply
                <select value={draft.supply} onChange={(event) => patch({ supply: event.target.value as Draft['supply'] })}>
                  <option value="domestic">Domestic</option>
                  <option value="export">Export</option>
                  <option value="sez">SEZ</option>
                </select>
              </label>
            </div>
            <p className="ba-hint">{draft.number.length}/16 characters. Letters, numbers, hyphen and slash only. Year {draft.date ? draft.date.slice(0, 4) : ''}.</p>
            {!numberCheck.ok && draft.number && <p className="ba-error">{numberCheck.problems[0]}</p>}
            <div className="ba-actions">
              <button type="button" className="ba-ghost" onClick={() => patch({ number: suggestFor(draft, docs.filter((doc) => doc.mode === draft.mode).map((doc) => doc.number)) })}>Use next number</button>
            </div>
            {(draft.supply === 'export' || draft.supply === 'sez') && (
              <div className="ba-grid cols-2">
                <label>Tax on export
                  <select value={draft.exportPay} onChange={(event) => patch({ exportPay: event.target.value as Draft['exportPay'] })}>
                    <option value="lut">Without IGST, under LUT</option>
                    <option value="with-tax">With IGST</option>
                  </select>
                </label>
                <label>Currency
                  <select value={draft.currency} onChange={(event) => patch({ currency: event.target.value as Draft['currency'] })}>
                    <option value="INR">INR</option><option value="USD">USD</option><option value="EUR">EUR</option><option value="GBP">GBP</option><option value="AED">AED</option>
                  </select>
                </label>
                <label>Destination country<input value={draft.country} onChange={(event) => patch({ country: event.target.value })} /></label>
              </div>
            )}
            {(draft.mode === 'credit' || draft.mode === 'debit') && (
              <div className="ba-grid cols-2">
                <label>Original invoice number<input value={draft.originalNumber} onChange={(event) => patch({ originalNumber: event.target.value, reference: event.target.value ? `Ref: ${event.target.value}` : draft.reference })} /></label>
                <label>Original date<input type="date" value={draft.originalDate} onChange={(event) => patch({ originalDate: event.target.value })} /></label>
              </div>
            )}
            <label className="ba-check"><input type="checkbox" checked={draft.services} onChange={(event) => patch({ services: event.target.checked, copy: 'ORIGINAL FOR RECIPIENT' })} />This document is for services</label>
            <label>Copy
              <select value={draft.copy} onChange={(event) => patch({ copy: event.target.value })}>
                {copies.map((copy) => <option key={copy}>{copy}</option>)}
              </select>
            </label>
            <p className="ba-kicker">Template</p>
            <div className="chip-row">
              {(['classic', 'modern', 'minimal', 'compact'] as const).map((id) => (
                <button key={id} type="button" className="ba-chip" aria-pressed={draft.template === id} onClick={() => patch({ template: id, paper: id === 'compact' ? 'a5' : 'a4' })}>{id[0].toUpperCase() + id.slice(1)}</button>
              ))}
            </div>
            <div className="chip-row" role="group" aria-label="Document colour">
              {ACCENTS.map((swatch) => (
                <button key={swatch.id} type="button" className="swatch" style={{ background: swatch.hex }} aria-pressed={draft.accent === swatch.hex} aria-label={swatch.label} onClick={() => patch({ accent: swatch.hex })} />
              ))}
            </div>
            <label className="ba-check"><input type="checkbox" checked={draft.logoAlign === 'center'} onChange={(event) => patch({ logoAlign: event.target.checked ? 'center' : 'left' })} />Centre the logo</label>
          </section>

          <section className="ba-card">
            <h2>Items</h2>
            <div className="chip-row">
              <button type="button" className="ba-chip" aria-pressed={draft.priceMode === 'exclusive'} onClick={() => patch({ priceMode: 'exclusive' })}>Prices exclude GST</button>
              <button type="button" className="ba-chip" aria-pressed={draft.priceMode === 'inclusive'} onClick={() => patch({ priceMode: 'inclusive' })}>Prices include GST</button>
            </div>
            {draft.items.map((item, index) => (
              <div className="item-card" key={item.id}>
                <label className="grow">Description
                  <input list="product-list" value={item.description} onChange={(event) => {
                    const product = SAMPLE_PRODUCTS.find((row) => row.description === event.target.value) || null;
                    patchItem(item.id, product ? { description: product.description, hsn: product.hsn, unit: product.unit, rate: String(product.rate), gst: product.gst } : { description: event.target.value });
                  }} />
                </label>
                <label>HSN/SAC<input value={item.hsn} onChange={(event) => patchItem(item.id, { hsn: event.target.value })} /></label>
                <label>Qty<input inputMode="decimal" value={item.qty} onChange={(event) => patchItem(item.id, { qty: event.target.value })} /></label>
                <label>Unit
                  <select value={item.unit} onChange={(event) => patchItem(item.id, { unit: event.target.value })}>
                    {['Nos', 'Pcs', 'Set', 'Mtr', 'Kgs', 'Box', 'Hour', 'Job'].map((unit) => <option key={unit}>{unit}</option>)}
                  </select>
                </label>
                <label>Rate<input inputMode="decimal" value={item.rate} onChange={(event) => patchItem(item.id, { rate: event.target.value })} /></label>
                <label>Discount %<input inputMode="decimal" value={item.discount} onChange={(event) => patchItem(item.id, { discount: event.target.value })} /></label>
                <label>GST
                  <select value={item.gst} onChange={(event) => patchItem(item.id, { gst: event.target.value })}>
                    {GST_RATE_CHOICES.map((choice) => <option key={choice.value} value={choice.value}>{choice.label}</option>)}
                  </select>
                </label>
                <div className="ba-actions">
                  <button type="button" className="ba-ghost" aria-label={`Move item ${index + 1} up`} onClick={() => { if (index === 0) return; const items = [...draft.items]; const [row] = items.splice(index, 1); items.splice(index - 1, 0, row); patch({ items }); }}>Up</button>
                  <button type="button" className="ba-ghost" aria-label={`Remove item ${index + 1}`} onClick={() => patch({ items: draft.items.filter((row) => row.id !== item.id) })}>Remove</button>
                </div>
              </div>
            ))}
            <datalist id="product-list">{SAMPLE_PRODUCTS.map((product) => <option key={product.description} value={product.description} />)}</datalist>
            <button type="button" className="ba-ghost" onClick={() => patch({ items: [...draft.items, blankItem()] })}>Add item</button>
            <p className="ba-hint">{RATE_NOTE}</p>
            <div className="ba-grid cols-2">
              <label>Document discount (₹, before tax)<input inputMode="decimal" value={draft.docDiscount} onChange={(event) => patch({ docDiscount: event.target.value })} /></label>
              <label>TCS % (optional)<input inputMode="decimal" value={draft.tcs} onChange={(event) => patch({ tcs: event.target.value })} /></label>
            </div>
            <label className="ba-check"><input type="checkbox" checked={draft.roundOff} onChange={(event) => patch({ roundOff: event.target.checked })} />Round the total to the nearest rupee</label>
            <label className="ba-check"><input type="checkbox" checked={draft.reverseCharge} onChange={(event) => patch({ reverseCharge: event.target.checked })} />Tax is payable on reverse charge</label>
            <label className="ba-check"><input type="checkbox" checked={draft.showQr} onChange={(event) => patch({ showQr: event.target.checked })} />Show a UPI QR on the PDF</label>
            <label>Terms<textarea value={draft.terms} onChange={(event) => patch({ terms: event.target.value })} /></label>
            <label>Notes<textarea value={draft.notes} onChange={(event) => patch({ notes: event.target.value })} /></label>
          </section>
        </div>

        <div className="doc-stage" id="doc-preview">
          <p className="ba-kicker">Live preview</p>
          <DocSheet draft={draft} firm={firm} totals={totals} />
          <p className="ba-hint">This is a helper, not legal or tax advice. {stateName(firm.state) ? `Seller state ${stateName(firm.state)}.` : ''} {draft.supply === 'domestic' && firm.state && draft.placeOfSupply && firm.state !== draft.placeOfSupply ? 'Inter-state, so the tax is IGST.' : draft.supply === 'domestic' ? 'Same state, so the tax is split into CGST and SGST (UTGST in Chandigarh, Ladakh, Lakshadweep, Andaman & Nicobar and Dadra & Nagar Haveli and Daman & Diu).' : ''}</p>
        </div>
      </div>

      <section className="ba-card no-print">
        <h2>Before you send</h2>
        {findings.length === 0 ? <p className="ok-line">Nothing obvious is missing on this device. You still confirm the rate and the GSTIN on the portal.</p> : (
          <ul className="find-list">{findings.map((finding) => <li key={finding.message} className={finding.level}>{finding.message}</li>)}</ul>
        )}
        <p className="ba-hint">Downloads are not blocked by this list.</p>
        <div className="ba-actions">
          <button type="button" className="ba-btn" onClick={downloadPdf} disabled={busy === 'pdf'}>{busy === 'pdf' ? 'Making the PDF…' : 'Download PDF'}</button>
          <button type="button" className="ba-ghost" onClick={downloadExcel}>Download Excel</button>
          <button type="button" className="ba-ghost" onClick={() => downloadText(`${fileBase(draft.number, draft.buyerName)}.csv`, linesCsv(totals), 'text/csv')}>Download CSV</button>
          <button type="button" className="ba-ghost" onClick={printSheet}>Print</button>
          {page === 'quote' && <button type="button" className="ba-ghost" onClick={convert}>Turn into a tax invoice</button>}
        </div>
        <p className="ba-hint">If a name uses Gujarati or Hindi letters, use Print. The PDF file uses a Latin font.</p>
      </section>

      <section className="ba-card no-print">
        <h2>Register on this device</h2>
        <label>Search<input value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        <div className="ba-scroll">
          <table>
            <thead><tr><th>Number</th><th>Date</th><th>Customer</th><th className="num">Total</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {visibleDocs.length === 0 && <tr><td colSpan={6}>Saved documents will be listed here.</td></tr>}
              {visibleDocs.map((doc) => (
                <tr key={doc.id}>
                  <td>{doc.number}</td><td>{doc.date}</td><td>{doc.client}</td>
                  <td className="num">{formatMoney(doc.total, 'INR')}</td>
                  <td>{doc.status}</td>
                  <td>
                    <button type="button" className="ba-ghost" onClick={() => setDraft(doc.draft)}>Open</button>
                    <button type="button" className="ba-ghost" onClick={async () => { const next = docs.map((row) => row.id === doc.id ? { ...row, status: 'Paid' as const } : row); setDocs(next); await persistBucket({ docs: next }); }}>Paid</button>
                    <button type="button" className="ba-ghost" onClick={async () => { const next = docs.filter((row) => row.id !== doc.id); setDocs(next); await persistBucket({ docs: next }); }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button type="button" className="ba-ghost" onClick={() => downloadBytes('invoice-register.xlsx', registerXlsx(docs), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')}>Export register</button>
      </section>

      <div className="no-print">
        <PromptPack prompts={prompts} names={names} />
        <ResultEnquiry
          line={page === 'quote' ? 'Want quotes, follow-ups and orders in one place?' : 'Raising invoices every week? We can send them on WhatsApp from Tally and chase payments for you.'}
          button={page === 'quote' ? 'Tell us how you quote today' : 'Tell us how you bill today'}
          prefill={page === 'quote'
            ? 'I used the GST quotation maker. I want help with: '
            : 'I used the GST invoice generator. I bill about __ invoices a month and want help with: '}
        />
        <RulesChecked checked={INVOICE_CHECKED} sources={INVOICE_SOURCES} />
      </div>

      <div className="doc-sticky no-print">
        <span className="sticky-total">{formatMoney(totals.payable, draft.currency)}</span>
        <a className="ba-ghost" href="#doc-preview">Preview</a>
        <button type="button" className="ba-btn" onClick={downloadPdf}>Download</button>
      </div>
    </div>
  );
}

function ImageField({ label, value, onPick, onClear }: { label: string; value: string; onPick: (file: File) => Promise<void>; onClear: () => void }) {
  const [local, setLocal] = useState('');
  return (
    <div>
      <label>{label}
        <input type="file" accept="image/png,image/jpeg,image/svg+xml,.png,.jpg,.jpeg,.svg" onChange={async (event) => {
          const file = event.target.files?.[0];
          event.target.value = '';
          if (!file) return;
          try { await onPick(file); setLocal(''); }
          catch (error) { setLocal((error as Error).message); }
        }} />
      </label>
      {value && <button type="button" className="ba-ghost" onClick={onClear}>Remove image</button>}
      {local && <p className="ba-error">{local}</p>}
    </div>
  );
}
