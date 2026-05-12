import styled from "@emotion/styled";
import { mq } from "@/styles/media";
import { Link } from "react-router-dom";

export const HeaderRoot = styled.header`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 64px;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
`;

export const Nav = styled.nav`
  width: min(100%, 1100px);
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 var(--space-8);
`;

export const NavList = styled.ul`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 64px;
  margin: 0;
  padding: 0;
  list-style: none;

  ${mq.desktop} {
    gap: var(--space-8);
  }

  ${mq.mobile} {
    width: 100%;
    justify-content: space-between;
    gap: var(--space-4);
  }
`;

export const NavItem = styled.li``;

export const NavLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: var(--color-text);
  font-family: var(--font-family-base);
  font-size: 16px;
  font-weight: var(--font-weight-semibold);
  letter-spacing: -1px;
  line-height: 1;
  text-decoration: none;
  transition: color var(--transition-fast);

  &:hover {
    color: var(--color-primary);
  }

  &:hover img {
    filter: invert(20%) sepia(26%) saturate(1228%) hue-rotate(176deg)
      brightness(94%) contrast(95%);
  }

  ${mq.desktop} {
    font-size: 20px;
  }

  ${mq.mobile} {
    font-size: 16px;
    letter-spacing: -0.5px;
    gap: 8px;
  }
`;

export const Icon = styled.img<{ size: number }>`
  display: block;
  width: ${(props) => props.size}px;
  height: ${(props) => props.size}px;
  object-fit: contain;
  transition: filter var(--transition-fast);

  ${mq.mobile} {
    width: ${(props) => Math.max(20, props.size - 10)}px;
    height: ${(props) => Math.max(20, props.size - 10)}px;
  }
`;
