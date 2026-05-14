import styled from "@emotion/styled";
import { mq } from "@/styles/media";

type GaugeTone = "success" | "warning" | "danger";

export const CardGrid = styled.div`
  width: 100%;
  margin-top: 14px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;

  ${mq.desktop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${mq.mobile} {
    grid-template-columns: 1fr;
  }
`;

export const SectionBlock = styled.section`
  width: 100%;
  margin-top: 56px;

  ${mq.mobile} {
    margin-top: 32px;
  }
`;

export const SectionTitle = styled.h2`
  margin: 0;
  color: var(--color-text);
  font-family: "AtoZFont", sans-serif;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: 0;
`;

export const LoadingWrap = styled.div`
  width: 100%;
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 0;
`;

export const LottieBox = styled.div`
  width: 160px;
  height: 160px;
`;

export const LoadingLabel = styled.p`
  margin: 16px 0 0;
  color: var(--color-text-muted);
  font-family: "AtoZFont", sans-serif;
  font-size: 16px;
  font-weight: 500;
`;

export const Card = styled.article`
  min-height: 160px;
  border-radius: 2px;
  background: var(--color-surface);
  box-shadow: 0 4px 16px 0 rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transform: translateY(0);
  transition: transform 180ms ease, box-shadow 180ms ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.1);
  }
`;

export const ThumbnailWrap = styled.div`
  position: relative;
  width: 100%;
  height: 184px;
  overflow: hidden;
`;

export const Thumbnail = styled.img`
  width: 100%;
  height: 184px;
  object-fit: cover;
`;

export const CardContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px 37px 20px;
`;

export const GaugeRow = styled.div`
  width: 179px;
  height: 47px;
  position: absolute;
  left: 28px;
top: 28px;
  z-index: 2;
`;

export const GaugeTrack = styled.div`
  position: absolute;
  left: 24px;
  top: 12px;
  width: 155px;
  height: 23px;
  border-radius: 46px;
  background: var(--blue-light);
  overflow: hidden;
`;

export const GaugeFill = styled.div<{ $tone: GaugeTone }>`
  height: 14px;
  margin-top: 5px;
  border-radius: 99px;
  background: ${(props) => {
    switch (props.$tone) {
      case "success":
        return "linear-gradient(90deg, #2f855a 0%, #68d391 100%)";
      case "warning":
        return "linear-gradient(90deg, #b7791f 0%, #f6c177 100%)";
      case "danger":
      default:
        return "linear-gradient(90deg, #c53030 0%, #f56565 100%)";
    }
  }};
`;

export const GaugeIconShell = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  width: 47px;
  height: 47px;
  border-radius: 50%;
  background: var(--color-surface);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 18px rgba(11, 20, 33, 0.12);
`;

export const GaugeIconInner = styled.div<{ $tone: GaugeTone }>`
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const GaugeIcon = styled.img`
  width: 29px;
  height: 29px;
  object-fit: contain;
`;

export const CompanyTitle = styled.h3`
  margin: 0;
  color: var(--color-text);
  font-family: "AtoZFont", sans-serif;
  font-size: 28px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.03em;
`;

export const CompanySubTitle = styled.p`
  margin: 0;
  color: var(--color-text);
  font-family: "AtoZFont", sans-serif;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.4;
`;

export const DetailButton = styled.button`
  width: 100%;
  height: 39px;
  margin-top: auto;
  border: 0;
  border-radius: 6px;
  background: var(--color-primary);
  color: var(--color-primary-contrast);
  font-family: "AtoZFont", sans-serif;
  font-size: 18px;
  font-weight: 600;
  line-height: 1;

  &:hover {
    background: var(--color-primary-hover);
  }

  &:active {
    background: var(--color-primary-active);
  }
`;

export const UnlistedBadge = styled.div`
  width: 100%;
  height: 39px;
  margin-top: auto;
  border-radius: 6px;
  background: var(--color-surface-soft, #f5f5f5);
  border: 1px solid var(--color-border-soft, #e0e0e0);
  color: var(--color-text-muted, #888);
  font-family: "AtoZFont", sans-serif;
  font-size: 15px;
  font-weight: 500;
  line-height: 39px;
  text-align: center;
`;

export const EmptyWrap = styled.div`
  width: 100%;
  margin-top: 20px;
  border: 1px solid var(--color-border-soft);
  border-radius: 8px;
  background: var(--color-surface-soft);
  padding: 28px 24px;
`;

export const EmptyTitle = styled.h3`
  margin: 0;
  color: var(--color-primary);
  font-family: "AtoZFont", sans-serif;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.1;
`;

export const EmptyDescription = styled.p`
  margin: 10px 0 0;
  color: var(--color-text-muted);
  font-family: "AtoZFont", sans-serif;
  font-size: 18px;
  font-weight: 400;
  line-height: 1.3;
`;

export const EmptyAction = styled.div`
  margin-top: 20px;
  font-family: "AtoZFont", sans-serif;
`;
