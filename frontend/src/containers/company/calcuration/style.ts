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

export const ScorePanel = styled.div`
  width: 348px;
  height: 527px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 28px;
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  border: 1px solid rgba(15, 23, 38, 0.08);
  box-shadow: var(--shadow-md);
  flex-shrink: 0;
  padding: 32px;

  ${mq.mobile} {
    width: min(348px, 100%);
    height: auto;
    min-height: 320px;
  }
`;

export const ScoreNumber = styled.div<{ $tone: "success" | "warning" | "danger" }>`
  font-family: "AtoZFont", sans-serif;
  font-size: 80px;
  font-weight: 700;
  line-height: 1;
  color: ${({ $tone }) =>
    $tone === "success" ? "var(--green-dark, #2f855a)"
    : $tone === "warning" ? "var(--warning-dark, #b7791f)"
    : "var(--danger-dark, #c53030)"};
`;

export const ScoreLabel = styled.div<{ $tone: "success" | "warning" | "danger" }>`
  font-family: "AtoZFont", sans-serif;
  font-size: 22px;
  font-weight: 600;
  color: ${({ $tone }) =>
    $tone === "success" ? "var(--green-dark, #2f855a)"
    : $tone === "warning" ? "var(--warning-dark, #b7791f)"
    : "var(--danger-dark, #c53030)"};
`;

export const ScoreBreakdown = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const BreakdownRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: var(--color-text);
  opacity: 0.8;
`;

export const BreakdownLabel = styled.span`
  font-family: "AtoZFont", sans-serif;
`;

export const BreakdownValue = styled.span`
  font-weight: 600;
`;
