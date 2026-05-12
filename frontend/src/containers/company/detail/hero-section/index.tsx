import { useEffect, useState } from "react";
import * as S from "./style.ts";
import type { CompanyDetailTone } from "@/types/company-detail";

interface CompanyDetailHeroSectionProps {
  companyName: string;
  description: string;
  gauge: number;
  tone: CompanyDetailTone;
  toneLabel: string;
  currentPointLabel: string;
  summaryNote: string;
  onBack: () => void;
}

export default function CompanyDetailHeroSection({
  companyName,
  description,
  gauge,
  tone,
  toneLabel,
  currentPointLabel,
  summaryNote,
  onBack,
}: CompanyDetailHeroSectionProps) {
  const [animatedGauge, setAnimatedGauge] = useState(0);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setAnimatedGauge(gauge);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [gauge]);

  return (
    <>
      <S.TopRow>
        <S.BackButton type="button" onClick={onBack}>
          ← 뒤로가기
        </S.BackButton>
      </S.TopRow>

      <S.HeroCard>
        <S.HeroCopy>
          <S.SectionLabel>기업 개요</S.SectionLabel>
          <S.CompanyNameRow>
            <S.BannerTitle>{companyName}</S.BannerTitle>
            <S.StatusChip $tone={tone}>{toneLabel}</S.StatusChip>
          </S.CompanyNameRow>
          <S.BannerText>{description}</S.BannerText>
          <S.MetaRow>
            <S.MetaItem>
              <span>리스크 점수</span>
              <strong>{gauge}</strong>
            </S.MetaItem>
            <S.MetaItem>
              <span>최근 상태</span>
              <strong>{currentPointLabel}</strong>
            </S.MetaItem>
          </S.MetaRow>
        </S.HeroCopy>

        <S.HeroGauge>
          <S.GaugeWrap>
            <S.GaugeSvg viewBox="0 0 220 220" aria-hidden="true">
              <circle cx="110" cy="110" r="82" pathLength="100" className="track" />
              <circle
                cx="110"
                cy="110"
                r="82"
                pathLength="100"
                className={`fill ${tone}`}
                style={{
                  strokeDashoffset: `${100 - animatedGauge}`,
                  transition: "stroke-dashoffset 700ms ease-out, stroke var(--transition-normal)",
                }}
              />
            </S.GaugeSvg>
            <S.GaugeCenter>
              <S.GaugePercent>{gauge}%</S.GaugePercent>
              <S.GaugeLabel>{toneLabel}</S.GaugeLabel>
            </S.GaugeCenter>
          </S.GaugeWrap>
          <S.GaugeDescription>{summaryNote}</S.GaugeDescription>
        </S.HeroGauge>
      </S.HeroCard>
    </>
  );
}