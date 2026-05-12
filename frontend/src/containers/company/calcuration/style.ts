import styled from "@emotion/styled";
import { mq } from "@/styles/media";

export const Section = styled.section`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 44px;
`;

export const Title = styled.h1`
  margin: 0;
  color: var(--color-text);
  font-family: "AtoZFont", sans-serif;
  font-size: 48px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -1.5px;
`;

export const Layout = styled.div`
  width: 100%;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 72px;

  ${mq.desktop} {
    gap: 40px;
  }

  ${mq.mobile} {
    flex-direction: column;
    gap: 32px;
  }
`;

export const FormPanel = styled.div`
  width: min(584px, 100%);
  display: flex;
  flex-direction: column;
  gap: 38px;
`;

export const FieldBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const FieldLabel = styled.label`
  color: var(--color-text);
  font-family: "AtoZFont", sans-serif;
  font-size: 24px;
  font-weight: 600;
  line-height: 1;
`;

export const VisualPanel = styled.div`
  position: relative;
  width: 348px;
  height: 527px;
  flex-shrink: 0;

  ${mq.mobile} {
    width: min(348px, 100%);
    height: 420px;
    align-self: center;
  }
`;


export const VisualImage = styled.img`
  position: absolute;
  left: 0;
  bottom: 0;
  width: 348px;
  height: 527px;
  object-fit: cover;

  ${mq.mobile} {
    width: min(348px, 100%);
    height: auto;
    max-height: 420px;
  }
`;
