import * as S from "./style.ts";
import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCompanyDetailById } from "@/constants/company-detail";
import {
  COMPANY_DETAIL_FINANCE_METRICS,
  getCompanyDetailTone,
  getCompanyDetailToneLabel,
} from "@/constants/company-detail-view";
import {
  CompanyDetailChartSectionContainer,
  CompanyDetailHeroSectionContainer,
  CompanyDetailJudgmentSectionContainer,
} from "@/containers/company";
import type { CompanyDetailFinancePoint, CompanyDetailTrendPoint } from "@/types/company-detail";

function toNumber(value: string) {
  return Number(value.replace(/[^0-9.-]/g, ""));
}

function toEok(value: string) {
  return Math.round((toNumber(value) / 100000000) * 10) / 10;
}

export default function CompanyDetailPage() {
  const navigate = useNavigate();
  const { companyId } = useParams();
  const company = useMemo(() => getCompanyDetailById(companyId), [companyId]);
  const tone = getCompanyDetailTone(company.gauge);
  const toneLabel = getCompanyDetailToneLabel(company.gauge);
  const currentPoint = company.trend[company.trend.length - 1];
  const currentValue = currentPoint?.value ?? 0;

  const trendData: CompanyDetailTrendPoint[] = company.trend.map((point) => ({
    month: point.label,
    risk: point.value,
  }));

  const financeData: CompanyDetailFinancePoint[] = COMPANY_DETAIL_FINANCE_METRICS.map((metric) => ({
    name: metric.name,
    value: toEok(company[metric.field]),
    color: metric.color,
  }));

  return (
    <S.Wrap>
      <S.PageSection>
        <CompanyDetailHeroSectionContainer
          companyName={company.displayName}
          description={company.description}
          gauge={company.gauge}
          tone={tone}
          toneLabel={toneLabel}
          currentPointLabel={currentPoint?.label ?? ""}
          summaryNote={company.summaryNote}
          onBack={() => navigate(-1)}
        />

        <CompanyDetailJudgmentSectionContainer
          operatingMargin={company.operatingMargin}
          currentAssets={company.currentAssets}
          currentDebt={company.currentDebt}
          gauge={company.gauge}
          toneLabel={toneLabel}
        />

        <CompanyDetailChartSectionContainer
          trendData={trendData}
          financeData={financeData}
          currentPointLabel={currentPoint?.label ?? ""}
          currentValue={currentValue}
        />
      </S.PageSection>
    </S.Wrap>
  );
}