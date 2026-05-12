import * as S from "./style.ts";

interface CompanyDetailJudgmentSectionProps {
  operatingMargin: string;
  currentAssets: string;
  currentDebt: string;
  gauge: number;
  toneLabel: string;
}

export default function CompanyDetailJudgmentSection({
  operatingMargin,
  currentAssets,
  currentDebt,
  gauge,
  toneLabel,
}: CompanyDetailJudgmentSectionProps) {
  return (
    <S.InfoCard>
      <S.CardHeader>
        <div>
          <S.CardTitle>판단 기준</S.CardTitle>
          <S.CardSubTitle>현재 자산과 부채, 수익성 지표를 함께 확인합니다.</S.CardSubTitle>
        </div>
        <S.MarginBadge>이익률 {operatingMargin}</S.MarginBadge>
      </S.CardHeader>

      <S.InfoGrid>
        <div>
          <span>현재자산</span>
          <strong>{currentAssets}</strong>
        </div>
        <div>
          <span>현재부채</span>
          <strong>{currentDebt}</strong>
        </div>
        <div>
          <span>리스크 점수</span>
          <strong>{gauge}</strong>
        </div>
        <div>
          <span>상태</span>
          <strong>{toneLabel}</strong>
        </div>
      </S.InfoGrid>
    </S.InfoCard>
  );
}