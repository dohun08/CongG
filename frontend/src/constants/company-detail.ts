import type { CompanyCardItem } from "@/constants/company";

export interface CompanyTrendPoint {
  label: string;
  value: number;
}

export interface CompanyDetailItem extends CompanyCardItem {
  description: string;
  operatingIncome: string;
  interestExpense: string;
  revenue: string;
  debt: string;
  currentAssets: string;
  currentDebt: string;
  operatingMargin: string;
  trend: CompanyTrendPoint[];
  summaryNote: string;
}

export const COMPANY_DETAIL_DATA: CompanyDetailItem[] = [
  {
    id: 1,
    name: "새참상회",
    displayName: "새참상회",
    gauge: 92,
    imageUrl: "/assets/onboarding2.svg",
    description: "이자보상 능력이 낮아 재무위험이 높은 기업입니다.",
    operatingIncome: "112,400,000원",
    interestExpense: "67,200,000원",
    revenue: "3,343,428,900원",
    debt: "1,420,000,000원",
    currentAssets: "1,128,000,000원",
    currentDebt: "842,000,000원",
    operatingMargin: "3.4%",
    trend: [
      { label: "23.02", value: 3.1 },
      { label: "23.03", value: 2.9 },
      { label: "23.04", value: 3.5 },
      { label: "23.05", value: 3.4 },
      { label: "23.06", value: 4.0 },
      { label: "23.07", value: 4.3 },
    ],
    summaryNote: "영업이익은 유지되지만 이자 부담이 크고, 수익성 회복이 필요한 상태입니다.",
  },
  {
    id: 2,
    name: "해님금융",
    displayName: "해님금융",
    gauge: 88,
    imageUrl: "/assets/onboarding2.svg",
    description: "부채 비중이 높고 위험 점수가 상승한 기업입니다.",
    operatingIncome: "98,300,000원",
    interestExpense: "58,600,000원",
    revenue: "2,814,200,000원",
    debt: "1,620,000,000원",
    currentAssets: "1,020,000,000원",
    currentDebt: "910,000,000원",
    operatingMargin: "3.5%",
    trend: [
      { label: "23.02", value: 2.8 },
      { label: "23.03", value: 3.0 },
      { label: "23.04", value: 3.2 },
      { label: "23.05", value: 3.7 },
      { label: "23.06", value: 4.0 },
      { label: "23.07", value: 4.2 },
    ],
    summaryNote: "단기적으로는 안정적이지만, 차입 구조 개선이 필요합니다.",
  },
  {
    id: 3,
    name: "달님기업",
    displayName: "달님기업",
    gauge: 84,
    imageUrl: "/assets/onboarding2.svg",
    description: "수익성은 있으나 부채 부담이 꽤 높은 편입니다.",
    operatingIncome: "145,000,000원",
    interestExpense: "44,900,000원",
    revenue: "4,120,000,000원",
    debt: "1,110,000,000원",
    currentAssets: "1,430,000,000원",
    currentDebt: "720,000,000원",
    operatingMargin: "4.1%",
    trend: [
      { label: "23.02", value: 3.4 },
      { label: "23.03", value: 3.7 },
      { label: "23.04", value: 3.8 },
      { label: "23.05", value: 4.0 },
      { label: "23.06", value: 4.4 },
      { label: "23.07", value: 4.6 },
    ],
    summaryNote: "성장 가능성은 있지만 이자비용 관리가 관건입니다.",
  },
];

export function getCompanyDetailById(companyId: string | undefined) {
  const numericId = Number(companyId);
  return COMPANY_DETAIL_DATA.find((company) => company.id === numericId) ?? COMPANY_DETAIL_DATA[0];
}