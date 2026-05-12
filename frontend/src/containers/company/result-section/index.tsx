import type { CompanyCardItem } from "@/constants/company";
import Button from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import * as S from "./style";

interface CompanyResultSectionContainerProps {
  companies: CompanyCardItem[];
  searchedKeyword: string;
  sectionTitle: string;
  onDirectCalculate: () => void;
}

function getGaugeTone(gauge: number) {
  if (gauge < 34) {
    return "success";
  }

  if (gauge < 67) {
    return "warning";
  }

  return "danger";
}

export default function CompanyResultSectionContainer({
  companies,
  searchedKeyword,
  sectionTitle,
  onDirectCalculate,
}: CompanyResultSectionContainerProps) {
  const navigate = useNavigate();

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
          <S.Card key={company.id}>
            <S.ThumbnailWrap>
              <S.Thumbnail src={company.imageUrl} alt="기업 이미지" />

              <S.GaugeRow>
                <S.GaugeTrack>
                  <S.GaugeFill $tone={getGaugeTone(company.gauge)} style={{ width: `${company.gauge}%` }} />
                </S.GaugeTrack>
                <S.GaugeIconShell>
                  <S.GaugeIconInner $tone={getGaugeTone(company.gauge)}>
                    <S.GaugeIcon src="/icons/zombie-mini.svg" alt="" aria-hidden="true" />
                  </S.GaugeIconInner>
                </S.GaugeIconShell>
              </S.GaugeRow>
            </S.ThumbnailWrap>

            <S.CardContent>
              <S.CompanyTitle>{company.displayName}</S.CompanyTitle>
              <S.CompanySubTitle>{company.displayName}</S.CompanySubTitle>

              <S.DetailButton type="button" onClick={() => navigate(`/company/${company.id}`)}>
                자세히보기
              </S.DetailButton>
            </S.CardContent>
          </S.Card>
        ))}
      </S.CardGrid>
    </S.SectionBlock>
  );
}
