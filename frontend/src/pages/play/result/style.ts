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
  width: 100%;
  max-width: 1200px;
  margin-top: 34px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 24px;

  ${mq.mobile} {
    margin-top: 22px;
    gap: 12px;
    flex-wrap: wrap;
  }
`;

export const CharacterPanel = styled.div<{ $position: "left" | "right"; $winner: boolean }>`
  width: 280px;
  height: 360px;
  flex-shrink: 0;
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
    width: 140px;
    height: 180px;
  }
`;

export const CharacterImage = styled.img`
  width: 100%;
  height: 100%;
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
  max-width: 600px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding: 0 12px 38px;

  ${mq.mobile} {
    max-width: 100%;
    width: 100%;
    order: 3;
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
  min-width: 160px;
  padding: 16px 18px 14px;
  border-radius: 20px;
  border: 1px solid ${(props) => (props.$winner ? "rgba(255, 215, 120, 0.78)" : "rgba(255, 255, 255, 0.18)")};
  background: ${(props) => (props.$winner ? "rgba(245, 198, 77, 0.1)" : "rgba(255, 255, 255, 0.04)")};
  box-shadow: 0 0 24px ${(props) => (props.$winner ? "rgba(245, 198, 77, 0.12)" : "rgba(255, 255, 255, 0.03)")};
  text-align: center;

  ${mq.mobile} {
    min-width: 120px;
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
  font-size: clamp(28px, 3.6vw, 48px);
  font-weight: 400;
  line-height: 1;
  text-shadow: 0 0 14px rgba(255, 255, 255, 0.18);

  ${mq.mobile} {
    margin-top: 8px;
    font-size: 24px;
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

export const GaugeContainer = styled.div`
  width: 100%;
  max-width: 500px;
  margin-top: 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.15);

  ${mq.mobile} {
    max-width: 100%;
    padding: 16px;
    gap: 16px;
  }
`;

export const GaugeWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const GaugeLabel = styled.div`
  color: rgba(255, 255, 255, 0.9);
  font-family: "AtoZFont", sans-serif;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.5px;

  ${mq.mobile} {
    font-size: 14px;
  }
`;

export const GaugeBarWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.2);

  ${mq.mobile} {
    height: 32px;
  }
`;

export const GaugeBar = styled.div<{ $percentage: number; $isWinner: boolean }>`
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: ${(props) => props.$percentage}%;
  background: ${(props) =>
    props.$isWinner
      ? "linear-gradient(90deg, rgba(245, 198, 77, 0.9) 0%, rgba(255, 215, 120, 0.7) 100%)"
      : "linear-gradient(90deg, rgba(100, 149, 237, 0.6) 0%, rgba(135, 206, 250, 0.4) 100%)"};
  border-radius: 20px;
  transition: width 1.2s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: ${(props) =>
    props.$isWinner
      ? "0 0 20px rgba(245, 198, 77, 0.4)"
      : "0 0 12px rgba(100, 149, 237, 0.3)"};
  animation: gaugeGlow 2s ease-in-out infinite;

  @keyframes gaugeGlow {
    0%, 100% {
      opacity: 0.9;
    }
    50% {
      opacity: 1;
    }
  }
`;

export const GaugeValue = styled.div`
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #fff;
  font-family: "SuseongHyejeong", serif;
  font-size: 20px;
  font-weight: 600;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
  z-index: 1;

  ${mq.mobile} {
    font-size: 16px;
    right: 12px;
  }
`;

export const RecapSection = styled.div`
  width: 100%;
  max-width: 900px;
  margin-top: 40px;
  padding: 24px;
  border-radius: 16px;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.1);

  ${mq.mobile} {
    margin-top: 30px;
    padding: 16px;
  }
`;

export const RecapTitle = styled.h3`
  margin: 0 0 20px 0;
  color: rgba(255, 255, 255, 0.95);
  font-family: "AtoZFont", sans-serif;
  font-size: 22px;
  font-weight: 700;
  text-align: center;
  letter-spacing: -0.5px;

  ${mq.mobile} {
    font-size: 18px;
    margin-bottom: 16px;
  }
`;

export const RecapVideosGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  ${mq.mobile} {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

export const RecapVideoItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const RecapVideoSmall = styled.video`
  width: 100%;
  height: auto;
  min-height: 200px;
  aspect-ratio: 16 / 9;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: #000;
  object-fit: contain;

  ${mq.mobile} {
    border-radius: 6px;
    min-height: 150px;
  }
`;

export const RecapPlayerContainer = styled.div`
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: #000;
  overflow: hidden;

  ${mq.mobile} {
    border-radius: 6px;
  }

  /* rrweb-player 스타일 오버라이드 */
  .rr-player {
    width: 100% !important;
    height: 100% !important;
  }

  .rr-player__frame {
    border-radius: 8px;
  }
`;


export const CreditsScene = styled.div<{ $visible: boolean }>`
  position: absolute;
  inset: 0;
  z-index: 1;
  opacity: ${(props) => (props.$visible ? 1 : 0)};
  transition: opacity 500ms ease;
  pointer-events: ${(props) => (props.$visible ? "auto" : "none")};
  cursor: pointer;
  overflow: hidden;
`;

export const SlideContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
`;

export const Slide = styled.div<{ $active: boolean }>`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: ${(props) => (props.$active ? 1 : 0)};
  transform: ${(props) => (props.$active ? "translateX(0)" : "translateX(100%)")};
  transition: 
    opacity 600ms cubic-bezier(0.4, 0, 0.2, 1),
    transform 600ms cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: ${(props) => (props.$active ? "auto" : "none")};
`;

export const SlideContent = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 40px;
  padding: 0 200px;

  ${mq.mobile} {
    gap: 30px;
    padding: 0 16px;
  }
`;

export const SlideIndicator = styled.div`
  position: absolute;
  top: 4vh;
  right: 4vw;
  color: rgba(255, 255, 255, 0.6);
  font-family: "AtoZFont", sans-serif;
  font-size: 18px;
  font-weight: 600;
  z-index: 10;
  pointer-events: none;

  ${mq.mobile} {
    font-size: 14px;
    top: 3vh;
    right: 3vw;
  }
`;

export const CreditsArtLeft = styled.img`
  position: absolute;
  left: 4.8vw;
  bottom: 4.5vh;
  width: 280px;
  height: 360px;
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
    width: 140px;
    height: 180px;
    left: 2vw;
    bottom: 4vh;
  }
