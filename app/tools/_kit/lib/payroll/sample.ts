// Made-up staff for the sample button. Not a real payroll.
import type { Gender, PfMode } from './calc';
import type { PtState } from './rules';

export type SampleEmployee = {
  id: string;
  name: string;
  state: PtState;
  gender: Gender;
  basic: number;
  hra: number;
  special: number;
  conveyance: number;
  days: number;
  paid: number;
  eps: boolean;
  esic: boolean;
  pfMode: PfMode;
};

export const SAMPLE_TEAM: SampleEmployee[] = [
  { id: 'E01', name: 'Asha Patel', state: 'GJ', gender: 'woman', basic: 20000, hra: 8000, special: 7000, conveyance: 0, days: 30, paid: 30, eps: true, esic: false, pfMode: 'ceiling' },
  { id: 'E02', name: 'Ravi Shah', state: 'GJ', gender: 'man', basic: 18000, hra: 7200, special: 4000, conveyance: 0, days: 30, paid: 30, eps: true, esic: false, pfMode: 'ceiling' },
  { id: 'E03', name: 'Mehul Desai', state: 'GJ', gender: 'man', basic: 9000, hra: 4500, special: 2900, conveyance: 1600, days: 30, paid: 30, eps: true, esic: true, pfMode: 'ceiling' },
  { id: 'E04', name: 'Kiran Joshi', state: 'MH', gender: 'man', basic: 12000, hra: 4000, special: 2000, conveyance: 0, days: 30, paid: 30, eps: true, esic: true, pfMode: 'ceiling' },
  { id: 'E05', name: 'Nitin Rao', state: 'MH', gender: 'man', basic: 40000, hra: 16000, special: 0, conveyance: 0, days: 30, paid: 30, eps: false, esic: false, pfMode: 'actual' },
  { id: 'E06', name: 'Pooja Mehta', state: 'GJ', gender: 'woman', basic: 15000, hra: 6000, special: 3000, conveyance: 0, days: 30, paid: 26, eps: true, esic: false, pfMode: 'ceiling' },
  { id: 'E07', name: 'Sneha Kulkarni', state: 'MH', gender: 'woman', basic: 20000, hra: 0, special: 0, conveyance: 0, days: 30, paid: 30, eps: true, esic: false, pfMode: 'ceiling' },
  { id: 'E08', name: 'Amit Trivedi', state: 'MH', gender: 'man', basic: 9000, hra: 0, special: 0, conveyance: 0, days: 30, paid: 30, eps: true, esic: true, pfMode: 'ceiling' },
  { id: 'E09', name: 'Farhan Qureshi', state: 'GJ', gender: 'man', basic: 25000, hra: 10000, special: 5000, conveyance: 0, days: 30, paid: 30, eps: true, esic: false, pfMode: 'ceiling' },
  { id: 'E10', name: 'Leela Nair', state: 'KA', gender: 'woman', basic: 22000, hra: 8000, special: 0, conveyance: 0, days: 30, paid: 30, eps: true, esic: false, pfMode: 'ceiling' },
  { id: 'E11', name: 'Harsh Pandya', state: 'GJ', gender: 'man', basic: 10000, hra: 15000, special: 15000, conveyance: 0, days: 30, paid: 30, eps: true, esic: false, pfMode: 'ceiling' },
  { id: 'E12', name: 'Diya Banerjee', state: 'WB', gender: 'woman', basic: 16000, hra: 5000, special: 0, conveyance: 0, days: 30, paid: 28, eps: true, esic: true, pfMode: 'ceiling' },
];
