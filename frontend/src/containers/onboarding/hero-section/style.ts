import styled from "@emotion/styled";

const fadeInUp = `
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const pulseFloat = `
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-4px);
  }
`;

export const HeroSection = styled.section`
  position: relative;
  min-height: 620px;
  overflow: hidden;
`;

export const HeroSlides = styled.div`
  position: absolute;
  inset: 0;
`;

export const HeroSlide = styled.img<{ $active: boolean }>`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: ${(props) => (props.$active ? 1 : 0)};
  transform: scale(${(props) => (props.$active ? 1 : 1.02)});
  transition: opacity 420ms ease, transform 1200ms ease;
`;

export const HeroOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(30, 58, 95, 1) 0%,
    rgba(37, 71, 117, 0.78) 37%,
    rgba(62, 120, 197, 0) 100%
  );
`;

export const HeroInner = styled.div`
  position: relative;
  z-index: 2;
  max-width: 860px;
  padding: 150px 100px;
  color: var(--color-primary-contrast);
`;

export const HeroCopy = styled.div`
  animation: ${fadeInUp} 520ms ease both;
`;

export const HeroTitle = styled.h1`
  font-family: var(--font-family-base);
  font-size: 48px;
  font-weight: var(--font-weight-semibold);
  letter-spacing: -1.5px;
  line-height: 1;
  color: var(--color-primary-contrast);
`;

export const HeroDescription = styled.p`
  margin-top: var(--space-8);
  font-family: var(--font-family-base);
  font-size: 24px;
  font-weight: var(--font-weight-regular);
  letter-spacing: -1px;
  line-height: 1.35;
  color: var(--color-primary-contrast);
  white-space: pre-line;
  word-break: keep-all;
  overflow-wrap: break-word;
`;

export const HeroActions = styled.div`
  margin-top: var(--space-8);
`;

export const SlideDots = styled.div`
  margin-top: var(--space-5);
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
`;

export const Dot = styled.button<{ $active: boolean }>`
  width: ${(props) => (props.$active ? 24 : 10)}px;
  height: 10px;
  border-radius: var(--radius-full);
  border: none;
  background: ${(props) =>
    props.$active ? "var(--color-primary-contrast)" : "rgba(255, 255, 255, 0.5)"};
  transition: width var(--transition-fast), background var(--transition-fast);

  &:hover {
    background: var(--color-primary-contrast);
  }
`;

export const StartButton = styled.button`
  min-width: 129px;
  height: 40px;
  padding: 0 var(--space-6);
  border-radius: 6px;
  border: 1px solid var(--blue-normal);
  background: var(--color-primary-contrast);
  color: var(--blue-normal);
  font-family: var(--font-family-base);
  font-size: 18px;
  font-weight: var(--font-weight-semibold);
  line-height: 1;
  transition: background var(--transition-fast), color var(--transition-fast),
    transform var(--transition-fast);

  &:hover {
    background: var(--blue-normal);
    color: var(--color-primary-contrast);
  }

  &:active {
    transform: translateY(1px);
  }
`;

export const OverlayCardArea = styled.div`
  position: absolute;
  left: 50%;
  bottom: 76px;
  transform: translateX(-50%);
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
`;

export const OverlayCards = styled.div`
  display: flex;
  align-items: center;
  gap: 28px;
`;

export const OverlayCard = styled.button<{ $active: boolean }>`
  position: relative;
  width: 215px;
  height: 82px;
  padding: 0;
  border-radius: 20px;
  overflow: hidden;
  border: ${(props) =>
    props.$active
      ? "3px solid var(--color-primary-contrast)"
      : "0 solid transparent"};
  background: transparent;
  transform: translateY(${(props) => (props.$active ? "-12px" : "10px")});
  box-shadow: ${(props) =>
    props.$active
      ? "0 10px 24px rgba(11, 20, 33, 0.35)"
      : "0 4px 12px rgba(11, 20, 33, 0.2)"};
  transition: transform var(--transition-normal), box-shadow var(--transition-normal),
    border-color var(--transition-fast);

  &:hover {
    transform: translateY(${(props) => (props.$active ? "-14px" : "6px")}) scale(1.02);
  }
`;

export const OverlayCardImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

export const OverlayDim = styled.span<{ $active: boolean }>`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, ${(props) => (props.$active ? 0 : 0.45)});
  transition: background var(--transition-normal);
`;

export const OverlayLabel = styled.span<{ $active: boolean }>`
  position: absolute;
  left: 24px;
  top: 50%;
  transform: translateY(-50%);
  opacity: ${(props) => (props.$active ? 0 : 1)};
  color: var(--color-primary-contrast);
  font-family: var(--font-family-base);
  font-size: 20px;
  font-weight: var(--font-weight-semibold);
  line-height: 1;
  transition: opacity var(--transition-normal);
`;

export const ActiveGlow = styled.span<{ $active: boolean }>`
  position: absolute;
  inset: -2px;
  border-radius: 20px;
  pointer-events: none;
  box-shadow: ${(props) =>
    props.$active ? "0 0 0 1px rgba(255, 255, 255, 0.4), 0 0 24px rgba(255, 255, 255, 0.3)" : "none"};
  opacity: ${(props) => (props.$active ? 1 : 0)};
  animation: ${pulseFloat} 1800ms ease-in-out infinite;
`;