import { RANKS, RICH_RANKS } from "@/constants/onboarding";
import * as S from "./style";

export default function BoardSectionContainer() {
  return (
    <S.BackgroundSection>
      <S.BoardsWrap>
        <S.Column>
          <S.SectionTitle>부자콩쥐</S.SectionTitle>
          <S.StoryCard>
            {RICH_RANKS.map((item, index) => (
              <S.RankRow key={item.rank} $delay={140 + index * 80}>
                <S.RankText>{item.rank}</S.RankText>
                <S.RankText>{item.nickname}</S.RankText>
                <S.RankText>{item.score}</S.RankText>
              </S.RankRow>
            ))}
          </S.StoryCard>
        </S.Column>

        <S.Column>
          <S.SectionTitle>실시간 인기 기업</S.SectionTitle>
          <S.RankingBoard>
            {RANKS.map((item, index) => (
              <S.RankRow key={item.rank} $delay={220 + index * 80}>
                <S.RankText>{item.rank}</S.RankText>
                <S.RankText>{item.nickname}</S.RankText>
                <S.RankText>{item.score}</S.RankText>
              </S.RankRow>
            ))}
          </S.RankingBoard>
        </S.Column>
      </S.BoardsWrap>

      <S.BackgroundImage src="/assets/background.svg" alt="온보딩 배경 이미지" />
      <S.BackgroundGradient />
    </S.BackgroundSection>
  );
}