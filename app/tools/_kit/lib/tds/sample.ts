import type { BulkRow } from './bulk';

/** 25 rows, 8 parties. Two PANs missing. One contractor crosses ₹1,00,000. One seller crosses ₹50 lakh. */
export function sampleBulkRows(): BulkRow[] {
  const row = (n: number, date: string, party: string, pan: string, nature: BulkRow['nature'], amount: number, payee: BulkRow['payee'], gst = 0): BulkRow =>
    ({ row: n, date, party, pan, nature, amount, gst, payee });
  return [
    row(1, '2026-04-10', 'Apex Contracts', 'AAACC1234C', 'contractor', 40_000, 'other'),
    row(2, '2026-05-10', 'Apex Contracts', 'AAACC1234C', 'contractor', 40_000, 'other'),
    row(3, '2026-06-10', 'Apex Contracts', 'AAACC1234C', 'contractor', 40_000, 'other'),
    row(4, '2026-07-10', 'Apex Contracts', 'AAACC1234C', 'contractor', 20_000, 'other'),
    row(5, '2026-05-04', 'Bright Advisors', 'AAAPA2222A', 'prof', 30_000, 'individual_huf'),
    row(6, '2026-06-04', 'Bright Advisors', 'AAAPA2222A', 'prof', 30_000, 'individual_huf'),
    row(7, '2026-08-04', 'Bright Advisors', 'AAAPA2222A', 'prof', 10_000, 'individual_huf'),
    row(8, '2026-05-18', 'Kiran Joshi', '', 'prof', 25_000, 'individual_huf'),
    row(9, '2026-06-18', 'Kiran Joshi', '', 'prof', 25_000, 'individual_huf'),
    row(10, '2026-04-22', 'Om Traders', '', 'contractor', 40_000, 'other'),
    row(11, '2026-04-01', 'Lakeview Properties', 'AAACC3333C', 'rent_bld', 60_000, 'other'),
    row(12, '2026-05-01', 'Lakeview Properties', 'AAACC3333C', 'rent_bld', 60_000, 'other'),
    row(13, '2026-06-01', 'Lakeview Properties', 'AAACC3333C', 'rent_bld', 45_000, 'other'),
    row(14, '2026-04-15', 'North Machines', 'AAACM4444C', 'rent_pm', 60_000, 'other'),
    row(15, '2026-05-15', 'North Machines', 'AAACM4444C', 'rent_pm', 60_000, 'other'),
    row(16, '2026-04-08', 'Commission Hub', 'AAACH5555C', 'commission', 8_000, 'other'),
    row(17, '2026-07-08', 'Commission Hub', 'AAACH5555C', 'commission', 7_000, 'other'),
    row(18, '2026-09-08', 'Commission Hub', 'AAACH5555C', 'commission', 8_000, 'other'),
    row(19, '2026-04-30', 'Commission Hub', 'AAACH5555C', 'director', 50_000, 'individual_huf'),
    row(20, '2026-09-30', 'Commission Hub', 'AAACH5555C', 'director', 25_000, 'individual_huf'),
    row(21, '2026-04-12', 'Star Goods', 'AAACG7777C', 'goods', 2_000_000, 'other'),
    row(22, '2026-07-12', 'Star Goods', 'AAACG7777C', 'goods', 2_000_000, 'other'),
    row(23, '2026-10-12', 'Star Goods', 'AAACG7777C', 'goods', 1_500_000, 'other'),
    row(24, '2026-11-02', 'Apex Contracts', 'AAACC1234C', 'contractor', 15_000, 'other'),
    row(25, '2026-12-02', 'Bright Advisors', 'AAAPA2222A', 'prof', 12_000, 'individual_huf', 2_160),
  ];
}
