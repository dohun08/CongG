export type CompanyDetailTone = "success" | "warning" | "danger";

export interface CompanyDetailTrendPoint {
  month: string;
  risk: number;
}

export interface CompanyDetailFinancePoint {
  name: string;
  value: number;
  color: string;
}

export type CompanyDetailFinanceField =
  | "revenue"
  | "operatingIncome"
  | "currentAssets"
  | "debt"
  | "currentDebt"
  | "interestExpense";

export interface CompanyDetailFinanceMetric {
  name: string;
  field: CompanyDetailFinanceField;
  color: string;
}