import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { mq } from "@/styles/media";

export const Wrap = styled.section<{ $backgroundSrc: string }>`
  width: 100%;
  height: 100dvh;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background-image: url(${(props) => props.$backgroundSrc});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  flex-direction: column;
  padding: 16px 20px 18px;

  ${mq.desktop} {
    padding: 14px 14px 16px;
  }

  ${mq.mobile} {
    padding: 10px 8px 12px;
  }
`;

export const TopStatusArea = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1320px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;

  ${mq.desktop} {
    gap: 12px;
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
  gap: 6px;
  width: min(430px, 100%);

  ${mq.mobile} {
    width: 100%;
    align-items: flex-start;
  }
`;

export const LabelBadge = styled.div`
  padding: 10px 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.5);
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
  background: rgba(255, 255, 255, 0.5);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;

  ${mq.mobile} {
    padding: 12px;
    gap: 8px;
  }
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

  ${mq.mobile} {
    min-height: 62px;
    padding: 10px 9px;
  }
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

  ${mq.mobile} {
    width: 20px;
    height: 20px;
  }
`;

export const StatLabel = styled.p`
  margin: 0;
  color: #111;
  font-family: "AtoZFont", sans-serif;
  font-size: 17px;
  font-weight: 600;
  line-height: 1;

  ${mq.mobile} {
    font-size: 14px;
  }
`;

export const StatValue = styled.p`
  margin: 0;
  color: #111;
  font-family: "AtoZFont", sans-serif;
  font-size: 17px;
  font-weight: 600;
  line-height: 1;

  ${mq.mobile} {
    font-size: 14px;
  }
`;

export const TimerText = styled.p`
  position: absolute;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  margin: 0;
  color: #1e3a5f;
  font-family: "SuseongHyejeong", serif;
  font-size: clamp(28px, 3vw, 44px);
  font-weight: 400;
  line-height: 1.2;
  letter-spacing: -1px;
`;

export const GameStatusBanner = styled.div<{ $status: "playing" | "success" | "timeout" }>`
  position: absolute;
  top: 58px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid
    ${(props) =>
      props.$status === "success"
        ? "rgba(46, 160, 67, 0.5)"
        : props.$status === "timeout"
          ? "rgba(181, 74, 74, 0.5)"
          : "rgba(255, 255, 255, 0.45)"};
  background: ${(props) =>
    props.$status === "success"
      ? "rgba(78, 198, 112, 0.28)"
      : props.$status === "timeout"
        ? "rgba(194, 88, 88, 0.24)"
        : "rgba(255, 255, 255, 0.22)"};
  color: ${(props) =>
    props.$status === "success"
      ? "#1d5d2f"
      : props.$status === "timeout"
        ? "#6d1f1f"
        : "#1e3a5f"};
  font-family: "AtoZFont", sans-serif;
  font-size: 14px;
  font-weight: 700;
  line-height: 1;
  backdrop-filter: blur(8px);

  ${mq.mobile} {
    top: 50px;
    font-size: 12px;
    padding: 7px 12px;
  }
`;

export const ScoreBadge = styled.div`
  position: absolute;
  top: 16px;
  left: 50%;
  transform: translateX(calc(-50% + 92px));
  z-index: 3;
  min-width: 110px;
  height: 40px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  background: rgba(255, 255, 255, 0.35);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  ${mq.mobile} {
    top: 12px;
    transform: translateX(calc(-50% + 72px));
    min-width: 94px;
    height: 34px;
    gap: 6px;
  }
`;

export const ScoreLabel = styled.p`
  margin: 0;
  color: #1e3a5f;
  font-family: "AtoZFont", sans-serif;
  font-size: 14px;
  font-weight: 700;
  line-height: 1;
`;

export const ScoreValue = styled.p`
  margin: 0;
  color: #1e3a5f;
  font-family: "AtoZFont", sans-serif;
  font-size: 16px;
  font-weight: 800;
  line-height: 1;
`;

export const EndingCurtainLayer = styled.div<{ $visible: boolean }>`
  position: absolute;
  inset: 0;
  z-index: 20;
  pointer-events: ${(props) => (props.$visible ? "auto" : "none")};
  overflow: hidden;
  opacity: ${(props) => (props.$visible ? 1 : 0)};
`;

export const EndingCurtain = styled.div<{ $visible: boolean }>`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 100%;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.96) 0%, rgba(0, 0, 0, 0.98) 100%);
  transform: translateY(${(props) => (props.$visible ? "0%" : "-100%")});
  animation: ${(props) => (props.$visible ? "endingCurtainDrop 3000ms cubic-bezier(0.22, 0.7, 0.18, 1) forwards" : "none")};

  @keyframes endingCurtainDrop {
    from {
      transform: translateY(-100%);
    }

    to {
      transform: translateY(0%);
    }
  }
