import { useLeaderboardQuery } from "@/services/stats";
import * as S from "./style";

export default function BoardSectionContainer() {
  const { data: leaderboard, isLoading, error } = useLeaderboardQuery(5);

  return (
    <S.BackgroundSection>
      <S.BoardsWrap>
        <S.Column>
          <S.SectionTitle>부자콩쥐</S.SectionTitle>
          <S.LeaderboardWrap>
            {isLoading ? (
              <S.EmptyText>불러오는 중...</S.EmptyText>
            ) : error ? (
              <S.EmptyText>데이터를 불러올 수 없습니다</S.EmptyText>
            ) : leaderboard && leaderboard.entries && leaderboard.entries.length > 0 ? (
              <>
                <S.TableHeader>
                  <S.HeaderCell>순위</S.HeaderCell>
                  <S.HeaderCell>이름</S.HeaderCell>
                  <S.HeaderCell>ICR</S.HeaderCell>
                </S.TableHeader>
                {leaderboard.entries.map((item) => (
                  <S.RankRow key={item.rank}>
                    <S.RankCell>{item.rank}위</S.RankCell>
                    <S.RankCell>{item.playerName}</S.RankCell>
                    <S.RankCell>{item.finalIcr.toFixed(2)}</S.RankCell>
                  </S.RankRow>
                ))}
              </>
            ) : (
              <S.EmptyText>아직 부자콩쥐가 없어요</S.EmptyText>
            )}
          </S.LeaderboardWrap>
        </S.Column>

        <S.Column>
          <S.SectionTitle>실시간 인기 기업</S.SectionTitle>
          <S.LeaderboardWrap>
            <S.EmptyText>준비 중입니다</S.EmptyText>
          </S.LeaderboardWrap>
        </S.Column>
      </S.BoardsWrap>

      <S.BackgroundImage src="/assets/background.svg" alt="온보딩 배경 이미지" />
      <S.BackgroundGradient />
    </S.BackgroundSection>
  );
}
