// Made-up sample data for the "Load sample data" button. Names end in "(sample)"; GSTINs are invented but pass the
// check digit, so the GSTIN check is exercised too. The two files are built so that every result tab has a row.
// Return period: October 2026. Recipient: 24AAMCB0000A1ZR (sample).

const s = (ctin: string, trdnm: string, supprd: string, inv: Record<string, unknown>[]) => ({ ctin, trdnm, supprd, supfildt: '11-11-2026', inv });
const i = (inum: string, dt: string, txval: number, t: { igst?: number; cgst?: number; sgst?: number }, extra: Record<string, unknown> = {}) => ({
  inum, dt, val: Math.round((txval + (t.igst ?? 0) + (t.cgst ?? 0) + (t.sgst ?? 0)) * 100) / 100, pos: '24', rev: 'N', itcavl: 'Y', rsn: '', typ: 'R',
  txval, igst: t.igst ?? 0, cgst: t.cgst ?? 0, sgst: t.sgst ?? 0, cess: 0, ...extra,
});

/** A GSTR-2B JSON in the portal's shape (data.docdata.b2b / cdnr). */
export const SAMPLE_2B_JSON = {
  chksum: 'sample',
  data: {
    gstin: '24AAMCB0000A1ZR', rtnprd: '102026', version: '1.0', gendt: '14-11-2026',
    docdata: {
      b2b: [
        s('24AAACS1001K1ZY', 'Shree Packaging (sample)', '102026', [
          i('INV/26-27/0101', '03-10-2026', 40000, { cgst: 3600, sgst: 3600 }),
          i('INV/26-27/0102', '07-10-2026', 25000, { cgst: 2250, sgst: 2250 }),
        ]),
        s('27AAACR3003M1ZJ', 'Rao Steel Traders (sample)', '102026', [
          i('A-778', '09-10-2026', 45000, { igst: 8100 }),
          i('A-779', '12-10-2026', 12000.5, { igst: 2160.09 }),
        ]),
        s('29AAECP5005P1Z1', 'Prism Software (sample)', '102026', [i('SV/1209', '20-10-2026', 30000, { igst: 5400 })]),
        s('24AAGCT6006Q1Z0', 'Tulsi Transport (sample)', '102026', [i('GJ-55', '22-10-2026', 10000, { cgst: 900, sgst: 900 })]),
        s('24AAHFV7007R1ZM', 'Vardhman Fabrics (sample)', '102026', [i('K/4410', '28-09-2026', 32000, { cgst: 2880, sgst: 2880 })]),
        s('33AAJCD8008S1Z4', 'Deccan Chemicals (sample)', '102026', [i('DC/889', '05-10-2026', 20000, { igst: 3600 }, { itcavl: 'N', rsn: 'P' })]),
        s('24AALCE1010U1ZG', 'Eagle Security Services (sample)', '102026', [i('ES-301', '16-10-2026', 15000, { cgst: 1350, sgst: 1350 }, { rev: 'Y' })]),
        s('24AABCM2002L1ZY', 'Mahavir Hardware (sample)', '102026', [
          i('INV5512', '25-10-2026', 8400, { cgst: 756, sgst: 756 }),
          i('INV5513', '26-10-2026', 6000, { cgst: 540, sgst: 540 }),
        ]),
      ],
      cdnr: [
        { ctin: '24AAKCN9009T1ZN', trdnm: 'Navkar Office Supplies (sample)', supprd: '102026', supfildt: '11-11-2026',
          nt: [{ ntnum: 'CN-12', typ: 'C', dt: '18-10-2026', val: 5900, pos: '24', rev: 'N', itcavl: 'Y', rsn: '', txval: 5000, igst: 0, cgst: 450, sgst: 450, cess: 0 }] },
      ],
    },
  },
};

/** A TallyPrime-style purchase register export, with the company name and period above the header. */
export const SAMPLE_BOOKS_CSV = `Sample Buyer Pvt Ltd (sample)
Purchase Register
1-Oct-2026 to 31-Oct-2026
Date,Particulars,Voucher Type,Voucher No.,Supplier Invoice No.,Supplier Invoice Date,GSTIN/UIN,Purchase @ 18%,Purchase - IGST @ 18%,Input CGST 9%,Input SGST 9%,Input IGST 18%,Gross Total
3-Oct-2026,Shree Packaging (sample),Purchase,P-101,INV/26-27/0101,03-10-2026,24AAACS1001K1ZY,"40,000.00",,"3,600.00","3,600.00",,"47,200.00"
3-Oct-2026,Shree Packaging (sample),Purchase,P-115,INV/26-27/0101,03-10-2026,24AAACS1001K1ZY,"40,000.00",,"3,600.00","3,600.00",,"47,200.00"
7-Oct-2026,Shree Packaging (sample),Purchase,P-102,102,07-10-2026,24AAACS1001K1ZY,"25,000.00",,"2,250.00","2,250.00",,"29,500.00"
9-Oct-2026,Rao Steel Traders (sample),Purchase,P-103,A-778,09-10-2026,27AAACR3003M1ZJ,,"50,000.00",,,"9,000.00","59,000.00"
12-Oct-2026,Rao Steel Traders (sample),Purchase,P-104,A-779,12-10-2026,27AAACR3003M1ZJ,,"12,000.00",,,"2,160.00","14,160.00"
15-Oct-2026,Kiran Electricals (sample),Purchase,P-105,7781,15-10-2026,24AADFK4004N1ZI,"18,000.00",,"1,620.00","1,620.00",,"21,240.00"
22-Oct-2026,Tulsi Transport (sample),Purchase,P-106,GJ-55,22-10-2026,24AAGCT6006Q1Z9,"10,000.00",,900.00,900.00,,"11,800.00"
1-Oct-2026,Vardhman Fabrics (sample),Purchase,P-107,K/4410,28-09-2026,24AAHFV7007R1ZM,"32,000.00",,"2,880.00","2,880.00",,"37,760.00"
5-Oct-2026,Deccan Chemicals (sample),Purchase,P-108,DC/889,05-10-2026,33AAJCD8008S1Z4,,"20,000.00",,,"3,600.00","23,600.00"
16-Oct-2026,Eagle Security Services (sample),Purchase,P-109,ES-301,16-10-2026,24AALCE1010U1ZG,"15,000.00",,"1,350.00","1,350.00",,"17,700.00"
25-Oct-2026,Mahavir Hardware (sample),Purchase,P-110,BL-5521,25-10-2026,24AABCM2002L1ZY,"8,400.00",,756.00,756.00,,"9,912.00"
26-Oct-2026,Mahavir Hardware (sample),Purchase,P-111,INV5513,26-10-2026,24AABCM2002L1ZY,"6,000.00",,540.00,540.00,,"7,080.00"
,Grand Total,,,,,,"1,94,400.00","82,000.00","17,496.00","17,496.00","14,760.00","3,26,152.00"
`;
