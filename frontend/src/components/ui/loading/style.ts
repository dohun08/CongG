import styled from "@emotion/styled";

export const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.78);
  backdrop-filter: blur(3px);
`;

export const Panel = styled.div`
  width: 480px;
  border-radius: 16px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 28px 18px 24px;
`;

export const AnimationBox = styled.div`
  width: 400px;
  height: 400px;

  & > div {
    width: 100%;
    height: 100%;
  }
`;

export const Text = styled.p`
  margin: 0;
  color: var(--color-text);
  font-family: "AtoZFont", sans-serif;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.2;
`;
