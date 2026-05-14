import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { mq } from "@/styles/media";

const SCROLL_REVEAL_EASING = "cubic-bezier(0.22, 0.7, 0.2, 1)";
const SCROLL_BOTTOM_START_DELAY_MS = 500;
const SCROLL_BOTTOM_DROP_DURATION_MS = 1320;
const CARD_RISE_BASE_DELAY_MS = 160;
const CARD_RISE_STAGGER_MS = 180;
const CARD_RISE_DURATION_MS = 760;
const SCROLL_BOTTOM_FINAL_Y = 100;
const SCROLL_BODY_COLLAPSED_INSET_PERCENT = 92;

export const Wrap = styled.section<{ $backgroundSrc: string }>`
  width: 100%;
  min-height: 100vh;
  height: 100dvh;
  position: relative;
  overflow: hidden;
  background-image: url(${(props) => props.$backgroundSrc});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 18px;

  ${mq.desktop} {
    padding: 20px 16px;
  }
`;

export const Backdrop = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  pointer-events: none;
`;

export const Title = styled.h1`
  position: relative;
  z-index: 2;
  margin: 0;
  color: #fff;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(24px, 2.4vw, 42px);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -1.5px;
`;

export const CardRow = styled.div`
  position: relative;
  z-index: 2;
  width: min(100%, 1960px);
  padding: 0 24px;
  margin-top: clamp(10px, 1.4vh, 24px);
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(12px, 1.4vw, 28px);
  align-items: start;

  ${mq.desktop} {
    width: 100%;
    padding: 0;
    grid-template-columns: 1fr;
    gap: 16px;
    margin-top: 14px;
  }
