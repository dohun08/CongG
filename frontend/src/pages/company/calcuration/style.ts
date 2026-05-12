import styled from "@emotion/styled";
import { mq } from "@/styles/media";

export const Page = styled.section`
  width: 100%;
  height: calc(100vh - 64px);
  background: var(--color-surface);
  display: flex;
  justify-content: center;
  overflow: hidden;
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
  height: 100%;
  display: flex;
  flex-direction: column;
`;
