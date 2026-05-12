import styled from "@emotion/styled";
import { mq } from "@/styles/media";

const cardBase = `
  border-radius: 22px;
  border: 1px solid rgba(15, 23, 38, 0.08);
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 14px 36px rgba(11, 20, 33, 0.07);
  padding: 32px;
`;

export const InfoCard = styled.article`
  ${cardBase}
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
`;

export const CardTitle = styled.h3`
  margin: 0;
  color: var(--color-text);
  font-family: "AtoZFont", sans-serif;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.2;
`;

export const CardSubTitle = styled.p`
  margin: 6px 0 0;
  color: var(--color-text-muted);
  font-family: "AtoZFont", sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 1.4;
`;

export const MarginBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  background: rgba(47, 133, 90, 0.1);
  color: #2f855a;
  font-family: "AtoZFont", sans-serif;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
`;

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;

  div {
    border-radius: 16px;
    background: #f8fafc;
    padding: 18px 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  span {
    color: var(--color-text-muted);
    font-family: "AtoZFont", sans-serif;
    font-size: 13px;
    font-weight: 500;
  }

  strong {
    color: var(--color-text);
    font-family: "AtoZFont", sans-serif;
    font-size: 15px;
    font-weight: 600;
    line-height: 1.2;
  }

  ${mq.desktop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${mq.mobile} {
    grid-template-columns: 1fr;
  }
`;