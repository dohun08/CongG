import * as S from "./style";
import { COMPANY_SEARCH_PLACEHOLDER } from "@/constants/company";

interface CompanySearchSectionContainerProps {
  searchValue: string;
  onSearchValueChange: (value: string) => void;
  onSubmitSearch: () => void;
}

export default function CompanySearchSectionContainer({
  searchValue,
  onSearchValueChange,
  onSubmitSearch,
}: CompanySearchSectionContainerProps) {
  return (
    <S.SearchSection>
      <S.SearchRow>
        <S.SearchInputWrap>
          <S.SearchInput
            type="text"
            aria-label="기업 검색"
            placeholder={COMPANY_SEARCH_PLACEHOLDER}
            value={searchValue}
            onChange={(event) => onSearchValueChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                onSubmitSearch();
              }
            }}
          />
          <S.SearchButton type="button" onClick={onSubmitSearch} aria-label="검색">
            <S.SearchIcon src="/icons/search.svg" alt="" aria-hidden="true" />
          </S.SearchButton>
        </S.SearchInputWrap>
      </S.SearchRow>
    </S.SearchSection>
  );
}
