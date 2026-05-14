import { useEffect, useState } from "react";
import type { CompanySearchItem } from "@/types/api";
import Button from "@/components/ui/button";
import Lottie from "lottie-react";
import { useNavigate } from "react-router-dom";
import * as S from "./style";

interface CompanyResultSectionContainerProps {
  companies: CompanySearchItem[];
  searchedKeyword: string;
  sectionTitle: string;
  isLoading?: boolean;
  onDirectCalculate: () => void;
}

export default function CompanyResultSectionContainer({
  companies,
  searchedKeyword,
  sectionTitle,
  isLoading = false,
  onDirectCalculate,
}: CompanyResultSectionContainerProps) {
  const navigate = useNavigate();
  const [lottieData, setLottieData] = useState<object | null>(null);

  useEffect(() => {
    if (isLoading && !lottieData) {
      fetch("/video/congg_sad.json")
        .then((res) => res.json())
        .then(setLottieData)
        .catch(() => {});
    }
  }, [isLoading, lottieData]);

  if (isLoading) {
    return (
      <S.SectionBlock>
        <S.SectionTitle>{sectionTitle}</S.SectionTitle>
        <S.LoadingWrap>
          <S.LottieBox>
            {lottieData && (
              <Lottie animationData={lottieData} loop style={{ width: "100%", height: "100%" }} />
            )}
          </S.LottieBox>
          <S.LoadingLabel>기업 정보를 불러오는 중...</S.LoadingLabel>
        </S.LoadingWrap>
      </S.SectionBlock>
    );
  }

  if (companies.length === 0) {
    return (
      <S.SectionBlock>
        <S.SectionTitle>{sectionTitle}</S.SectionTitle>
        <S.EmptyWrap>
          <S.EmptyTitle>검색 결과가 없습니다.</S.EmptyTitle>
          <S.EmptyDescription>
            {searchedKeyword ? `"${searchedKeyword}"에 해당하는 기업을 찾지 못했습니다.` : "검색어를 입력해 주세요."}
          </S.EmptyDescription>
          <S.EmptyAction>
            <Button
              text="직접계산하기"
              variant="confirm"
              width="160px"
              height="58px"
              fontFamily='"AtoZFont", sans-serif'
              onClick={onDirectCalculate}
            />
          </S.EmptyAction>
        </S.EmptyWrap>
      </S.SectionBlock>
    );
  }

  return (
    <S.SectionBlock>
      <S.SectionTitle>{sectionTitle}</S.SectionTitle>
      <S.CardGrid>
        {companies.map((company) => (
          <S.Card key={company.corpCode}>
            <S.CardContent>
              <S.CompanyTitle>{company.corpName}</S.CompanyTitle>
              <S.CompanySubTitle>{company.stockCode || "비상장"}</S.CompanySubTitle>

              {company.stockCode ? (
                <S.DetailButton
                  type="button"
                  onClick={() =>
                    navigate(`/company/${company.corpCode}`, {
                      state: { corpName: company.corpName },
                    })
                  }
                >
                  자세히보기
                </S.DetailButton>
              ) : (
                <S.UnlistedBadge>재무데이터 미제공</S.UnlistedBadge>
              )}
            </S.CardContent>
          </S.Card>
        ))}
      </S.CardGrid>
    </S.SectionBlock>
  );
}
