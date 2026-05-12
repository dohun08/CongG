import styled from "@emotion/styled";
import { mq } from "@/styles/media";

export const Page = styled.section`
  width: 100%;
  min-height: calc(100vh - 64px);
  position: relative;
  overflow: hidden;
  background: #f8f9fa;
  display: flex;
  justify-content: center;
  padding: 72px 24px 80px;

  ${mq.desktop} {
    padding: 48px 20px 56px;
  }

  ${mq.mobile} {
    padding: 32px 16px 40px;
  }
`;

export const Canvas = styled.div`
  width: min(100%, 1200px);
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-top: 60px;
`;

export const Backdrop = styled.div`
  position: absolute;
  left: 50%;
  top: 0;
  width: min(100%, 1920px);
  height: 348px;
  transform: translateX(-50%);
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
  background: linear-gradient(
      0deg,
      #f8f9fa 0%,
      rgba(248, 249, 250, 0.72) 62%,
      rgba(248, 249, 250, 0.38) 84%,
      rgba(248, 249, 250, 0) 100%
    ),
    url("/assets/onboarding2.svg") lightgray 50% / cover no-repeat;
`;

export const Title = styled.h1`
  margin: 0;
  color: var(--color-text);
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(20px, 4.1vw, 34px);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
`;
