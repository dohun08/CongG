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
  overflow: visible;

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
  overflow: visible;
`;

export const Content = styled.div`
  width: 1506px;
  display: flex;
  flex-direction: column;
  gap: 40px;
  position: relative;
  z-index: 1;
  overflow: visible;
`;

export const Panel = styled.div<{ $delay?: number }>`
  position: relative;
  background: rgba(255, 255, 255, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.45);
  backdrop-filter: blur(14px);
  border-radius: 20px;
  padding: 20px;
  overflow: visible;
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
  overflow: visible;
`;

export const PanelRow = styled.div`
  display: flex;
  gap: 34px;
  align-items: center;
  overflow: visible;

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
  overflow: visible;

  ${mq.mobile} {
    width: 160px;
  }
`;

export const PanelBody = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow: visible;
`;

export const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  overflow: visible;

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
  overflow: visible;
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
  overflow: visible;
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
  overflow: visible;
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

// 족자함 스타일 - Content 기준으로 위치
export const ScrollBoxContainer = styled.div`
  position: absolute;
  right: 20px;
  bottom: -80px;
  z-index: 200;
`;

export const ScrollBoxButton = styled.button<{ $isOpen: boolean }>`
  width: 140px;
  height: 140px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: transform var(--transition-fast);
  filter: drop-shadow(0 8px 20px rgba(0, 0, 0, 0.35));
  display: flex;
  align-items: center;
  justify-content: center;
  animation: scrollBoxAppear 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;

  @keyframes scrollBoxAppear {
    0% {
      opacity: 0;
      transform: scale(0) rotate(-180deg);
    }
    70% {
      opacity: 1;
      transform: scale(1.2) rotate(10deg);
    }
    85% {
      transform: scale(0.9) rotate(-5deg);
    }
    100% {
      opacity: 1;
      transform: scale(1) rotate(0deg);
    }
  }

  &:hover {
    transform: scale(1.1) ${(props) => (props.$isOpen ? "rotate(10deg)" : "rotate(-5deg)")};
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const ScrollBoxImage = styled.img`
  width: 300px;
  height: 300px;
  object-fit: contain;
`;

export const ScrollBoxModal = styled.div`
  position: fixed;
  inset: 0;
  width: 100%;
  min-height: 100vh;
  height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 18px;
  z-index: 1000;
  overflow: hidden;
  animation: fadeIn 300ms ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

export const ScrollModalBackdrop = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  pointer-events: none;
`;

export const ScrollModalContent = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(10px, 1.4vh, 24px);
`;

export const ScrollModalTitle = styled.h1`
  margin: 0;
  color: #fff;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(24px, 2.4vw, 42px);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -1.5px;
`;

export const ScrollCardRow = styled.div`
  width: min(100%, 1960px);
  padding: 0 24px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(12px, 1.4vw, 28px);
  align-items: start;
`;

export const ScrollCardColumn = styled.div<{ $hasPolicy: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 36px;
  opacity: ${props => props.$hasPolicy ? 1 : 0.3};
  transition: opacity 300ms ease;
  
  &:first-of-type,
  &:last-of-type {
    margin-top: 20px;
    z-index: 1;
  }

  &:nth-of-type(2) {
    margin-top: 40px;
    z-index: 2;
  }
`;

export const ScrollCardWrapper = styled.article`
  position: relative;
  width: clamp(360px, 30vw, 860px);
  max-width: none;
  border-radius: 24px;
  overflow: visible;
  display: flex;
  flex-direction: column;
`;

export const ScrollImage = styled.img`
  width: 100%;
  display: block;
  height: auto;
  position: relative;
  z-index: 1;
`;

export const ScrollContent = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 74%;
  max-height: 60%;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  pointer-events: none;
  overflow: hidden;
  padding: 0 10px;
`;

export const ScrollYear = styled.div`
  margin-bottom: 8px;
  color: #666;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(14px, 1.1vw, 18px);
  font-weight: 600;
  letter-spacing: -0.5px;
`;

export const ScrollTitle = styled.h2`
  margin: 10px 0 0;
  color: #111;
  font-family: "SuseongHyejeong", serif;
  font-size: clamp(24px, 2vw, 48px);
  font-weight: 400;
  line-height: 1.1;
  letter-spacing: -1.5px;
  word-break: keep-all;
  overflow-wrap: break-word;
`;

export const ScrollDescription = styled.div`
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 100%;

  p {
    margin: 0;
    color: #121212;
    font-family: "SuseongHyejeong", serif;
    font-size: clamp(12px, 1vw, 20px);
    font-weight: 400;
    line-height: 1.3;
    letter-spacing: -1px;
    word-break: keep-all;
    overflow-wrap: break-word;
  }
`;

export const ScrollBottomImage = styled.img`
  width: 100%;
  display: block;
  height: auto;
  position: relative;
  z-index: 2;
  margin-top: -2px;
`;

export const ScrollEffect = styled.div`
  width: min(100%, 360px);
  height: 44px;
  border-radius: 16px;
  background: rgba(234, 216, 177, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #111;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(16px, 1.2vw, 22px);
  font-weight: 400;
  line-height: 1;
  letter-spacing: -1.5px;
`;

export const EmptyScrollSlot = styled.div`
  width: clamp(360px, 30vw, 860px);
  height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px dashed rgba(255, 255, 255, 0.3);
  border-radius: 24px;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(18px, 1.5vw, 28px);
  font-weight: 600;
  color: rgba(255, 255, 255, 0.5);
`;

export const ScrollModalClose = styled.button`
  margin-top: 40px;
  padding: 16px 48px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 12px;
  font-family: "AtoZFont", sans-serif;
  font-size: 20px;
  font-weight: 600;
  color: #fff;
  cursor: pointer;
  transition: all 300ms ease;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  z-index: 10;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;
