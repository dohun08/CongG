import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { mq } from "@/styles/media";

const riceParticleFall = (dx: number, dy: number, rot: number) => keyframes`
  0%   { transform: translate(0px, 0px) rotate(0deg) scale(1); opacity: 1; }
  100% { transform: translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(0.4); opacity: 0; }
`;

export const RiceParticle = styled.img<{
  $x: number; $y: number;
  $dx: number; $dy: number; $rot: number; $delay: number;
}>`
  position: absolute;
  left: ${p => p.$x}px;
  top: ${p => p.$y}px;
  width: clamp(14px, 1.8vw, 22px);
  height: auto;
  pointer-events: none;
  z-index: 15;
  transform-origin: center;
  animation: ${p => riceParticleFall(p.$dx, p.$dy, p.$rot)} 620ms ease-in ${p => p.$delay}ms both;
`;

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
`;

export const TimerText = styled.p`
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 4;
  margin: 0;
  color: var(--color-primary);
  font-family: "SuseongHyejeong", serif;
  font-size: clamp(28px, 3vw, 60px);
  font-weight: 400;
  line-height: 1.6;
  letter-spacing: -1px;
  text-align: center;

  ${mq.mobile} {
    font-size: clamp(22px, 6vw, 38px);
  }
`;

export const RiceImage = styled.img`
  position: absolute;
  top: clamp(12px, 2.6vw, 29px);
  right: clamp(16px, 10vw, 315px);
  width: clamp(260px, 40vw, 779px);
  height: auto;
  z-index: 2;
  pointer-events: none;

  ${mq.mobile} {
    right: 8vw;
    width: min(70vw, 520px);
  }
`;

export const Panels = styled.div`
  position: absolute;
  left: 50%;
  bottom: clamp(60px, 7vh, 90px);
  transform: translateX(-50%);
  width: min(92vw, 1475px);
  display: flex;
  flex-direction: column;
  gap: 22px;
  z-index: 3;

  ${mq.mobile} {
    bottom: 32px;
    gap: 12px;
  }
`;

export const ControlPanel = styled.div`
  position: relative;
  min-height: 160px;
  padding: 20px 34px 26px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.45);
  backdrop-filter: blur(14px);
  box-shadow:
    0 14px 28px rgba(0, 0, 0, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 0.5);
  overflow: visible;

  ${mq.mobile} {
    min-height: 132px;
    padding: 16px 18px 20px;
  }
`;

export const HintText = styled.p`
  margin: 0 0 18px;
  color: #cbcbcb;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(14px, 1.2vw, 24px);
  font-weight: 600;
  line-height: 1.2;

  ${mq.mobile} {
    margin-bottom: 14px;
  }
`;

export const SliderTrack = styled.div`
  position: relative;
  height: 77px;
  padding: 5px;
  border-radius: 12px;
  border: 4px solid #80654a;
  background: linear-gradient(90deg, #e0af5d 0%, #ffe1b0 100%);
  overflow: hidden;

  ${mq.mobile} {
    height: 58px;
    padding: 4px;
  }
`;

export const SliderFill = styled.div<{ $widthPercent: number; $leftPercent?: number }>`
  position: absolute;
  top: 5px;
  bottom: 5px;
  left: ${(props) => `${props.$leftPercent ?? 0}%`};
  width: ${(props) => `${props.$widthPercent}%`};
  border-radius: 8px;
  background: linear-gradient(90deg, #b0e05d 0%, #d9ffb0 100%);
  transition: background 0.15s;

  ${mq.mobile} {
    top: 4px;
    bottom: 4px;
  }
`;

export const DoteRice = styled.img<{ $leftPercent: number }>`
  position: absolute;
  top: 50%;
  left: ${(props) => `${props.$leftPercent}%`};
  transform: translate(-50%, -50%);
  width: clamp(72px, 8vw, 108px);
  height: auto;
  pointer-events: none;
`;

export const SliderPointer = styled.div<{ $leftPercent: number }>`
  position: absolute;
  top: -40px;
  left: ${(props) => `${props.$leftPercent}%`};
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 28px solid transparent;
  border-right: 28px solid transparent;
  border-bottom: 40px solid #80654a;
  filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.2));
  pointer-events: none;

  ${mq.mobile} {
    top: -32px;
    border-left: 22px solid transparent;
    border-right: 22px solid transparent;
    border-bottom: 32px solid #80654a;
  }
`;

export const GaugePanel = styled.div`
  padding: 14px 30px 22px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.45);
  backdrop-filter: blur(14px);
  box-shadow:
    0 14px 28px rgba(0, 0, 0, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 0.5);
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${mq.mobile} {
    padding: 12px 18px 18px;
    gap: 12px;
  }
`;

export const GaugeHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

export const GaugeLabel = styled.p`
  margin: 0;
  color: #111;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(14px, 1.2vw, 24px);
  font-weight: 600;
  line-height: 1.2;
`;

export const GaugeValue = styled.p`
  margin: 0;
  color: #111;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(14px, 1.2vw, 24px);
  font-weight: 600;
  line-height: 1.2;
`;

export const GaugeTrack = styled.div`
  width: 100%;
  height: 31px;
  border-radius: 60px;
  background: rgba(199, 190, 184, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.45);
  backdrop-filter: blur(8px);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.5),
    inset 0 -1px 0 rgba(0, 0, 0, 0.08);
  overflow: hidden;
`;

export const GaugeFill = styled.div<{ $widthPercent: number }>`
  width: ${(props) => `${props.$widthPercent}%`};
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(
    90deg,
    var(--color-gauge-start) 0%,
    var(--color-gauge-end) 100%
  );
`;
