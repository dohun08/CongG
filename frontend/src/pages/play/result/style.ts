import styled from "@emotion/styled";
import { mq } from "@/styles/media";

export const Wrap = styled.section`
  width: 100%;
  min-height: 100vh;
  background: #000;
  overflow: hidden;
`;

export const Container = styled.div`
  position: relative;
  width: 100%;
  min-height: 100vh;
  background: #000;
  overflow: hidden;
`;

export const SummaryScene = styled.div<{ $phase: "summary" | "fading" | "credits" }>`
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 72px 48px 36px;
  opacity: ${(props) => (props.$phase === "summary" ? 1 : 0)};
  transform: ${(props) => (props.$phase === "summary" ? "translateY(0)" : "translateY(-16px)")};
  transition:
    opacity 650ms ease,
    transform 650ms ease;
  pointer-events: ${(props) => (props.$phase === "summary" ? "auto" : "none")};
  overflow: hidden;

  ${mq.mobile} {
    padding: 52px 16px 28px;
  }
`;

export const SummaryTitleBlock = styled.div`
  width: min(100%, 960px);
  text-align: center;
  color: #fff;
`;

export const SummaryTitle = styled.h1`
  margin: 0;
  color: #fff;
  font-family: "SuseongHyejeong", serif;
  font-size: clamp(42px, 4.8vw, 74px);
  font-weight: 400;
  line-height: 1;
  letter-spacing: -2px;
  text-shadow: 0 0 24px rgba(255, 255, 255, 0.14);
  animation: titleFade 900ms ease-out both;

  @keyframes titleFade {
    from {
      opacity: 0;
      transform: translateY(-18px);
      filter: blur(2px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
      filter: blur(0);
    }
  }
`;

export const SummarySubtitle = styled.p`
  margin: 18px 0 0;
  color: rgba(255, 255, 255, 0.82);
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(16px, 1.9vw, 28px);
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: -0.8px;
  animation: subtitleFade 900ms ease-out 120ms both;

  @keyframes subtitleFade {
    from {
      opacity: 0;
      transform: translateY(-8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export const SummaryBody = styled.div`
  width: min(100%, 1540px);
  margin-top: 34px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;

  ${mq.mobile} {
    margin-top: 22px;
    gap: 12px;
  }
