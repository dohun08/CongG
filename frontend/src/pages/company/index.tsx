import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { COMPANY_CARDS, COMPANY_POPULAR_CARDS } from "@/constants/company";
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

  const searchedCompanies = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) {
      return COMPANY_POPULAR_CARDS;
    }

    return COMPANY_CARDS.filter((company) => {
      return (
        company.name.toLowerCase().includes(keyword) ||
        company.displayName.toLowerCase().includes(keyword)
      );
    });
  }, [query]);

  const sectionTitle = query ? "검색 결과" : "실시간 인기기업 TOP 5";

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
      <S.Backdrop aria-hidden="true">
      </S.Backdrop>

      <S.Canvas>
        <S.Title>좀비 기업 탐색</S.Title>

        <CompanySearchSectionContainer
          searchValue={searchValue}
          onSearchValueChange={setSearchValue}
          onSubmitSearch={handleSubmitSearch}
        />

        <CompanyResultSectionContainer
          companies={searchedCompanies}
          searchedKeyword={query}
          sectionTitle={sectionTitle}
          onDirectCalculate={handleDirectCalculate}
        />
      </S.Canvas>
    </S.Page>
  );
}
