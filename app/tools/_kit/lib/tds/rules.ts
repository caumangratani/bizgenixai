// TDS rates for FY 2026-27. Section 393(1) of the Income-tax Act 2025, with the 1961 section in brackets.
// Rates and thresholds are unchanged from the 1961 Act (department). Serials and challan codes are V2: confirm against the Act before you treat a code as final.
import { CHECKED } from '../calendar/types';

export type NatureKey =
  | 'contractor' | 'prof' | 'tech' | 'director'
  | 'rent_bld' | 'rent_pm' | 'rent_ind'
  | 'commission'
  | 'interest_bank_sr' | 'interest_bank' | 'interest_other'
  | 'goods' | 'ind_contract';

export type ThresholdKind = 'single_or_year' | 'year' | 'month' | 'none' | 'goods_excess';

export type TdsRule = {
  key: NatureKey;
  label: string;
  search: string;
  oldSection: string;
  newSerial: string;
  /** Challan code for an individual or HUF payee, where the code splits. */
  codeIndividual: string;
  codeOther: string;
  rateIndividual: number;
  rateOther: number;
  threshold: number;
  yearLimit?: number;
  thresholdKind: ThresholdKind;
  noPanFloor: number;
  challanCumStatement: boolean;
  needsSpecifiedPerson: boolean;
  needsBuyerTurnover: boolean;
  onlyIfNotSpecified: boolean;
  checked: typeof CHECKED;
  sourceUrl: string;
  status: 'V' | 'V2' | 'U';
  notes: string;
};

const CHART = 'https://taxguru.in/income-tax/tds-rates-thresholds-fy-2026-27-effective-01-04-2026-income-tax-act-2025.html';

