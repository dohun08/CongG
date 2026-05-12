import styled from "@emotion/styled";

export const Root = styled.div`
  min-height: 100vh;
  background: var(--color-bg);
`;

export const HeaderArea = styled.div`
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--color-surface);
`;

export const BodyArea = styled.main`
  width: 100%;
  margin: 0;
  padding: 0;
`;
