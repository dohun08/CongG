import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";

const stampDrop = keyframes`
  0%   { transform: translateY(-60px) scale(1.25); opacity: 0.85; }
  60%  { transform: translateY(6px) scale(0.94); opacity: 1; }
  80%  { transform: translateY(-3px) scale(1.03); }
  100% { transform: translateY(0) scale(1); opacity: 1; }
`;

const rippleExpand = keyframes`
  0%   { transform: scale(0.85); opacity: 0.6; }
  100% { transform: scale(2.4); opacity: 0; }
`;

const mistPuff = keyframes`
  0%   { transform: translate(-50%, -50%) scale(0.1); opacity: 0; }
  25%  { opacity: 0.65; }
  70%  { opacity: 0.4; }
  100% { transform: translate(-50%, -50%) scale(1.05); opacity: 0; }
`;

const overlayFadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

export const Overlay = styled.div`
  position: absolute;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.5);
  pointer-events: none;
  animation: ${overlayFadeIn} 200ms ease-out forwards;
`;

export const StampWrap = styled.div`
  position: relative;
  width: clamp(260px, 28vw, 480px);
  aspect-ratio: 1;
`;

export const MistPuff = styled.div<{
  $delay: number;
  $size: string;
  $left: string;
  $top: string;
  $result: "clear" | "fail";
}>`
  position: absolute;
  left: ${(p) => p.$left};
  top: ${(p) => p.$top};
  width: ${(p) => p.$size};
  aspect-ratio: 1.4 / 1;
  border-radius: 55% 45% 50% 48% / 48% 52% 46% 54%;
  background: ${(p) =>
    p.$result === "clear"
      ? `radial-gradient(ellipse at 44% 46%, rgba(148, 214, 90, 0.72) 0%, rgba(110, 190, 55, 0.42) 38%, transparent 66%)`
      : `radial-gradient(ellipse at 44% 46%, rgba(220, 90, 70, 0.72) 0%, rgba(195, 65, 50, 0.42) 38%, transparent 66%)`};
  filter: blur(11px);
  opacity: 0;
  pointer-events: none;
  z-index: 1;
  animation: ${mistPuff} 750ms ease-out ${(p) => p.$delay}ms both;
`;

export const StampImage = styled.img`
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  object-fit: contain;
  animation: ${stampDrop} 300ms cubic-bezier(0.22, 0.7, 0.2, 1) forwards;
`;

export const StampRipple = styled.div<{ $delay: number; $result: "clear" | "fail" }>`
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  border: 3px solid ${(p) =>
    p.$result === "clear"
      ? "rgba(80, 160, 30, 0.55)"
      : "rgba(190, 50, 30, 0.55)"};
  opacity: 0;
  animation: ${rippleExpand} 580ms ease-out ${(props) => props.$delay}ms forwards;
`;