export const TDS_RULES: TdsRule[] = [
  {
    key: 'contractor', label: 'Contractor / labour / job work',
    search: '194C contract labour job work',
    oldSection: '194C', newSerial: '393(1) Sl. 6(i)',
    codeIndividual: '1023', codeOther: '1024',
    rateIndividual: 0.01, rateOther: 0.02,
    threshold: 30_000, yearLimit: 100_000, thresholdKind: 'single_or_year',
    noPanFloor: 0.2, challanCumStatement: false, needsSpecifiedPerson: true, needsBuyerTurnover: false, onlyIfNotSpecified: false,
    checked: CHECKED, sourceUrl: CHART, status: 'V2',
    notes: 'Once the yearly limit is crossed, TDS is on the whole year, including earlier bills that were under the single-payment limit.',
  },
  {
    key: 'prof', label: 'Professional fees (CA, lawyer, doctor, architect)',
    search: '194J professional fees royalty',
    oldSection: '194J', newSerial: '393(1) Sl. 6(iii)',
    codeIndividual: '1027', codeOther: '1027',
    rateIndividual: 0.1, rateOther: 0.1,
    threshold: 50_000, thresholdKind: 'year',
    noPanFloor: 0.2, challanCumStatement: false, needsSpecifiedPerson: true, needsBuyerTurnover: false, onlyIfNotSpecified: false,
    checked: CHECKED, sourceUrl: CHART, status: 'V2',
    notes: 'Professional services and royalty other than professional royalty that is taxed at 2%.',
  },
  {
    key: 'tech', label: 'Technical services / call centre / film royalty',
    search: '194J technical call centre',
    oldSection: '194J', newSerial: '393(1) Sl. 6(iii)',
    codeIndividual: '1026', codeOther: '1026',
    rateIndividual: 0.02, rateOther: 0.02,
    threshold: 50_000, thresholdKind: 'year',
    noPanFloor: 0.2, challanCumStatement: false, needsSpecifiedPerson: true, needsBuyerTurnover: false, onlyIfNotSpecified: false,
    checked: CHECKED, sourceUrl: CHART, status: 'V2',
    notes: 'Technical services, call centre and royalty for a cinematographic film.',
  },
  {
    key: 'director', label: "Director's fees (not salary)",
    search: '194J director fees',
    oldSection: '194J', newSerial: '393(1) Sl. 6(iii)',
    codeIndividual: '1028', codeOther: '1028',
    rateIndividual: 0.1, rateOther: 0.1,
    threshold: 0, thresholdKind: 'none',
    noPanFloor: 0.2, challanCumStatement: false, needsSpecifiedPerson: false, needsBuyerTurnover: false, onlyIfNotSpecified: false,
    checked: CHECKED, sourceUrl: CHART, status: 'V2',
    notes: 'No threshold. Salary paid to a director is not this row.',
  },
  {
    key: 'rent_bld', label: 'Rent of building, land or furniture',
    search: '194I rent building land furniture',
    oldSection: '194I', newSerial: '393(1) Sl. 2(ii)',
    codeIndividual: '1009', codeOther: '1009',
    rateIndividual: 0.1, rateOther: 0.1,
    threshold: 50_000, thresholdKind: 'month',
    noPanFloor: 0.2, challanCumStatement: false, needsSpecifiedPerson: true, needsBuyerTurnover: false, onlyIfNotSpecified: false,
    checked: CHECKED, sourceUrl: 'https://www.tipa.in/wp-content/themes/tipa-clone/assets/downloads/tds-rate-chart-fy-2026-27.pdf', status: 'V2',
    notes: 'Test is ₹50,000 for a month or part of a month. The payer is a specified person.',
  },
  {
    key: 'rent_pm', label: 'Rent of plant or machinery',
    search: '194I rent plant machinery equipment',
    oldSection: '194I', newSerial: '393(1) Sl. 2(ii)',
    codeIndividual: '1008', codeOther: '1008',
    rateIndividual: 0.02, rateOther: 0.02,
    threshold: 50_000, thresholdKind: 'month',
    noPanFloor: 0.2, challanCumStatement: false, needsSpecifiedPerson: true, needsBuyerTurnover: false, onlyIfNotSpecified: false,
    checked: CHECKED, sourceUrl: 'https://www.tipa.in/wp-content/themes/tipa-clone/assets/downloads/tds-rate-chart-fy-2026-27.pdf', status: 'V2',
    notes: 'Plant, machinery or equipment. ₹50,000 for a month or part of a month.',
  },
  {
    key: 'rent_ind', label: 'Rent paid by an individual or HUF not in business',
    search: '194IB rent individual',
    oldSection: '194IB', newSerial: '393(1) Sl. 2(i)',
    codeIndividual: 'verify', codeOther: 'verify',
    rateIndividual: 0.02, rateOther: 0.02,
    threshold: 50_000, thresholdKind: 'month',
    noPanFloor: 0.2, challanCumStatement: true, needsSpecifiedPerson: false, needsBuyerTurnover: false, onlyIfNotSpecified: true,
    checked: CHECKED, sourceUrl: 'https://www.tipa.in/wp-content/themes/tipa-clone/assets/downloads/tds-rate-chart-fy-2026-27.pdf', status: 'V2',
    notes: 'Deduct once, in the last month of the year or the tenancy. Challan-cum-statement, 30 days from the month end. Payment code: please verify.',
  },
  {
    key: 'commission', label: 'Commission or brokerage',
    search: '194H commission brokerage',
    oldSection: '194H', newSerial: '393(1) Sl. 1(ii)',
    codeIndividual: '1006', codeOther: '1006',
    rateIndividual: 0.02, rateOther: 0.02,
    threshold: 20_000, thresholdKind: 'year',
    noPanFloor: 0.2, challanCumStatement: false, needsSpecifiedPerson: true, needsBuyerTurnover: false, onlyIfNotSpecified: false,
    checked: CHECKED, sourceUrl: CHART, status: 'V2',
    notes: '₹20,000 in the year. The bill that crosses the limit catches up earlier bills.',
  },
  {
    key: 'interest_bank_sr', label: 'Interest from a bank, co-op or post office to a senior citizen',
    search: '194A interest senior citizen bank',
    oldSection: '194A', newSerial: '393(1) Sl. 5(ii)',
    codeIndividual: '1020', codeOther: '1020',
    rateIndividual: 0.1, rateOther: 0.1,
    threshold: 100_000, thresholdKind: 'year',
    noPanFloor: 0.2, challanCumStatement: false, needsSpecifiedPerson: false, needsBuyerTurnover: false, onlyIfNotSpecified: false,
    checked: CHECKED, sourceUrl: CHART, status: 'V2',
    notes: 'Interest other than interest on securities. Senior citizen threshold ₹1,00,000.',
  },
  {
    key: 'interest_bank', label: 'Interest from a bank, co-op or post office (other individuals)',
    search: '194A interest bank',
    oldSection: '194A', newSerial: '393(1) Sl. 5(ii)',
    codeIndividual: '1021', codeOther: '1021',
    rateIndividual: 0.1, rateOther: 0.1,
    threshold: 50_000, thresholdKind: 'year',
    noPanFloor: 0.2, challanCumStatement: false, needsSpecifiedPerson: false, needsBuyerTurnover: false, onlyIfNotSpecified: false,
    checked: CHECKED, sourceUrl: CHART, status: 'V2',
    notes: 'Other than senior citizens. Threshold ₹50,000.',
  },
  {
    key: 'interest_other', label: 'Other interest (not on securities)',
    search: '194A interest other loan',
    oldSection: '194A', newSerial: '393(1) Sl. 5(iii)',
    codeIndividual: '1022', codeOther: '1022',
    rateIndividual: 0.1, rateOther: 0.1,
    threshold: 10_000, thresholdKind: 'year',
    noPanFloor: 0.2, challanCumStatement: false, needsSpecifiedPerson: false, needsBuyerTurnover: false, onlyIfNotSpecified: false,
    checked: CHECKED, sourceUrl: CHART, status: 'V2',
    notes: 'For example interest on a loan from someone other than a bank. Threshold ₹10,000.',
  },
  {
    key: 'goods', label: 'Purchase of goods (buyer turnover above ₹10 crore)',
    search: '194Q purchase of goods',
    oldSection: '194Q', newSerial: '393(1) Sl. 8(ii)',
    codeIndividual: '1031', codeOther: '1031',
    rateIndividual: 0.001, rateOther: 0.001,
    threshold: 5_000_000, thresholdKind: 'goods_excess',
    noPanFloor: 0.05, challanCumStatement: false, needsSpecifiedPerson: false, needsBuyerTurnover: true, onlyIfNotSpecified: false,
    checked: CHECKED, sourceUrl: CHART, status: 'V2',
    notes: 'TDS only on the amount above ₹50 lakh from one seller in the year. No-PAN rate is 5%, not 20%.',
  },
  {
    key: 'ind_contract', label: 'Contract, professional fees or commission by an individual or HUF',
    search: '194M individual HUF contract professional commission',
    oldSection: '194M', newSerial: '393(1) Sl. 6(ii)',
    codeIndividual: 'verify', codeOther: 'verify',
    rateIndividual: 0.02, rateOther: 0.02,
    threshold: 5_000_000, thresholdKind: 'year',
    noPanFloor: 0.2, challanCumStatement: true, needsSpecifiedPerson: false, needsBuyerTurnover: false, onlyIfNotSpecified: true,
    checked: CHECKED, sourceUrl: CHART, status: 'V2',
    notes: 'Only when the payer is an individual or HUF who is not already covered above. ₹50 lakh. Payment code: please verify.',
  },
];

export const tdsRule = (key: NatureKey) => TDS_RULES.find((rule) => rule.key === key)!;

export const SPECIFIED_PERSON_NOTE = 'A specified person is anyone other than an individual or HUF, plus an individual or HUF whose turnover last year was above ₹1 crore (business) or ₹50 lakh (profession).';
