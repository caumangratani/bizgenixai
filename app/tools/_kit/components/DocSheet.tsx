/* Logos and signatures are data URLs saved on the device, so next/image cannot optimize them. */
/* eslint-disable @next/next/no-img-element */
import { stateName } from '../lib/gst';
import { amountInWords } from '../lib/format';
import type { Firm } from '../lib/company';
import { formatMoney, type Draft } from '../lib/invoice/draft';
import type { DocTotals } from '../lib/invoice/types';

function pretty(iso: string): string {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function DocSheet({ draft, firm, totals }: { draft: Draft; firm: Firm; totals: DocTotals }) {
  const place = draft.supply === 'domestic'
    ? (stateName(draft.placeOfSupply) ? `${stateName(draft.placeOfSupply)} (${draft.placeOfSupply})` : 'Add the place of supply')
    : (draft.country || 'Outside India');
  const rows = totals.lines.filter((line) => line.description || line.taxable || line.rate);
  return (
    <article className={`doc-sheet tpl-${draft.template} ${draft.paper === 'a5' ? 'is-a5' : ''}`} style={{ ['--accent' as string]: draft.accent }} aria-label="Document preview">
      <div className={`doc-top ${draft.logoAlign === 'center' ? 'is-center' : ''}`}>
        {firm.logo ? <img src={firm.logo} alt="" /> : <span className="doc-mark" aria-hidden="true">{(firm.tradeName || firm.legalName || 'Your firm').slice(0, 1)}</span>}
        <div>
          <p className="doc-kicker">{draft.copy}</p>
          <h3>{totals.title}</h3>
          <p className="doc-no">{draft.number || 'Number not set'}</p>
        </div>
      </div>
      <div className="doc-parties">
        <div>
          <p className="doc-kicker">From</p>
          <p className="doc-name">{firm.legalName || 'Your business name'}</p>
          {firm.address && <p>{firm.address}</p>}
          <p>{[firm.gstin && `GSTIN ${firm.gstin}`, stateName(firm.state)].filter(Boolean).join(' · ')}</p>
          <p>{[firm.phone, firm.email].filter(Boolean).join(' · ')}</p>
        </div>
        <div>
          <p className="doc-kicker">{draft.mode === 'quote' ? 'Prepared for' : 'Bill to'}</p>
          <p className="doc-name">{draft.buyerName || 'Customer name'}</p>
          {draft.buyerAddress && <p>{draft.buyerAddress}</p>}
          <p>{[draft.buyerGstin && `GSTIN ${draft.buyerGstin}`, `Place of supply: ${place}`].filter(Boolean).join(' · ')}</p>
          <p className="doc-meta-line">{draft.mode === 'quote' ? 'Valid until' : 'Due'} {pretty(draft.due)}</p>
          <p className="doc-meta-line">Date {pretty(draft.date)}</p>
          {draft.reference && <p className="doc-meta-line">{draft.reference}</p>}
        </div>
      </div>
      <div className="ba-scroll">
        <table className="doc-lines">
          <thead>
            <tr>
              <th>#</th>
              <th>Description</th>
              <th>HSN/SAC</th>
              <th className="num">Qty</th>
              <th className="num">Rate</th>
              {totals.showTax && <th className="num">GST</th>}
              <th className="num">Amount</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={totals.showTax ? 7 : 6}>Add an item to see it here.</td></tr>}
            {rows.map((line, index) => (
              <tr key={`${line.description}-${index}`}>
                <td>{index + 1}</td>
                <td>{line.description || '—'}</td>
                <td>{line.hsn}</td>
                <td className="num">{line.qty} {line.unit}</td>
                <td className="num">{formatMoney(line.rate, totals.currency)}</td>
                {totals.showTax && <td className="num">{line.rateLabel}</td>}
                <td className="num">{formatMoney(line.taxable, totals.currency)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="doc-totals">
        <p><span>Taxable value</span><span>{formatMoney(totals.taxable, totals.currency)}</span></p>
        {totals.showTax && totals.intra && totals.cgst !== 0 && <p><span>CGST</span><span>{formatMoney(totals.cgst, totals.currency)}</span></p>}
        {totals.showTax && totals.intra && totals.sgst !== 0 && <p><span>SGST</span><span>{formatMoney(totals.sgst, totals.currency)}</span></p>}
        {totals.showTax && totals.intra && totals.utgst !== 0 && <p><span>UTGST</span><span>{formatMoney(totals.utgst, totals.currency)}</span></p>}
        {totals.showTax && !totals.intra && <p><span>IGST</span><span>{formatMoney(totals.igst, totals.currency)}</span></p>}
        {totals.cess !== 0 && <p><span>Cess</span><span>{formatMoney(totals.cess, totals.currency)}</span></p>}
        {totals.tcs !== 0 && <p><span>TCS</span><span>{formatMoney(totals.tcs, totals.currency)}</span></p>}
        {draft.roundOff && Math.abs(totals.roundOff) >= 0.005 && <p><span>Round off</span><span>{formatMoney(totals.roundOff, totals.currency)}</span></p>}
        <p className="doc-pay"><span>Total</span><span className="doc-total">{formatMoney(totals.payable, totals.currency)}</span></p>
      </div>
      <p className="doc-words">{amountInWords(totals.payable, totals.currency)}</p>
      {totals.endorsement && <p className="doc-endorse">{totals.endorsement}</p>}
      {totals.reverseCharge && <p className="doc-endorse">Tax payable on reverse charge: Yes</p>}
      {totals.showTax && totals.hsn.length > 0 && (
        <div className="ba-scroll">
          <table className="doc-hsn">
            <thead><tr><th>HSN/SAC</th><th>Rate</th><th className="num">Taxable</th><th className="num">CGST</th><th className="num">SGST</th><th className="num">IGST</th></tr></thead>
            <tbody>
              {totals.hsn.map((row) => (
                <tr key={`${row.hsn}-${row.rateLabel}`}>
                  <td>{row.hsn}</td><td>{row.rateLabel}</td>
                  <td className="num">{formatMoney(row.taxable, totals.currency)}</td>
                  <td className="num">{formatMoney(row.cgst, totals.currency)}</td>
                  <td className="num">{formatMoney(row.sgst + row.utgst, totals.currency)}</td>
                  <td className="num">{formatMoney(row.igst, totals.currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="doc-foot">
        <div>
          <p className="doc-kicker">Payment</p>
          {firm.bankName && <p>{firm.bankName}{firm.branch ? `, ${firm.branch}` : ''}</p>}
          {firm.accountName && <p>{firm.accountName}</p>}
          {firm.accountNumber && <p>A/c {firm.accountNumber}{firm.ifsc ? ` · IFSC ${firm.ifsc}` : ''}</p>}
          {firm.upi && <p>UPI {firm.upi}</p>}
          {draft.showQr && firm.upi && totals.currency === 'INR' && <p className="doc-qr">Scan to pay · the UPI QR is placed on the PDF</p>}
          {(draft.terms || draft.notes) && <p className="doc-terms">{[draft.terms, draft.notes].filter(Boolean).join(' ')}</p>}
        </div>
        <div className="doc-sign">
          {firm.signature ? <img src={firm.signature} alt="" /> : firm.signatoryName ? <p className="doc-signed">{firm.signatoryName}</p> : <p className="doc-signed">Signatory</p>}
          {firm.seal && <img className="doc-seal" src={firm.seal} alt="" />}
          <p>For {firm.legalName || 'the business'}</p>
          <p>{firm.signatoryTitle || 'Authorised signatory'}</p>
        </div>
      </div>
      {firm.footerBrand && <p className="doc-brand">Made with Bizgenix AI</p>}
    </article>
  );
}