`;

export const EndingCredits = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 72px 24px 56px;
  color: #fff;
  background: radial-gradient(circle at center top, rgba(255, 255, 255, 0.06), transparent 52%);
  animation: endingGlow 900ms ease-out both;

  @keyframes endingGlow {
    from {
      opacity: 0;
      transform: translateY(18px) scale(0.985);
      filter: blur(2px);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
    }
  }
`;

export const EndingAction = styled.div`
  position: absolute;
  left: 50%;
  bottom: 5vh;
  transform: translateX(-50%);
  z-index: 30;
  opacity: 0;
  animation: endingActionFade 900ms ease-out 900ms forwards;

  @keyframes endingActionFade {
    from {
      opacity: 0;
      transform: translateX(-50%) translateY(12px);
    }
    to {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
  }
`;

export const EndingStageTitle = styled.h2`
  margin: 0;
  color: #fff;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(34px, 4vw, 60px);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -1.5px;
  text-shadow: 0 0 18px rgba(255, 255, 255, 0.15);
`;

export const EndingScoreBoard = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 38px;

  ${mq.mobile} {
    gap: 10px;
    margin-top: 28px;
  }
`;

export const EndingScoreCard = styled.div<{ $winner: boolean }>`
  min-width: min(32vw, 260px);
  padding: 20px 24px 18px;
  border-radius: 22px;
  border: 1px solid ${(props) => (props.$winner ? "rgba(255, 215, 120, 0.75)" : "rgba(255, 255, 255, 0.24)")};
  background: ${(props) => (props.$winner ? "rgba(245, 198, 77, 0.12)" : "rgba(255, 255, 255, 0.05)")};
  box-shadow:
    0 0 34px ${(props) => (props.$winner ? "rgba(245, 198, 77, 0.18)" : "rgba(255, 255, 255, 0.04)")},
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  animation: scorePulse 1.8s ease-in-out infinite;

  @keyframes scorePulse {
    0%,
    100% {
      transform: translateY(0) scale(1);
    }
    50% {
      transform: translateY(-4px) scale(1.02);
    }
  }

  ${mq.mobile} {
    min-width: 0;
    width: 42vw;
    padding: 14px 14px 12px;
  }
`;

export const EndingScoreLabel = styled.p`
  margin: 0;
  color: rgba(255, 255, 255, 0.82);
  font-family: "AtoZFont", sans-serif;
  font-size: 18px;
  font-weight: 600;
  line-height: 1;

  ${mq.mobile} {
    font-size: 12px;
  }
`;

export const EndingScoreValue = styled.p`
  margin: 12px 0 0;
  color: #fff;
  font-family: "SuseongHyejeong", serif;
  font-size: clamp(34px, 4vw, 56px);
  font-weight: 400;
  line-height: 1;
  text-shadow: 0 0 14px rgba(255, 255, 255, 0.18);

  ${mq.mobile} {
    margin-top: 8px;
    font-size: 28px;
  }
`;

export const EndingVs = styled.div`
  color: rgba(255, 255, 255, 0.78);
  font-family: "AtoZFont", sans-serif;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: 1.6px;
  text-shadow: 0 0 12px rgba(255, 255, 255, 0.12);

  ${mq.mobile} {
    font-size: 16px;
  }
`;

export const EndingVerdict = styled.div<{ $winner: boolean }>`
  margin-top: 34px;
  padding: 14px 28px;
  border-radius: 999px;
  border: 1px solid ${(props) => (props.$winner ? "rgba(255, 215, 120, 0.8)" : "rgba(255, 255, 255, 0.24)")};
  background: ${(props) => (props.$winner ? "rgba(245, 198, 77, 0.14)" : "rgba(255, 255, 255, 0.06)")};
  color: #fff;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(22px, 2.1vw, 34px);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -1px;
  text-shadow: 0 0 18px rgba(255, 255, 255, 0.12);
  animation: verdictFlash 1.4s ease-in-out infinite;

  @keyframes verdictFlash {
    0%,
    100% {
      transform: scale(1);
      filter: brightness(1);
    }
    50% {
      transform: scale(1.03);
      filter: brightness(1.12);
    }
  }

  ${mq.mobile} {
    margin-top: 24px;
    padding: 12px 20px;
    font-size: 18px;
  }
`;

export const EndingNarration = styled.div`
  width: min(100%, 920px);
  margin-top: 34px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: center;

  ${mq.mobile} {
    margin-top: 24px;
    gap: 10px;
  }
