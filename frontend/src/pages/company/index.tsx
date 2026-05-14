import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import type { CompanySearchItem } from "@/types/api";
import { useCompanyPopularQuery, useCompanySearchQuery } from "@/services/company";
import {
  CompanyResultSectionContainer,
  CompanySearchSectionContainer,
} from "@/containers/company";
import * as S from "./style.ts";

export default function CompanyPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";
  const [searchValue, setSearchValue] = useState(query);

  useEffect(() => {
    setSearchValue(query);
  }, [query]);

  const { data: searchResults, isLoading: isSearchLoading, isError } = useCompanySearchQuery(query);
  const { data: popularResults } = useCompanyPopularQuery();

  const isLoading = isSearchLoading && Boolean(query);
  const companies: CompanySearchItem[] = query
    ? (searchResults ?? [])
    : (popularResults ?? []);

  const sectionTitle = isLoading
    ? "검색 중..."
    : query
    ? "검색 결과"
    : "실시간 인기기업 TOP 5";

  const handleSubmitSearch = () => {
    const nextQuery = searchValue.trim();
    const nextParams = new URLSearchParams(searchParams);
    if (nextQuery) {
      nextParams.set("q", nextQuery);
    } else {
      nextParams.delete("q");
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleDirectCalculate = () => {
    navigate("/company/calcuration");
  };

  return (
    <S.Page>
      <S.Backdrop aria-hidden="true" />

      <S.Canvas>
        <S.Title>좀비 기업 탐색</S.Title>

        <CompanySearchSectionContainer
          searchValue={searchValue}
          onSearchValueChange={setSearchValue}
          onSubmitSearch={handleSubmitSearch}
        />

        {isError ? (
          <p style={{ color: "var(--color-danger)", textAlign: "center" }}>
            검색 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.
          </p>
        ) : (
          <CompanyResultSectionContainer
            companies={companies}
            searchedKeyword={query}
            sectionTitle={sectionTitle}
            isLoading={isLoading}
            onDirectCalculate={handleDirectCalculate}
          />
        )}
      </S.Canvas>
    </S.Page>
  );
}