`;

export const CharacterPanel = styled.div<{ $position: "left" | "right"; $winner: boolean }>`
  width: min(32vw, 420px);
  align-self: ${(props) => (props.$position === "left" ? "flex-end" : "flex-start")};
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 0;
  transform: translateY(30px) scale(0.96);
  animation: panelRise 1100ms ease-out 260ms forwards;
  filter: ${(props) => (props.$winner ? "drop-shadow(0 0 18px rgba(255, 215, 120, 0.25))" : "none")};

  @keyframes panelRise {
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  ${mq.mobile} {
    width: 44vw;
  }
`;

export const CharacterImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
  user-select: none;
  pointer-events: none;
  animation: characterFloat 4.8s ease-in-out infinite;

  @keyframes characterFloat {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-12px);
    }
  }
`;

export const SummaryPanel = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding: 0 12px 38px;

  ${mq.mobile} {
    gap: 14px;
    padding: 0 4px 20px;
  }
`;

export const SummaryScore = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  flex-wrap: wrap;
`;

export const SummaryScoreCard = styled.div<{ $winner: boolean }>`
  min-width: 180px;
  padding: 16px 18px 14px;
  border-radius: 20px;
  border: 1px solid ${(props) => (props.$winner ? "rgba(255, 215, 120, 0.78)" : "rgba(255, 255, 255, 0.18)")};
  background: ${(props) => (props.$winner ? "rgba(245, 198, 77, 0.1)" : "rgba(255, 255, 255, 0.04)")};
  box-shadow: 0 0 24px ${(props) => (props.$winner ? "rgba(245, 198, 77, 0.12)" : "rgba(255, 255, 255, 0.03)")};
  text-align: center;

  ${mq.mobile} {
    min-width: 140px;
    padding: 12px 14px 10px;
  }
`;

export const SummaryScoreLabel = styled.p`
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

export const SummaryScoreValue = styled.p`
  margin: 12px 0 0;
  color: #fff;
  font-family: "SuseongHyejeong", serif;
  font-size: clamp(30px, 3.6vw, 56px);
  font-weight: 400;
  line-height: 1;
  text-shadow: 0 0 14px rgba(255, 255, 255, 0.18);

  ${mq.mobile} {
    margin-top: 8px;
    font-size: 26px;
  }
`;

export const SummaryVs = styled.div`
  color: rgba(255, 255, 255, 0.7);
  font-family: "AtoZFont", sans-serif;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 1.6px;

  ${mq.mobile} {
    font-size: 14px;
  }
`;

export const SummaryComparison = styled.p`
  margin: 0;
  color: rgba(255, 255, 255, 0.82);
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(18px, 2vw, 30px);
  font-weight: 500;
  line-height: 1.45;
  letter-spacing: -0.8px;
  text-align: center;
`;

export const SummaryAction = styled.div`
  position: fixed;
  left: 50%;
  bottom: 4vh;
  transform: translateX(-50%);
  z-index: 30;
  opacity: 1;

  ${mq.mobile} {
    bottom: 3vh;
  }
`;

export const CreditsScene = styled.div<{ $visible: boolean }>`
  position: absolute;
  inset: 0;
  z-index: 1;
  opacity: ${(props) => (props.$visible ? 1 : 0)};
  transition: opacity 500ms ease;
  pointer-events: ${(props) => (props.$visible ? "auto" : "none")};
`;

export const CreditsArtLeft = styled.img`
  position: absolute;
  left: 4.8vw;
  bottom: 4.5vh;
  width: min(22vw, 420px);
  height: auto;
  display: block;
  object-fit: contain;
  user-select: none;
  pointer-events: none;
  opacity: 0.92;
  animation: artFloatLeft 4.8s ease-in-out infinite;

  @keyframes artFloatLeft {
    0%,
    100% {
      transform: translateY(0) rotate(-3deg);
    }
    50% {
      transform: translateY(-10px) rotate(-1deg);
    }
  }

  ${mq.mobile} {
    width: 30vw;
    left: 2vw;
    bottom: 4vh;
  }
`;

export const CreditsArtRight = styled.img`
  position: absolute;
  right: 4.5vw;
  top: 9vh;
  width: min(24vw, 465px);
  height: auto;
  display: block;
  object-fit: contain;
  user-select: none;
  pointer-events: none;
  opacity: 0.92;
  animation: artFloatRight 5.4s ease-in-out infinite;

  @keyframes artFloatRight {
    0%,
    100% {
      transform: translateY(0) rotate(4deg);
    }
    50% {
      transform: translateY(14px) rotate(2deg);
    }
  }

  ${mq.mobile} {
    width: 28vw;
    right: 2vw;
    top: 7vh;
  }
`;

export const CreditsTitle = styled.h2`
  position: absolute;
  top: 16vh;
  left: 50%;
  transform: translateX(-50%);
  margin: 0;
  color: #fff;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(32px, 4vw, 60px);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -1.5px;
  text-shadow: 0 0 18px rgba(255, 255, 255, 0.16);

  ${mq.mobile} {
    top: 13vh;
    font-size: 24px;
  }
`;

export const CreditsRollViewport = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
`;

export const CreditsRoll = styled.div`
  position: absolute;
  left: 50%;
  top: 115%;
  width: min(100%, 980px);
  transform: translate(-50%, 0);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  padding: 0 24px;
  animation: creditRise 22s linear forwards;

  @keyframes creditRise {
    from {
      transform: translate(-50%, 0);
    }
    to {
      transform: translate(-50%, -280%);
    }
  }

  ${mq.mobile} {
    gap: 14px;
    padding: 0 16px;
  }
`;

export const CreditLine = styled.p<{ $delay: number }>`
  margin: 0;
  color: rgba(255, 255, 255, 0.94);
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(18px, 2vw, 34px);
  font-weight: 500;
  line-height: 1.5;
  letter-spacing: -0.8px;
  text-align: center;
  opacity: 0;
  animation: lineFade 900ms ease-out ${(props) => 500 + props.$delay}ms forwards;
  text-shadow: 0 0 12px rgba(255, 255, 255, 0.08);

  @keyframes lineFade {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  ${mq.mobile} {
    font-size: 16px;
  }
`;

export const CreditScoreLine = styled(CreditLine)`
  font-size: clamp(20px, 2.2vw, 36px);
  font-weight: 700;
`;

export const EndAction = styled.div`
  position: absolute;
  left: 50%;
  bottom: 4vh;
  transform: translateX(-50%);
  pointer-events: auto;
  opacity: 0;
  animation: continueFade 900ms ease-out 15200ms forwards;

  @keyframes continueFade {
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