`;

export const EndingNarrationLine = styled.p<{ $delay: number }>`
  margin: 0;
  color: rgba(255, 255, 255, 0.88);
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(18px, 1.8vw, 30px);
  font-weight: 500;
  line-height: 1.35;
  letter-spacing: -0.8px;
  opacity: 0;
  transform: translateY(20px);
  animation: creditsLine 820ms ease-out ${(props) => 980 + props.$delay}ms forwards;
  text-shadow: 0 0 12px rgba(255, 255, 255, 0.08);

  @keyframes creditsLine {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  ${mq.mobile} {
    font-size: 16px;
  }
`;

export const EndingDecorLeft = styled.img`
  position: absolute;
  left: 4vw;
  bottom: 5vh;
  width: min(22vw, 260px);
  opacity: 0.72;
  filter: drop-shadow(0 0 18px rgba(255, 255, 255, 0.08));
  animation: endingFloatLeft 4.8s ease-in-out infinite;

  @keyframes endingFloatLeft {
    0%,
    100% {
      transform: translateY(0) rotate(-6deg);
    }
    50% {
      transform: translateY(-14px) rotate(-2deg);
    }
  }

  ${mq.mobile} {
    width: 28vw;
    bottom: 4vh;
  }
`;

export const EndingDecorRight = styled.img`
  position: absolute;
  right: 4vw;
  top: 11vh;
  width: min(20vw, 240px);
  opacity: 0.72;
  filter: drop-shadow(0 0 18px rgba(255, 255, 255, 0.08));
  animation: endingFloatRight 5.4s ease-in-out infinite;

  @keyframes endingFloatRight {
    0%,
    100% {
      transform: translateY(0) rotate(8deg);
    }
    50% {
      transform: translateY(16px) rotate(4deg);
    }
  }

  ${mq.mobile} {
    width: 24vw;
    top: 8vh;
  }
`;

export const FieldArea = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  flex: 1;
  min-height: 0;
  margin-top: 20px;
  display: flex;
  justify-content: center;
  align-items: center;

  ${mq.mobile} {
    margin-top: 10px;
  }
`;

export const BrickBoardViewport = styled.div`
  width: min(100%, 1200px);
`;

export const BrickBoard = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: clamp(1px, 0.25vw, 3px);
`;

export const BrickCell = styled.div`
  width: 100%;
  aspect-ratio: 107 / 105;
`;

export const BrickButton = styled.button`
  width: 100%;
  height: 100%;
  border: 0;
  padding: 0;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:disabled {
    cursor: default;
  }

  &:focus-visible {
    outline: 3px solid rgba(30, 58, 95, 0.8);
    outline-offset: -3px;
    border-radius: 10px;
  }

  &:active img {
    transform: scale(0.96);
  }
`;

export const BrickImage = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 6px;
  object-fit: cover;
  user-select: none;
  transition: transform 0.12s ease;
`;

export const BrokenCell = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 6px;
  border: 1px dashed rgba(30, 58, 95, 0.35);
  background: rgba(255, 255, 255, 0.1);
`;

export const ItemButton = styled.button`
  width: 100%;
  height: 100%;
  border: 0;
  padding: 0;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.2);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  &:focus-visible {
    outline: 2px solid rgba(30, 58, 95, 0.8);
    outline-offset: -2px;
  }

  &:active img {
    transform: scale(0.95);
  }
`;

export const ItemImage = styled.img`
  width: 74%;
  height: 74%;
  object-fit: contain;
  transition: transform 0.12s ease;
`;

export const WeedProgressTrack = styled.div`
  position: absolute;
  left: 8%;
  right: 8%;
  bottom: 8%;
  height: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.55);
  overflow: hidden;
`;

export const WeedProgressFill = styled.div<{ $value: number }>`
  width: ${(props) => `${Math.max(0, Math.min(100, props.$value))}%`};
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #69dcff 0%, #23b35f 100%);
  transition: width 80ms linear;
`;

const particleBurst = keyframes`
  0% {
    transform: translate(0, 0) rotate(0deg) scale(1);
    opacity: 1;
  }
  35% {
    transform: translate(calc(var(--dx) * 0.5), calc(var(--dy) * 0.5 - 38px))
      rotate(calc(var(--rotate) * 0.5)) scale(1.08);
    opacity: 1;
  }
  100% {
    transform: translate(var(--dx), calc(var(--dy) + 130px))
      rotate(var(--rotate)) scale(0.5);
    opacity: 0;
  }
`;

export const ParticleLayer = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: visible;
  z-index: 6;
`;

export const Particle = styled.img`
  position: absolute;
  width: var(--size, 16px);
  height: var(--size, 16px);
  pointer-events: none;
  user-select: none;
  will-change: transform, opacity;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.5));
  animation: ${particleBurst} 850ms linear forwards;
`;
