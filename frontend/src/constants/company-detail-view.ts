import type {
  CompanyDetailFinanceMetric,
  CompanyDetailTone,
} from "@/types/company-detail";

const NORMAL_MAX_GAUGE = 34;
const WARNING_MAX_GAUGE = 67;

export const COMPANY_DETAIL_FINANCE_METRICS: CompanyDetailFinanceMetric[] = [
  { name: "매출", field: "revenue", color: "#5b6fe6" },
  { name: "영업이익", field: "operatingIncome", color: "#2f855a" },
  { name: "현재자산", field: "currentAssets", color: "#38b2ac" },
  { name: "총부채", field: "debt", color: "#c53030" },
  { name: "현재부채", field: "currentDebt", color: "#b7791f" },
  { name: "이자비용", field: "interestExpense", color: "#7c3aed" },
];

export function getCompanyDetailTone(gauge: number): CompanyDetailTone {
  if (gauge < NORMAL_MAX_GAUGE) {
    return "success";
  }

  if (gauge < WARNING_MAX_GAUGE) {
    return "warning";
  }

  return "danger";
}

export function getCompanyDetailToneLabel(gauge: number) {
  if (gauge < NORMAL_MAX_GAUGE) {
    return "정상";
  }

  if (gauge < WARNING_MAX_GAUGE) {
    return "주의";
  }

  return "위험";
}