`;

export const CreditsArtRight = styled.img`
  position: absolute;
  right: 4.5vw;
  top: 9vh;
  width: 280px;
  height: 360px;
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
    width: 140px;
    height: 180px;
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

export const CreditsRollViewport = styled.div<{ $isAutoScrolling: boolean }>`
  position: absolute;
  inset: 0;
  overflow-y: ${(props) => (props.$isAutoScrolling ? "hidden" : "auto")};
  overflow-x: hidden;
  padding: 20vh 0 20vh;
  scroll-behavior: ${(props) => (props.$isAutoScrolling ? "auto" : "smooth")};
  
  &::-webkit-scrollbar {
    width: 8px;
  }
  
  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
  }
  
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3);
    border-radius: 4px;
    
    &:hover {
      background: rgba(255, 255, 255, 0.5);
    }
  }
`;

export const CreditsRoll = styled.div`
  position: relative;
  left: 0;
  top: 0;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  padding: 0 200px;

  ${mq.mobile} {
    gap: 30px;
    padding: 0 16px;
  }
`;

export const CreditLine = styled.p`
  margin: 0;
  color: rgba(255, 255, 255, 0.94);
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(18px, 2vw, 34px);
  font-weight: 500;
  line-height: 1.5;
  letter-spacing: -0.8px;
  text-align: center;
  text-shadow: 0 0 12px rgba(255, 255, 255, 0.08);
  white-space: pre-wrap;
  word-break: keep-all;

  ${mq.mobile} {
    font-size: 16px;
  }
`;

