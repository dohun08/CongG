import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { mq } from "@/styles/media";

export const Wrap = styled.section`
  width: 100%;
  min-height: 100vh;
  overflow: hidden;
`;

export const VideoStage = styled.div`
  width: 100vw;
  height: 100vh;
  display: grid;
  place-items: center;
  padding: 0;
  background: #000;
  position: relative;
  overflow: hidden;
`;

export const Video = styled.video`
  width: 100%;
  height: 100%;
  background: #000;
  object-fit: cover;
  display: block;
  position: absolute;
  inset: 0;
`;

export const StoryStage = styled.div<{ $backgroundSrc: string }>`
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 0;
  background-image: url(${(props) => props.$backgroundSrc});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
`;

export const VideoOverlay = styled.div`
  position: absolute;
  inset: 0;
  z-index: 10;
  cursor: none;
  background: transparent;
`;

export const VideoWhiteEndFade = styled.div<{ $active: boolean }>`
  position: absolute;
  inset: 0;
  z-index: 11;
  background: #fff;
  opacity: ${(props) => (props.$active ? 1 : 0)};
  pointer-events: none;
  transition: opacity 220ms ease-in;
`;

export const StoryWhiteReveal = styled.div<{
  $introActive: boolean;
  $introRevealed: boolean;
}>`
  position: absolute;
  inset: 0;
  z-index: 12;
  background: #fff;
  opacity: ${(props) => {
    if (!props.$introActive) {
      return 0;
    }

    return props.$introRevealed ? 0 : 1;
  }};
  pointer-events: none;
  transition: opacity ${(props) => (props.$introActive ? "4200ms" : "180ms")} ease-out;
`;

export const EyeBlinkLayer = styled.div<{ $active: boolean }>`
  position: absolute;
  inset: 0;
  z-index: 13;
  pointer-events: none;
  opacity: ${(props) => (props.$active ? 1 : 0)};
  transition: opacity 260ms ease-out;
`;

const eyelidTopBlink = keyframes`
  0% {
    transform: translateY(0%);
  }

  28% {
    transform: translateY(-102%);
  }

  45% {
    transform: translateY(0%);
  }

  62% {
    transform: translateY(-102%);
  }

  74% {
    transform: translateY(0%);
  }

  82% {
    transform: translateY(-102%);
  }

  100% {
    transform: translateY(-102%);
  }
`;

const eyelidBottomBlink = keyframes`
  0% {
    transform: translateY(0%);
  }

  28% {
    transform: translateY(102%);
  }

  45% {
    transform: translateY(0%);
  }

  62% {
    transform: translateY(102%);
  }

  74% {
    transform: translateY(0%);
  }

  82% {
    transform: translateY(102%);
  }

  100% {
    transform: translateY(102%);
  }
`;

export const EyeLidTop = styled.div<{ $active: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 50%;
  background: #000;
  transform: translateY(-102%);
  animation: ${(props) => (props.$active ? eyelidTopBlink : "none")} 4200ms cubic-bezier(0.22, 0.7, 0.2, 1) forwards;
`;

export const EyeLidBottom = styled.div<{ $active: boolean }>`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 50%;
  background: #000;
  transform: translateY(102%);
  animation: ${(props) => (props.$active ? eyelidBottomBlink : "none")} 4200ms cubic-bezier(0.22, 0.7, 0.2, 1) forwards;
`;

export const StoryOverlay = styled.div`
  width: 100%;
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 28px;
  background: rgba(0, 0, 0, 0.72);
  position: relative;
  z-index: 2;

  ${mq.mobile} {
    padding: 16px;
  }
`;

export const StoryModal = styled.article`
  width: min(100%, 1160px);
  border-radius: 22px;
  border: 0;
  background: transparent;
  box-shadow: none;
  padding: 0;

  ${mq.mobile} {
    border-radius: 16px;
  }
`;

export const StoryImageWrap = styled.div`
  position: relative;
  width: 100%;
  height: min(82vh, 720px);
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  align-items: stretch;
`;

export const BookFrame = styled.div<{
  $introActive: boolean;
  $introRevealed: boolean;
}>`
  width: 100%;
  height: 100%;
  opacity: ${(props) => {
    if (!props.$introActive) {
      return 1;
    }

    return props.$introRevealed ? 1 : 0.2;
  }};
  filter: ${(props) => {
    if (!props.$introActive) {
      return "blur(0) brightness(1)";
    }

    return props.$introRevealed ? "blur(0) brightness(1)" : "blur(12px) brightness(1.08)";
  }};
  transform: ${(props) => {
    if (!props.$introActive) {
      return "scale(1)";
    }

    return props.$introRevealed ? "scale(1)" : "scale(1.02)";
  }};
  transition:
    opacity ${(props) => (props.$introActive ? "4200ms" : "300ms")} ease-out,
    filter ${(props) => (props.$introActive ? "4200ms" : "300ms")} ease-out,
    transform ${(props) => (props.$introActive ? "4200ms" : "300ms")} ease-out;
`;

export const NextButtonWrap = styled.div`
  position: absolute;
  right: 120px;
  bottom: 120px;
`;

export const BookPageImage = styled.div<{ $src: string; $side: "left" | "right" }>`
  width: 100%;
  height: 100%;
  background-image: url(${(props) => props.$src});
  background-size: 200% 100%;
  background-repeat: no-repeat;
  background-position: ${(props) => (props.$side === "left" ? "left center" : "right center")};
`;

export const ScreenShareModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(8px);
`;

export const ScreenShareModal = styled.div`
  max-width: 500px;
  width: 90%;
  padding: 40px 32px;
  background: linear-gradient(135deg, rgba(20, 20, 30, 0.95) 0%, rgba(10, 10, 20, 0.98) 100%);
  border-radius: 20px;
  border: 2px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  text-align: center;

  ${mq.mobile} {
    padding: 32px 24px;
  }
`;

export const ScreenShareTitle = styled.h2`
  margin: 0 0 20px 0;
  color: #fff;
  font-family: "SuseongHyejeong", serif;
  font-size: 28px;
  font-weight: 400;
  line-height: 1.3;
  letter-spacing: -0.5px;

  ${mq.mobile} {
    font-size: 24px;
  }
`;

export const ScreenShareDescription = styled.p`
  margin: 0 0 32px 0;
  color: rgba(255, 255, 255, 0.85);
  font-family: "AtoZFont", sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.6;
  letter-spacing: -0.3px;

  strong {
    color: #ffd700;
    font-weight: 700;
  }

  ${mq.mobile} {
    font-size: 14px;
    margin-bottom: 28px;
  }
`;

export const ScreenShareButtons = styled.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
`;
