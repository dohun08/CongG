import styled from "@emotion/styled";

const fadeUp = `
  from {
    opacity: 0;
    transform: translateY(24px);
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
  min-height: 980px;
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
  position: relative;
  width: fit-content;
  padding-left: 18px;
  font-family: var(--font-family-base);
  font-size: 30px;
  font-weight: var(--font-weight-semibold);
  letter-spacing: -1px;
  line-height: 1;
  color: var(--color-text);
  animation: ${fadeUp} 520ms ease both;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    top: 50%;
    width: 6px;
    height: 1em;
    transform: translateY(-50%);
    border-radius: 999px;
    background: rgba(183, 121, 31, 0.42);
    box-shadow: none;
  }
`;

export const StoryCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
`;

export const RankingBoard = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
`;

export const RankRow = styled.div<{ $delay?: number }>`
  display: grid;
  grid-template-columns: 80px 1fr 120px;
  align-items: center;
  height: 105px;
  border: 1px solid var(--color-text);
  border-radius: 2px;
  background: var(--color-surface);
  padding: 0 var(--space-6);
  opacity: 0;
  animation: ${fadeUp} 520ms ease both;
  animation-delay: ${(props) => props.$delay ?? 0}ms;

  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-sm);
  }
`;

export const RankText = styled.span`
  font-family: var(--font-family-base);
  font-size: 24px;
  font-weight: var(--font-weight-semibold);
  letter-spacing: -1px;
  line-height: 1;
  color: var(--color-text);
`;

export const BackgroundImage = styled.img`
  position: relative;
  z-index: 0;
  width: 100%;
  height: 980px;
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