export const CreditScoreLine = styled(CreditLine)`
  font-size: clamp(20px, 2.2vw, 36px);
  font-weight: 700;
`;

export const RecapVideoSection = styled.div`
  margin: 40px auto;
  max-width: 800px;
  width: 100%;

  ${mq.mobile} {
    margin: 30px auto;
  }
`;

export const RecapVideoLabel = styled.p`
  margin: 0 0 12px 0;
  color: rgba(255, 255, 255, 0.8);
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(16px, 1.8vw, 28px);
  font-weight: 600;
  text-align: center;

  ${mq.mobile} {
    font-size: 14px;
    margin-bottom: 8px;
  }
`;

export const RecapVideo = styled.video`
  width: 100%;
  max-width: 800px;
  height: auto;
  border-radius: 12px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  background: #000;

  ${mq.mobile} {
    border-radius: 8px;
  }
`;

export const EndAction = styled.div`
  position: absolute;
  left: 50%;
  bottom: 4vh;
  transform: translateX(-50%);
  pointer-events: auto;
  z-index: 10;
`;

// 년차별 섹션 스타일
export const YearSection = styled.div<{ $speed: 'slow' | 'fast' }>`
  position: relative;
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 100px 0;

  ${mq.mobile} {
    flex-direction: column;
    padding: 60px 20px;
  }
`;

export const PolicyScrollContainer = styled.div`
  position: absolute;
  left: 0;
  bottom: 10vh;
  width: 280px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  opacity: 0.92;
  animation: floatLeft 4.8s ease-in-out infinite;
  z-index: 1;
  @keyframes floatLeft {
    0%, 100% {
      transform: translateY(0) rotate(-3deg);
    }
    50% {
      transform: translateY(-10px) rotate(-1deg);
    }
  }

  ${mq.mobile} {
    position: static;
    width: 200px;
    margin-bottom: 30px;
  }
`;

export const PolicyScrollImageWrapper = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const PolicyScrollImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
  filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.5));
`;

export const PolicyTitle = styled.h3`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  margin: 0;
  width: 65%;
  color: #2c1810;
  font-family: "SuseongHyejeong", serif;
  font-size: 20px;
  font-weight: 700;
  text-align: center;
  line-height: 1.3;
  word-break: keep-all;
  text-shadow: 0 1px 2px rgba(255, 255, 255, 0.3);
  pointer-events: none;

  ${mq.mobile} {
    font-size: 16px;
    width: 60%;
  }
`;

export const CommentaryContent = styled.div`
  position: relative;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 35px;
  z-index: 10;

  ${mq.mobile} {
    gap: 25px;
    padding: 0 16px;
  }
`;

export const CommentaryLine = styled.p`
  margin: 0;
  color: rgba(255, 255, 255, 0.94);
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(18px, 2vw, 34px);
  font-weight: 500;
  line-height: 1.5;
  letter-spacing: -0.8px;
  text-align: center;
  text-shadow: 0 0 12px rgba(255, 255, 255, 0.08);
  white-space: pre-wrap;
  word-break: keep-all;

  ${mq.mobile} {
    font-size: 16px;
  }
`;

export const GameImageContainer = styled.div`
  position: absolute;
  right: 0;
  top: 10vh;
  width: 280px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.92;
  z-index: 1;
  animation: floatRight 5.4s ease-in-out infinite;

  @keyframes floatRight {
    0%, 100% {
      transform: translateY(0) rotate(4deg);
    }
    50% {
      transform: translateY(14px) rotate(2deg);
    }
  }

  ${mq.mobile} {
    position: static;
    width: 200px;
    margin-top: 30px;
  }
`;

export const GameImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
  user-select: none;
  pointer-events: none;
  filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.5));
`;

export const YearSectionRow = styled.div`
  /* 사용 안 함 */
`;

export const TransitionSpacer = styled.div`
  width: 100%;
  height: 150vh;
`;