`;

const cardRise = keyframes`
  from {
    opacity: 0;
    transform: translateY(28px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const bottomReveal = keyframes`
  from {
    transform: translateY(0%);
  }

  92% {
    transform: translateY(${SCROLL_BOTTOM_FINAL_Y}%);
  }

  99% {
    transform: translateY(${SCROLL_BOTTOM_FINAL_Y}%);
  }

  100% {
    transform: translateY(${SCROLL_BOTTOM_FINAL_Y}%);
  }
`;

const contentReveal = keyframes`
  from {
    max-height: 0;
    opacity: 0;
  }

  to {
    max-height: 100%;
    opacity: 1;
  }
`;

const scrollBodyReveal = keyframes`
  from {
    clip-path: inset(0 0 ${SCROLL_BODY_COLLAPSED_INSET_PERCENT}% 0);
  }

  92% {
    clip-path: inset(0 0 0 0);
  }

  99% {
    clip-path: inset(0 0 0 0);
  }

  to {
    clip-path: inset(0 0 0 0);
  }
`;

export const CardColumn = styled.div<{ $index: number }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 36px;
  margin-top: 0;
  opacity: 0;
  cursor: pointer;
  outline: none;
  animation: ${cardRise} ${CARD_RISE_DURATION_MS}ms ease-out ${(props) => CARD_RISE_BASE_DELAY_MS + props.$index * CARD_RISE_STAGGER_MS}ms forwards;

  &:focus-visible {
    filter: drop-shadow(0 0 12px rgba(255, 255, 255, 0.9));
  }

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

export const ScrollCard = styled.article<{ $index: number }>`
  position: relative;
  width: clamp(360px, 30vw, 860px);
  max-width: none;
  border-radius: 24px;
  overflow: visible;
`;

const effectFadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

const EFFECT_FADE_START_MS =
  CARD_RISE_BASE_DELAY_MS + CARD_RISE_DURATION_MS + SCROLL_BOTTOM_START_DELAY_MS + SCROLL_BOTTOM_DROP_DURATION_MS;

export const QuestionButton = styled.button<{ $index: number }>`
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 100;
  width: 56px;
  height: 56px;
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  padding: 0;
  opacity: 0;
  animation: ${effectFadeIn} 600ms ease-out
    ${(props) => EFFECT_FADE_START_MS + props.$index * CARD_RISE_STAGGER_MS}ms forwards;

  &:hover {
    transform: scale(1.2);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
  }

  ${mq.desktop} {
    width: 48px;
    height: 48px;
    top: 8px;
    right: 8px;
  }
`;

export const ScrollUnrollMask = styled.div<{ $index: number }>`
  position: relative;
  width: 100%;
  overflow: hidden;
  clip-path: inset(0 0 ${SCROLL_BODY_COLLAPSED_INSET_PERCENT}% 0);
  animation: ${scrollBodyReveal} ${SCROLL_BOTTOM_DROP_DURATION_MS}ms ${SCROLL_REVEAL_EASING} ${(props) => CARD_RISE_BASE_DELAY_MS + props.$index * CARD_RISE_STAGGER_MS + CARD_RISE_DURATION_MS + SCROLL_BOTTOM_START_DELAY_MS}ms forwards;
`;

export const ScrollImage = styled.img`
  width: 100%;
  display: block;
  height: auto;
`;

export const ScrollBottomReveal = styled.div<{ $index: number }>`
  position: absolute;
  inset: 0;
  width: 100%;
  display: block;
  overflow: visible;
  opacity: 1;
  z-index: 2;
  pointer-events: none;
  animation: ${bottomReveal} ${SCROLL_BOTTOM_DROP_DURATION_MS}ms ${SCROLL_REVEAL_EASING} ${(props) => CARD_RISE_BASE_DELAY_MS + props.$index * CARD_RISE_STAGGER_MS + CARD_RISE_DURATION_MS + SCROLL_BOTTOM_START_DELAY_MS}ms forwards;
`;

export const ScrollBottomImage = styled.img`
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  display: block;
  height: auto;
`;

export const CardContentMask = styled.div<{ $index?: number }>`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 74%;
  height: 60%;
  z-index: 3;
  overflow: hidden;
  max-height: 0;
  opacity: 0;
  animation: ${contentReveal} ${SCROLL_BOTTOM_DROP_DURATION_MS}ms ${SCROLL_REVEAL_EASING} ${(props) => CARD_RISE_BASE_DELAY_MS + (props.$index ?? 0) * CARD_RISE_STAGGER_MS + CARD_RISE_DURATION_MS + SCROLL_BOTTOM_START_DELAY_MS}ms forwards;
`;

export const CardContent = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
`;

export const CardTitle = styled.h2`
  margin: 10px 0 0;
  color: #111;
  font-family: "SuseongHyejeong", serif;
  font-size: clamp(28px, 2.2vw, 56px);
  font-weight: 400;
  line-height: 1;
  letter-spacing: -1.5px;
`;

export const Description = styled.div`
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  p {
    margin: 0;
    color: #121212;
    font-family: "SuseongHyejeong", serif;
    font-size: clamp(14px, 1.1vw, 22px);
    font-weight: 400;
    line-height: 1.08;
    letter-spacing: -1.3px;
    white-space: nowrap;
  }
`;

export const EffectChip = styled.div<{ $index: number }>`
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
  opacity: 0;
  animation: ${effectFadeIn} 600ms ease-out
    ${(props) => EFFECT_FADE_START_MS + props.$index * CARD_RISE_STAGGER_MS}ms forwards;
`;

const stampDrop = keyframes`
  0%   { transform: translateY(-48px) scale(1.2); opacity: 0.9; }
  65%  { transform: translateY(5px) scale(0.95); opacity: 1; }
  80%  { transform: translateY(-2px) scale(1.02); }
  100% { transform: translateY(0) scale(1); opacity: 1; }
`;

const rippleExpand = keyframes`
  0%   { transform: scale(0.85); opacity: 0.65; }
  100% { transform: scale(2.2); opacity: 0; }
`;

export const StampWrap = styled.div`
  position: absolute;
  left: 50%;
  top: 54%;
  transform: translateX(-50%);
  pointer-events: none;
  z-index: 20;
  width: clamp(110px, 9vw, 170px);
  aspect-ratio: 1;
`;

export const StampImage = styled.img`
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  object-fit: contain;
  animation: ${stampDrop} 260ms cubic-bezier(0.22, 0.7, 0.2, 1) forwards;
`;

export const StampRipple = styled.div<{ $delay: number }>`
  position: absolute;
  inset: 10%;
  border-radius: 50%;
  border: 2.5px solid rgba(160, 40, 0, 0.55);
  opacity: 0;
  animation: ${rippleExpand} 550ms ease-out ${(props) => props.$delay}ms forwards;
`;