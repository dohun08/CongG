import styled from "@emotion/styled";

interface FrameProps {
  $height?: string;
}

export const Frame = styled.div<FrameProps>`
  width: 100%;
  height: ${(props) => props.$height ?? "58px"};
  border-radius: 2px;
  border: 1px solid rgba(15, 23, 38, 0.14);
  background: var(--color-surface);
  display: flex;
  align-items: center;
  padding: 0 20px;
  box-shadow: 0 2px 8px rgba(11, 20, 33, 0.04);
`;

export const Control = styled.input`
  width: 100%;
  border: 0;
  background: transparent;
  color: var(--color-text);
  font-family: "AtoZFont", sans-serif;
  font-size: 20px;
  font-weight: 400;
  line-height: 1.2;
  letter-spacing: 0;

  &::placeholder {
    color: var(--color-text-subtle);
    opacity: 1;
  }

  &:focus {
    outline: none;
  }
`;