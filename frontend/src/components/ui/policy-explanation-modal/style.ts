import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { mq } from "@/styles/media";

const panelRise = keyframes`
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
`;

const gradientRise = keyframes`
  from {
    transform: translateY(100%);
    opacity: 0.35;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;

const animalPopFromRight = keyframes`
  from {
    transform: translateX(calc(100% + 24px)) scale(0.88);
    opacity: 0;
  }
  72% {
    transform: translateX(-6px) scale(1.04);
    opacity: 1;
  }
  to {
    transform: translateX(0) scale(1);
    opacity: 1;
  }
`;

const cursorBlink = keyframes`
  0%,
  45% {
    opacity: 1;
  }
  50%,
  100% {
    opacity: 0;
  }
`;

/** Full-screen layer; top ~22% is tap-to-dismiss (matches Figma upper clear area). */
export const Root = styled.div`
  position: fixed;
  inset: 0;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  pointer-events: auto;
  overflow: hidden;
`;

export const DismissZone = styled.button`
  flex: 0 0 22%;
  min-height: 96px;
  border: none;
  padding: 0;
  margin: 0;
  background: transparent;
  cursor: pointer;
`;

export const Panel = styled.div`
  flex: 1 1 78%;
  min-height: 0;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 0 clamp(18px, 3vw, 48px) clamp(24px, 4vh, 48px);
  padding-bottom: max(clamp(24px, 4vh, 48px), env(safe-area-inset-bottom, 0px));
  animation: ${panelRise} 0.58s cubic-bezier(0.22, 0.82, 0.28, 1) both;
`;

export const GradientBg = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0.45) 35%,
    rgba(0, 0, 0, 0.92) 100%
  );
  animation: ${gradientRise} 0.62s cubic-bezier(0.18, 0.75, 0.22, 1) both;
`;

export const Row = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
  gap: clamp(16px, 3vw, 48px);
  width: 100%;
  max-width: 1920px;
  margin: 0 auto;

  ${mq.desktop} {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
`;

export const TextBlock = styled.div`
  flex: 1;
  min-width: 0;
  max-width: min(1069px, 56vw);
  display: flex;
  flex-direction: column;
  gap: clamp(12px, 1.6vh, 24px);
  padding-bottom: clamp(8px, 1vh, 16px);

  ${mq.desktop} {
    max-width: 100%;
    align-items: center;
  }
`;

/** Visible typing stream — hidden from SR (full text in ScreenReaderSummary). */
export const TypingVisual = styled.div`
  display: flex;
  flex-direction: column;
  gap: clamp(12px, 1.6vh, 24px);
  width: 100%;
  min-width: 0;
`;

export const AnimalTitle = styled.p`
  margin: 0;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(26px, 2vw, 32px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: 0;
  color: #ffffff;
  text-align: left;

  ${mq.desktop} {
    text-align: center;
  }
`;

export const PolicyName = styled.h2`
  margin: 0;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(26px, 2vw, 32px);
  font-weight: 600;
  line-height: 1.6;
  letter-spacing: 0;
  color: #ffffff;
  text-align: left;

  ${mq.desktop} {
    text-align: center;
  }
`;

export const PolicyDetail = styled.p`
  margin: 0;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(18px, 1.65vw, 32px);
  font-weight: 600;
  line-height: 1.6;
  letter-spacing: 0;
  color: #ffffff;
  text-align: left;
  word-break: keep-all;
  white-space: pre-line;

  ${mq.desktop} {
    text-align: center;
  }
`;

export const TypeCursor = styled.span`
  display: inline-block;
  margin-left: 1px;
  width: 0.5ch;
  min-height: 1em;
  vertical-align: text-bottom;
  border-left: 2px solid rgba(255, 255, 255, 0.85);
  animation: ${cursorBlink} 0.95s step-end infinite;
`;

export const AnimalWrap = styled.div`
  flex-shrink: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  width: clamp(220px, 31vw, 600px);
  animation: ${animalPopFromRight} 0.62s cubic-bezier(0.34, 1.35, 0.48, 1) 0.42s both;

  ${mq.desktop} {
    width: min(280px, 72vw);
    animation-delay: 0.36s;
  }
`;

export const AnimalImage = styled.img`
  width: 100%;
  max-width: 600px;
  height: auto;
  object-fit: contain;
  display: block;
  user-select: none;
  pointer-events: none;
`;

export const ScreenReaderSummary = styled.p`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;
