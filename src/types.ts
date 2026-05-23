export enum EnvelopeCategory {
  FIRSTFRUITS = "Firstfruits (Tithe & Sowing Offerings)",
  ANT_RESERVE = "The Ant Reserve (Savings/Emergency Fund)",
  SOWING_MULTIPLIED = "Sowing Multiplied Portions (Investments)",
  FAMILY_PROVISION = "Prudent Family Provision (Shelter & Essentials)",
  LIFESTYLE_RECREATION = "Lifestyle & Recreation (Simple Enjoyments)"
}

export interface LedgerEntry {
  id: string;
  name: string;
  category: EnvelopeCategory;
  amount: number;
  date: string;
}

export interface DebtEntry {
  id: string;
  name: string;
  balance: number;
  interest: number;
  minPayment: number;
}

export interface ScorecardAnswer {
  id: string;
  question: string;
  scripture: string;
  answer: boolean;
}

export interface AppState {
  income: number;
  ledger: LedgerEntry[];
  debts: DebtEntry[];
  extraDebtSowing: number;
  activeTab: string;
}
