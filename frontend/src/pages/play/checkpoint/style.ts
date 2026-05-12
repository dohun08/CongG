import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { mq } from "@/styles/media";

const panelReveal = keyframes`
  from {
    clip-path: inset(0 50% 0 50% round 20px);
    opacity: 0;
  }
  to {
    clip-path: inset(0 0% 0 0% round 20px);
    opacity: 1;
  }
`;

export const Wrap = styled.section<{ $backgroundSrc: string }>`
  min-height: 100vh;
  height: 100dvh;
  width: 100%;
  background-image: url(${(props) => props.$backgroundSrc});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 40px 32px 48px;
  position: relative;
  overflow: hidden;

  ${mq.mobile} {
    padding: 24px 16px 48px;
  }
`;

export const ScaleStage = styled.div<{ $scale: number }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  width: 100%;
  transform: scale(${(props) => props.$scale});
  transform-origin: top center;
  will-change: transform;
`;

export const Content = styled.div`
  width: 1506px;
  display: flex;
  flex-direction: column;
  gap: 40px;
  position: relative;
  z-index: 1;
`;

export const Panel = styled.div<{ $delay?: number }>`
  position: relative;
  background: rgba(255, 255, 255, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.45);
  backdrop-filter: blur(14px);
  border-radius: 20px;
  padding: 20px;
  overflow: hidden;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
  opacity: 0;
  animation: ${panelReveal} 1100ms cubic-bezier(0.22, 0.7, 0.2, 1)
    ${(props) => props.$delay ?? 0}ms forwards;
`;

export const LabelChip = styled.div<{ $variant: "player" | "rival" }>`
  position: absolute;
  top: 18px;
  left: 18px;
  padding: 10px 20px;
  border-radius: 8px;
  background: ${(props) =>
    props.$variant === "player" ? "rgba(244, 248, 255, 0.7)" : "rgba(255, 255, 255, 0.7)"};
  border: 1px solid rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(10px);
  color: ${(props) => (props.$variant === "player" ? "#1e3a5f" : "#111")};
  font-family: "AtoZFont", sans-serif;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.2;
  z-index: 2;
`;

export const PanelRow = styled.div`
  display: flex;
  gap: 34px;
  align-items: center;

  ${mq.mobile} {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const CharacterImage = styled.img`
  width: 220px;
  height: auto;
  object-fit: contain;
  flex-shrink: 0;
  margin-top: 8px;

  ${mq.mobile} {
    width: 160px;
  }
`;

export const PanelBody = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;

  ${mq.mobile} {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  border-radius: 8px;
  padding: 25px 40px;
  display: flex;
  align-items: center;
  gap: 15px;
  min-height: 72px;
`;

export const IconBadge = styled.div`
  background: rgba(219, 234, 255, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(6px);
  border-radius: 6px;
  padding: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const IconImage = styled.img`
  width: 34px;
  height: 34px;
  object-fit: contain;
`;

export const StatText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const StatLabel = styled.p`
  margin: 0;
  color: #b9c2cd;
  font-family: "AtoZFont", sans-serif;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.2;
`;

export const StatValue = styled.p`
  margin: 0;
  color: #000;
  font-family: "AtoZFont", sans-serif;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.2;
`;

export const RatioRow = styled.div`
  display: flex;
  align-items: center;
  padding: 14px 20px;
`;

export const RatioBadge = styled.div`
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.22);
  display: grid;
  place-items: center;
  flex-shrink: 0;
  position: relative;
  z-index: 2;
  margin-right: -52px;

  &::before {
    content: '';
    position: absolute;
    inset: 9px;
    border-radius: 50%;
    background: #1e3a5f;
    pointer-events: none;
  }

  img {
    width: 44px;
    height: 44px;
    position: relative;
    z-index: 1;
  }
`;

export const RatioBody = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const RatioHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-left: 60px;
`;

export const RatioTrack = styled.div`
  position: relative;
  height: 44px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.65);
  backdrop-filter: blur(10px);
  overflow: hidden;
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.1);
`;

export const RatioUnfilled = styled.div`
  position: absolute;
  inset: 9px;
  border-radius: 999px;
  background: rgba(190, 205, 220, 0.55);
`;

export const RatioFill = styled.div<{ $fill: number; $tone: "warm" | "cool" }>`
  position: absolute;
  inset: 9px;
  width: calc(${(props) => props.$fill} * (100% - 18px));
  border-radius: 999px;
  background: ${(props) =>
    props.$tone === "warm"
      ? "linear-gradient(90deg, #d27373 0%, #ff7272 85%)"
      : "linear-gradient(90deg, #73add2 0%, #72afff 85%)"};
`;

export const DeltaBadge = styled.span<{ $good: boolean }>`
  font-family: "AtoZFont", sans-serif;
  font-size: 15px;
  font-weight: 600;
  line-height: 1;
  margin-top: 3px;
  color: ${(props) => (props.$good ? "#22a87a" : "#d94f4f")};
`;

export const RatioDelta = styled.span<{ $good: boolean }>`
  font-family: "AtoZFont", sans-serif;
  font-size: 20px;
  font-weight: 600;
  line-height: 1;
  color: ${(props) => (props.$good ? "#22a87a" : "#d94f4f")};
`;

export const RatioLabel = styled.p`
  margin: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  color: #fff;
  font-family: "AtoZFont", sans-serif;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
`;

export const RatioValue = styled.p`
  margin: 0;
  flex-shrink: 0;
  color: #fff;
  font-family: "AtoZFont", sans-serif;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.2;
  display: flex;
  align-items: center;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
`;

export const NextAction = styled.div`
  margin-top: 24px;
  display: flex;
  justify-content: center;
  width: 100%;
  z-index: 1;
`;
