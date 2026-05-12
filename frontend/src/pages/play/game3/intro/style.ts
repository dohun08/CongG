import styled from "@emotion/styled";
import { mq } from "@/styles/media";

const INTRO_SCROLL_WIDTH = 400;

export const Wrap = styled.section<{ $backgroundSrc: string }>`
  width: 100%;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background-image: url(${(props) => props.$backgroundSrc});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  padding: 36px 32px;
`;

export const ModalLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 2;
  background: rgba(0, 0, 0, 0.5);
  display: grid;
  place-items: center;
  padding: 24px;
`;

export const ScrollWrapper = styled.div`
  position: relative;
  width: ${INTRO_SCROLL_WIDTH}px;

  ${mq.mobile} {
    width: min(88vw, ${INTRO_SCROLL_WIDTH}px);
  }
`;

export const ScrollImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
`;

export const ScrollContent = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 15px;
  padding: 82px 40px 76px;
  text-align: center;

  ${mq.mobile} {
    gap: 11px;
    padding: 68px 24px 60px;
  }
`;

export const Title = styled.h1`
  margin: 0;
  color: #111;
  font-family: "SuseongHyejeong", serif;
  font-size: clamp(22px, 2.1vw, 34px);
  font-weight: 400;
  line-height: 1;
  letter-spacing: -1.5px;
`;

export const Description = styled.p`
  margin: 0;
  color: #111;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(12px, 0.9vw, 18px);
  font-weight: 600;
  line-height: 1.55;
  letter-spacing: -1px;
`;
