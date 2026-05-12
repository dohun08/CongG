import styled from "@emotion/styled";
import { mq } from "@/styles/media";

const cardBase = `
  border-radius: 22px;
  border: 1px solid rgba(15, 23, 38, 0.08);
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 14px 36px rgba(11, 20, 33, 0.07);
  padding: 32px;
`;

export const ContentGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: 1.18fr 0.82fr;
  gap: 24px;

  ${mq.desktop} {
    grid-template-columns: 1fr;
  }
`;

export const ChartCard = styled.article`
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

export const TrendBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  background: rgba(91, 111, 230, 0.1);
  color: #5b6fe6;
  font-family: "AtoZFont", sans-serif;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
`;

export const ChartBox = styled.div`
  width: 100%;
  height: 330px;
  border-radius: 18px;
  background: linear-gradient(180deg, rgba(91, 111, 230, 0.05) 0%, rgba(255, 255, 255, 0) 100%);
  overflow: hidden;
`;

export const ChartFooter = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  color: var(--color-text-muted);
  font-family: "AtoZFont", sans-serif;
  font-size: 12px;
  font-weight: 500;
`;