import styled from "@emotion/styled";

const fadeUp = `
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const Footer = styled.footer`
  margin: 0;
  background: var(--color-footer-bg);
  min-height: 214px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const FooterInner = styled.div`
  width: min(100%, 1200px);
  padding: var(--space-6) var(--space-8);
  display: flex;
  align-items: center;
  justify-content: space-between;
  animation: ${fadeUp} 520ms ease both;
`;

export const BrandArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
`;

export const FooterBrand = styled.h4`
  font-family: var(--font-family-base);
  font-size: 24px;
  font-weight: var(--font-weight-semibold);
  letter-spacing: -1px;
  color: var(--color-footer-text);
`;

export const FooterText = styled.p`
  font-family: var(--font-family-base);
  font-size: 15px;
  font-weight: 500;
  line-height: 1.35;
  color: var(--color-footer-text);
  white-space: pre-line;
`;

export const GithubIcon = styled.img`
  width: 54px;
  height: 54px;
  transition: transform var(--transition-normal), filter var(--transition-normal);

  &:hover {
    transform: translateY(-2px) rotate(-8deg) scale(1.04);
    filter: brightness(1.08);
  }
`;