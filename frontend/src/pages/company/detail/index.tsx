import * as S from "./style.ts";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useCompanyDetailQuery } from "@/services/company";
import {
  getCompanyDetailTone,
  getCompanyDetailToneLabel,
} from "@/constants/company-detail-view";
import {
  CompanyDetailChartSectionContainer,
  CompanyDetailHeroSectionContainer,
  CompanyDetailJudgmentSectionContainer,
} from "@/containers/company";
import type { CompanyDetailFinancePoint, CompanyDetailTrendPoint } from "@/types/company-detail";

function toEok(value: number): number {
  return Math.round((value / 100_000_000) * 10) / 10;
}

function formatEok(value: number): string {
  return `${toEok(value).toLocaleString()}억원`;
}

function buildDescription(finalScore: number, currentIcr: number, consecutiveYearsUnder1: number): string {
  const icrStr = currentIcr === Number.MAX_VALUE ? "∞" : currentIcr.toFixed(2);
  if (finalScore >= 67) {
    return `이자보상배율 ${icrStr}로 ${consecutiveYearsUnder1}년 연속 좀비기업 상태가 지속되고 있습니다.`;
  }
  if (finalScore >= 34) {
    return `이자보상배율 ${icrStr}로 재무 구조 개선이 필요한 상태입니다.`;
  }
  return `이자보상배율 ${icrStr}로 영업이익으로 이자를 충분히 감당할 수 있는 안정적인 기업입니다.`;
}

export default function CompanyDetailPage() {
  const navigate = useNavigate();
  const { corpCode } = useParams<{ corpCode: string }>();
  const location = useLocation();
  const corpName = (location.state as { corpName?: string } | null)?.corpName ?? "";

  const { data, isLoading, isError } = useCompanyDetailQuery(corpCode ?? "", corpName);

  if (isLoading) {
    return (
      <S.Wrap>
        <S.PageSection>
          <p style={{ textAlign: "center", padding: "48px 0", color: "var(--color-text)" }}>
            재무 데이터를 불러오는 중입니다...
          </p>
        </S.PageSection>
      </S.Wrap>
    );
  }

  if (isError || !data) {
    return (
      <S.Wrap>
        <S.PageSection>
          <p style={{ textAlign: "center", padding: "48px 0", color: "var(--color-danger)" }}>
            재무 데이터를 불러올 수 없습니다. 잠시 후 다시 시도해 주세요.
          </p>
        </S.PageSection>
      </S.Wrap>
    );
  }

  const tone = getCompanyDetailTone(data.finalScore);
  const toneLabel = getCompanyDetailToneLabel(data.finalScore);
  const description = buildDescription(data.finalScore, data.currentIcr, data.consecutiveYearsUnder1);

  const sortedYears = [...data.yearlyData].sort((a, b) => a.year - b.year);
  const latestYear = sortedYears[sortedYears.length - 1];

  const trendData: CompanyDetailTrendPoint[] = sortedYears.map((y) => ({
    month: String(y.year),
    risk: y.icr === Number.MAX_VALUE ? 0 : parseFloat(y.icr.toFixed(2)),
  }));

  const financeData: CompanyDetailFinancePoint[] = [
    { name: "매출", value: toEok(latestYear.revenue), color: "#5b6fe6" },
    { name: "영업이익", value: toEok(latestYear.operatingIncome), color: "#2f855a" },
    { name: "유동자산", value: toEok(latestYear.currentAssets), color: "#38b2ac" },
    { name: "유동부채", value: toEok(latestYear.currentLiabilities), color: "#c53030" },
    { name: "이자비용", value: toEok(latestYear.interestExpense), color: "#7c3aed" },
  ];

  const currentIcrDisplay = data.currentIcr === Number.MAX_VALUE
    ? 0
    : parseFloat(data.currentIcr.toFixed(2));

  return (
    <S.Wrap>
      <S.PageSection>
        <CompanyDetailHeroSectionContainer
          companyName={data.corpName}
          description={description}
          gauge={data.finalScore}
          tone={tone}
          toneLabel={toneLabel}
          currentPointLabel={String(latestYear.year)}
          summaryNote={`이자보상배율 ${data.currentIcr === Number.MAX_VALUE ? "∞" : data.currentIcr.toFixed(2)} · 영업이익률 ${data.operatingMarginPct.toFixed(1)}%`}
          onBack={() => navigate(-1)}
        />

        <CompanyDetailJudgmentSectionContainer
          operatingMargin={`${data.operatingMarginPct.toFixed(1)}%`}
          currentAssets={formatEok(latestYear.currentAssets)}
          currentDebt={formatEok(latestYear.currentLiabilities)}
          gauge={data.finalScore}
          toneLabel={toneLabel}
        />

        <CompanyDetailChartSectionContainer
          trendData={trendData}
          financeData={financeData}
          currentPointLabel={String(latestYear.year)}
          currentValue={currentIcrDisplay}
        />
      </S.PageSection>
    </S.Wrap>
  );
}
