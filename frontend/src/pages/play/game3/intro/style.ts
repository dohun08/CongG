import styled from "@emotion/styled";
import { mq } from "@/styles/media";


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
  width: 100%;
  max-width: 850px;
  min-height: 800px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;

  ${mq.mobile} {
    max-width: 90vw;
    min-height: 500px;
  }
`;

export const ScrollImage = styled.img`
  position: absolute;
  width: 100%;
  height: 100%;
  display: block;
  z-index: 1;
  pointer-events: none;
  object-fit: contain;
`;

export const ScrollContent = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 620px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 100px 50px;
  text-align: center;

  ${mq.mobile} {
    padding: 60px 30px;
    gap: 12px;
    max-width: 70%;
  }
`;

export const DescriptionImage = styled.img`
  width: 100%;
  max-width: 520px;
  height: auto;
  border-radius: 8px;
  display: block;
  object-fit: cover;

  ${mq.mobile} {
    max-width: 100%;
    border-radius: 6px;
  }
`;

export const Title = styled.h1`
  margin: 0;
  color: #111;
  font-family: "SuseongHyejeong", serif;
  font-size: clamp(22px, 2.8vw, 46px);
  font-weight: 400;
  line-height: 1;
  letter-spacing: -1.5px;
`;

export const Description = styled.p`
  margin: 0;
  color: #111;
  font-family: "AtoZFont", sans-serif;
  font-size: clamp(12px, 1.1vw, 20px);
  font-weight: 600;
  line-height: 1.55;
  letter-spacing: -1px;
`;
