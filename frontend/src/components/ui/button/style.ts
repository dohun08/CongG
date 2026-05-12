import styled from "@emotion/styled";

type Variant = "cancel" | "confirm" | "delete";

interface ContainerProps {
  $variant: Variant;
  $width?: string;
  $height?: string;
  $disabled?: boolean;
}

const variantStyles = {
  cancel: {
    bg: "var(--blue-light)",
    color: "var(--blue-dark)",
    border: "var(--blue-light-hover)",
    hoverBg: "var(--blue-light-hover)",
    activeBg: "var(--blue-light-active)",
  },
  confirm: {
    bg: "var(--blue-normal)",
    color: "var(--color-primary-contrast)",
    border: "var(--blue-normal)",
    hoverBg: "var(--blue-normal-hover)",
    activeBg: "var(--blue-normal-active)",
  },
  delete: {
    bg: "var(--color-danger)",
    color: "var(--color-primary-contrast)",
    border: "var(--color-danger)",
    hoverBg: "var(--color-danger-hover)",
    activeBg: "var(--color-danger-active)",
  },
} as const;

export const Container = styled.button<ContainerProps>`
  width: ${(props) => props.$width ?? "120px"};
  min-width: 96px;
  height: ${(props) => props.$height ?? "44px"};
  padding: 0 var(--space-4);
  border: 1px solid ${(props) => variantStyles[props.$variant].border};
  border-radius: var(--radius-md);
  background: ${(props) => variantStyles[props.$variant].bg};
  color: ${(props) => variantStyles[props.$variant].color};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background var(--transition-fast), transform var(--transition-fast),
    box-shadow var(--transition-fast), opacity var(--transition-fast);
  box-shadow: var(--shadow-sm);
  user-select: none;

  &:hover {
    background: ${(props) => variantStyles[props.$variant].hoverBg};
  }

  &:active {
    background: ${(props) => variantStyles[props.$variant].activeBg};
    transform: translateY(1px);
  }

  &:focus-visible {
    outline: 3px solid color-mix(in srgb, var(--color-focus) 45%, white 55%);
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.65;
    box-shadow: none;
    transform: none;
  }
`;

export const Name = styled.span`
  font-family: inherit;
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
  letter-spacing: -0.2px;
  line-height: 1;
`;
