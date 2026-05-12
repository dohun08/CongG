import styled from "@emotion/styled";
import { mq } from "@/styles/media";

export const SearchSection = styled.div`
  width: 100%;
  margin-top: 52px;
`;

export const SearchRow = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;

  ${mq.mobile} {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const SearchInputWrap = styled.div`
  width: 100%;
  height: 58px;
  border-radius: 2px;
  border: 1px solid rgba(15, 23, 38, 0.14);
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 2px 8px rgba(11, 20, 33, 0.04);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px 0 20px;
`;

export const SearchInput = styled.input`
  width: 100%;
  border: 0;
  background: transparent;
  color: var(--color-text);
  font-family: "AtoZFont", sans-serif;
  font-size: 16px;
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

export const SearchButton = styled.button`
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &:hover {
    background: var(--color-bg);
  }
`;

export const SearchIcon = styled.img`
  width: 24px;
  height: 24px;
  flex-shrink: 0;
`;

