import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.92);
  z-index: 9999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: auto;
`;

export const Circle = styled.div`
  width: 360px;
  height: 360px;
  border-radius: 50%;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  pointer-events: none;
`;

export const LottieWrap = styled.div`
  width: 310px;
  height: 310px;
  flex-shrink: 0;
`;

const dotBlink = keyframes`
  0%, 20% { content: "."; }
  40% { content: ".."; }
  60%, 100% { content: "..."; }
`;

export const LoadingText = styled.p`
  margin: 20px 0 0;
  color: #fff;
  font-family: "SuseongHyejeong", serif;
  font-size: 22px;
  font-weight: 400;
  letter-spacing: 2px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);

  &::after {
    content: "...";
    animation: ${dotBlink} 1.2s steps(1) infinite;
  }
`;

const blurReveal = keyframes`
  from {
    filter: blur(12px);
    opacity: 0.5;
  }
  to {
    filter: blur(0px);
    opacity: 1;
  }
`;

export const PageReveal = styled.div`
  width: 100%;
  animation: ${blurReveal} 0.2s ease-out forwards;
`;
