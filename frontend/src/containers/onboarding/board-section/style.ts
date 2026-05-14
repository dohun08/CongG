import styled from "@emotion/styled";

const fadeUp = `
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const drift = `
  0%,
  100% {
    transform: scale(1.02) translateX(0);
  }
  50% {
    transform: scale(1.05) translateX(-8px);
  }
`;

export const BackgroundSection = styled.section`
  position: relative;
  margin: var(--space-10) 0 0;
  min-height: 700px;
  overflow: hidden;
`;

export const BoardsWrap = styled.section`
  position: absolute;
  left: 50%;
  top: 64px;
  transform: translateX(-50%);
  z-index: 3;
  width: calc(100% - 64px);
  max-width: 1200px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-8);
  animation: ${fadeUp} 680ms ease 80ms both;
`;

export const Column = styled.article`
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
`;

export const SectionTitle = styled.h3`
  font-family: var(--font-family-base);
  font-size: 30px;
  font-weight: var(--font-weight-semibold);
  letter-spacing: -1px;
  line-height: 1;
  color: var(--blue-dark);
  margin-bottom: var(--space-2);
`;

export const LeaderboardWrap = styled.div`
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(62, 120, 197, 0.2);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  box-shadow: 0 4px 16px rgba(30, 58, 95, 0.08);
  min-height: 500px;
  display: flex;
  flex-direction: column;
`;

export const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 100px 1fr 120px;
  align-items: center;
  padding: var(--space-3) var(--space-4);
  border-bottom: 2px solid var(--blue-light);
  margin-bottom: var(--space-3);
`;

export const HeaderCell = styled.div`
  font-family: var(--font-family-base);
  font-size: 16px;
  font-weight: var(--font-weight-semibold);
  letter-spacing: -0.5px;
  color: var(--blue-dark);
  text-align: center;
`;

export const RankRow = styled.div`
  display: grid;
  grid-template-columns: 100px 1fr 120px;
  align-items: center;
  padding: var(--space-5);
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.6);
  margin-bottom: var(--space-3);
  transition: background var(--transition-fast);
  min-height: 70px;

  &:last-of-type {
    margin-bottom: 0;
  }
`;

export const RankCell = styled.span`
  font-family: var(--font-family-base);
  font-size: 20px;
  font-weight: var(--font-weight-medium);
  letter-spacing: -0.5px;
  line-height: 1;
  color: var(--blue-dark);
  text-align: center;
`;

export const EmptyText = styled.p`
  font-family: var(--font-family-base);
  font-size: 16px;
  color: var(--blue-dark);
  opacity: 0.5;
  padding: var(--space-8) 0;
  text-align: center;
`;

export const BackgroundImage = styled.img`
  position: relative;
  z-index: 0;
  width: 100%;
  height: 700px;
  object-fit: cover;
  display: block;
  opacity: 0.2;
  animation: ${drift} 14000ms ease-in-out infinite;
`;

export const BackgroundGradient = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 1) 0%,
    rgba(255, 255, 255, 0.9) 35%,
    rgba(255, 255, 255, 0.6) 75%,
    rgba(255, 255, 255, 0.2) 100%
  );
`;
