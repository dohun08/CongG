import styled from "@emotion/styled";
import { mq } from "@/styles/media";

type Tone = "success" | "warning" | "danger";

const cardBase = `
  border-radius: 22px;
  border: 1px solid rgba(15, 23, 38, 0.08);
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 14px 36px rgba(11, 20, 33, 0.07);
  padding: 32px;
`;

export const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0;
  padding: 0 4px;

  ${mq.mobile} {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const BackButton = styled.button`
  border: 0;
  background: transparent;
  color: var(--color-text-muted);
  font-family: "AtoZFont", sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 1;
  padding: 0;
`;

export const SectionLabel = styled.span`
  color: var(--color-primary);
  font-family: "AtoZFont", sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

export const HeroCard = styled.div`
  width: 100%;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 28px;
  ${cardBase}

  ${mq.mobile} {
    flex-direction: column;
    gap: 20px;
  }
`;

export const HeroCopy = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 2px;
`;

export const BannerTitle = styled.h2`
  margin: 0;
  color: var(--color-text);
  font-family: "AtoZFont", sans-serif;
  font-size: 28px;
  font-weight: 600;
  line-height: 1;
`;

export const BannerText = styled.p`
  margin: 0;
  color: var(--color-text-muted);
  font-family: "AtoZFont", sans-serif;
  font-size: 17px;
  font-weight: 400;
  line-height: 1.6;
`;

export const CompanyNameRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
`;

export const StatusChip = styled.span<{ $tone: Tone }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  background: ${(props) => {
    switch (props.$tone) {
      case "success":
        return "rgba(47, 133, 90, 0.12)";
      case "warning":
        return "rgba(183, 121, 31, 0.12)";
      case "danger":
      default:
        return "rgba(197, 48, 48, 0.12)";
    }
  }};
  color: ${(props) => {
    switch (props.$tone) {
      case "success":
        return "#2f855a";
      case "warning":
        return "#b7791f";
      case "danger":
      default:
        return "#c53030";
    }
  }};
  font-family: "AtoZFont", sans-serif;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
`;

export const MetaRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  ${mq.mobile} {
    grid-template-columns: 1fr;
  }
`;

export const MetaItem = styled.div`
  border-radius: 16px;
  background: #f8fafc;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;

  span {
    color: var(--color-text-muted);
    font-family: "AtoZFont", sans-serif;
    font-size: 13px;
    font-weight: 500;
  }

  strong {
    color: var(--color-text);
    font-family: "AtoZFont", sans-serif;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.2;
  }
`;

export const HeroGauge = styled.div`
  width: min(100%, 320px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 16px;
  padding: 0;

  ${mq.mobile} {
    width: 100%;
  }
`;

export const GaugeWrap = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  max-width: 236px;
  margin: 0 auto;
`;

export const GaugeSvg = styled.svg`
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);

  .track {
    fill: none;
    stroke: #edf2f7;
    stroke-width: 18;
  }

  .fill {
    fill: none;
    stroke: #2f855a;
    stroke-width: 18;
    stroke-linecap: round;
    stroke-dasharray: 100;
    transition: stroke var(--transition-normal);
  }

  .fill.success {
    stroke: #2f855a;
  }

  .fill.warning {
    stroke: #b7791f;
  }

  .fill.danger {
    stroke: #c53030;
  }
`;

export const GaugeCenter = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transform: translateY(6px);
`;

export const GaugePercent = styled.strong`
  color: var(--color-text);
  font-family: "AtoZFont", sans-serif;
  font-size: 44px;
  font-weight: 600;
  line-height: 1;
`;

export const GaugeLabel = styled.span`
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(91, 111, 230, 0.1);
  color: var(--color-text-muted);
  font-family: "AtoZFont", sans-serif;
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
`;

export const GaugeDescription = styled.p`
  margin: 0;
  color: var(--color-text-muted);
  font-family: "AtoZFont", sans-serif;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.6;
  text-align: center;
`;