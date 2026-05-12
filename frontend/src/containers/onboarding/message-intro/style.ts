import styled from "@emotion/styled";

const fadeIn = `
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const zombieFloat = `
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
`;

export const HeroMessageSection = styled.section`
  padding: var(--space-12) var(--space-8);
`;

export const HeroMessageText = styled.p`
  width: min(100%, 1200px);
  margin: 0 auto;
  color: var(--color-text);
  font-family: "SuseongHyejeong", var(--font-family-heading);
  font-size: 28px;
  font-weight: var(--font-weight-regular);
  letter-spacing: -1px;
  line-height: 1.1;
  text-align: center;
  word-break: keep-all;
  overflow-wrap: break-word;
  animation: ${fadeIn} 700ms ease 120ms both;
`;

export const IntroSection = styled.section`
  padding: 150px var(--space-8) var(--space-8);
`;

export const IntroInner = styled.div`
  width: min(100%, 1200px);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: var(--space-8);
  align-items: center;
  animation: ${fadeIn} 700ms ease 220ms both;
`;

export const IntroCopy = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
`;

export const IntroTitle = styled.h2`
  font-family: var(--font-family-base);
  font-size: 30px;
  font-weight: var(--font-weight-semibold);
  letter-spacing: -1px;
  line-height: 1;
  color: var(--color-text);
`;

export const IntroText = styled.p`
  margin: 0;
  max-width: 900px;
  font-family: var(--font-family-base);
  font-size: 24px;
  font-weight: var(--font-weight-regular);
  letter-spacing: -1px;
  line-height: 1.45;
  color: var(--color-text);
  word-break: keep-all;
  overflow-wrap: break-word;
`;

export const IntroZombie = styled.img`
  width: 100%;
  justify-self: end;
  object-fit: contain;
  animation: ${zombieFloat} 2800ms ease-in-out infinite;
`;