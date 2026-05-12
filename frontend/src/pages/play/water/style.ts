import styled from "@emotion/styled";
import { mq } from "@/styles/media";
import { PLAY_WATER_FILL_ANIMATION_MS } from "@/constants/play-water";

const WATER_SCROLL_WIDTH = 400;

export const Wrap = styled.section<{ $backgroundSrc: string }>`
  width: 100%;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background-image: url(${(props) => props.$backgroundSrc});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  padding: 36px 32px;
`;

export const TopStatusArea = styled.div`
  position: relative;
  z-index: 0;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 18px;

  ${mq.desktop} {
    gap: 14px;
  }

  ${mq.mobile} {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const StatusColumn = styled.div<{ $align?: "start" | "end" }>`
  display: flex;
  flex-direction: column;
  align-items: ${(props) => (props.$align === "end" ? "flex-end" : "flex-start")};
  gap: 8px;
  width: min(430px, 100%);

  ${mq.mobile} {
    width: 100%;
    align-items: flex-start;
  }
`;

export const LabelBadge = styled.div`
  padding: 10px 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.55);
  color: #111;
  font-family: "AtoZFont", sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
`;

export const StatusPanel = styled.div`
  width: 100%;
  padding: 14px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.55);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
`;

export const StatCard = styled.div`
  min-height: 62px;
  padding: 12px 14px;
  border-radius: 8px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

export const StatLabelArea = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const StatIcon = styled.img`
  width: 22px;
  height: 22px;
  object-fit: contain;
`;

export const StatLabel = styled.p`
  margin: 0;
  color: #111;
  font-family: "AtoZFont", sans-serif;
  font-size: 17px;
  font-weight: 600;
  line-height: 1;
`;

export const StatValue = styled.p`
  margin: 0;
  color: #111;
  font-family: "AtoZFont", sans-serif;
  font-size: 17px;
  font-weight: 600;
  line-height: 1;
`;

export const ModalLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 2;
  background: rgba(0, 0, 0, 0.5);
  display: grid;
  place-items: center;
  padding: 24px;
`;

export const GameStage = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
`;

export const PhysicsLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: auto;

  canvas {
    width: 100%;
    height: 100%;
    display: block;
  }
`;

export const TimeBadge = styled.div`
  position: absolute;
  left: 50%;
  top: 22px;
  transform: translateX(-50%);
  z-index: 5;
  min-width: 96px;
  height: 44px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.55);
  background: rgba(255, 255, 255, 0.28);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-family: "AtoZFont", sans-serif;
  font-size: 24px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.5px;
`;

export const MissionScroll = styled.div`
  position: absolute;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  width: ${WATER_SCROLL_WIDTH}px;
  z-index: 3;

  ${mq.mobile} {
    width: min(88vw, ${WATER_SCROLL_WIDTH}px);
  }
`;

export const ScrollImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
`;

export const ScrollContent = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 15px;
  padding: 82px 40px 76px;
  text-align: center;

  ${mq.mobile} {
    gap: 11px;
    padding: 68px 24px 60px;
  }
`;

export const ScrollTitle = styled.h1`
  margin: 0;
  color: #111;
  font-family: "SuseongHyejeong", serif;
  font-size: clamp(22px, 2.1vw, 34px);
  font-weight: 400;
  line-height: 1;
  letter-spacing: -1.5px;
`;

export const ScrollDescription = styled.p`
  margin: 0;
  color: #111;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(12px, 0.9vw, 18px);
  font-weight: 600;
  line-height: 1.55;
  letter-spacing: -1px;
`;

export const ScrollHint = styled.p`
  margin: 0;
  color: rgba(17, 17, 17, 0.85);
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(12px, 0.8vw, 15px);
  font-weight: 600;
  line-height: 1;
`;

export const JarWaterArea = styled.div`
  position: absolute;
  left: 50%;
  top: 60%;
  transform: translate(-50%, -50%);
  width: min(300px, 26vw);
  height: min(320px, 28vw);
  z-index: 2;
  pointer-events: none;
  overflow: visible;
`;

export const JarWaterLevel = styled.div<{ $fill: number }>`
  position: absolute;
  left: 50%;
  bottom: 0;
  transform: translateX(-50%);
  width: 74%;
  height: ${(props) => `${Math.max(0, Math.min(100, props.$fill))}%`};
  border-radius: 38% 38% 28% 28% / 16% 16% 44% 44%;
  background: linear-gradient(180deg, rgba(109, 209, 255, 0.55) 0%, rgba(24, 137, 216, 0.86) 100%);
  opacity: 0;
  transition: height ${PLAY_WATER_FILL_ANIMATION_MS}ms ease-out;
  filter: drop-shadow(0 0 10px rgba(80, 190, 255, 0.35));
`;

export const GaugeDock = styled.div`
  position: absolute;
  left: 50%;
  bottom: 18px;
  transform: translateX(-50%);
  width: min(660px, 72vw);
  padding: 10px 14px 12px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.42);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.55),
    0 10px 24px rgba(0, 0, 0, 0.16);
  backdrop-filter: blur(10px);
  z-index: 3;
`;

export const GaugeHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
`;

export const GaugeLabel = styled.p`
  margin: 0;
  color: #111;
  font-family: "AtoZFont", sans-serif;
  font-size: 16px;
  font-weight: 700;
  line-height: 1;
`;

export const GaugeValue = styled.p`
  margin: 0;
  color: #111;
  font-family: "AtoZFont", sans-serif;
  font-size: 16px;
  font-weight: 700;
  line-height: 1;
`;

export const GaugeTrack = styled.div`
  width: 100%;
  height: 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.5);
  overflow: hidden;
  box-shadow:
    inset 0 2px 6px rgba(0, 0, 0, 0.14),
    inset 0 -1px 0 rgba(255, 255, 255, 0.35);
`;

export const GaugeFill = styled.div<{ $fill: number }>`
  width: ${(props) => `${Math.max(0, Math.min(100, props.$fill))}%`};
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, rgba(109, 220, 255, 0.95) 0%, rgba(54, 162, 235, 0.98) 55%, rgba(22, 115, 200, 0.98) 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.5),
    0 0 18px rgba(78, 190, 255, 0.24);
  transition: width ${PLAY_WATER_FILL_ANIMATION_MS}ms ease-out;
`;

export const RainLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 4;
`;

export const WaterDrop = styled.img<{ $dragging: boolean }>`
  position: absolute;
  width: 54px;
  height: 54px;
  touch-action: none;
  user-select: none;
  cursor: ${(props) => (props.$dragging ? "grabbing" : "grab")};
  opacity: ${(props) => (props.$dragging ? 0.95 : 1)};
  filter: drop-shadow(0 8px 12px rgba(0, 0, 0, 0.18));
  transition: transform 120ms ease-out, opacity 120ms ease-out;
`;
