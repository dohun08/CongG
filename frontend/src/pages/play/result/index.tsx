import { useEffect, useMemo, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "@/components/ui/button";
import { parseCommentary } from "@/utils/parseCommentary";
import { findPolicyById } from "@/constants/play-policy";
import {
  INITIAL_BALANCE_STATE,
  RIVAL_INTEREST_COVERAGE,
  WIN_THRESHOLD,
  ZOMBIE_THRESHOLD,
  computeInterestCoverage,
  formatInterestCoverage,
  type PlayBalanceState,
} from "@/constants/play-balance";
import {
  PLAY_RESULT_BUTTON_TEXT,
  PLAY_RESULT_LOSE_CONG_SRC,
  PLAY_RESULT_LOSE_PABG_SRC,
  PLAY_RESULT_TITLE_CONG,
  PLAY_RESULT_TITLE_PABG,
  PLAY_RESULT_WIN_CONG_SRC,
  PLAY_RESULT_WIN_PABG_SRC,
} from "@/constants/play-result";
import { useSaveGameResultMutation, useCreateCommentaryMutation } from "@/services/game";
import { usePlayerStore } from "@/stores/usePlayerStore";
import type { GameResultCreateRequest, MiniGameResult, ResultType } from "@/types/api";
import * as S from "./style";

export default function PlayResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { playerName, clearPlayerName } = usePlayerStore();
  const balance = useMemo<PlayBalanceState>(
    () => ((location.state ?? INITIAL_BALANCE_STATE) as PlayBalanceState),
    [location.state],
  );

  const { mutate: saveGameResult } = useSaveGameResultMutation();
  const { mutate: createCommentary, data: commentaryData, isPending: isCommentaryLoading } = useCreateCommentaryMutation();
  const [gameResultId, setGameResultId] = useState<number | null>(null);

  const playerCoverage = useMemo(
    () => computeInterestCoverage(balance.operatingProfit, balance.interestExpense),
    [balance.interestExpense, balance.operatingProfit],
  );
  const playerCoverageText = formatInterestCoverage(playerCoverage);
  const rivalCoverageText = formatInterestCoverage(RIVAL_INTEREST_COVERAGE);

  const isCongWinner = playerCoverage > RIVAL_INTEREST_COVERAGE;
  const escapedZombie = playerCoverage >= ZOMBIE_THRESHOLD;
  const [phase, setPhase] = useState<"summary" | "fading" | "credits">("summary");
  const [currentSlide, setCurrentSlide] = useState(0);
  const creditsViewportRef = useRef<HTMLDivElement>(null);

  const year1Policy = findPolicyById(balance.year1PolicyId);
  const year2Policy = findPolicyById(balance.year2PolicyId);
  const year3Policy = findPolicyById(balance.year3PolicyId);

  const stateCommentary = (location.state as PlayBalanceState & { commentary?: string })?.commentary;

  useEffect(() => {
    const stateData = location.state as PlayBalanceState & {
      gameResultId?: number;
    };

    if (stateData?.gameResultId) {
      setGameResultId(stateData.gameResultId);
    }
  }, [location.state]);

  useEffect(() => {
    if (phase !== "fading") {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setPhase("credits");
    }, 650);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [phase]);

  // 슬라이드 전환 핸들러 — 인트로 1장 + 연도별 3장 = 최대 4장
  const handleSlideClick = () => {
    const totalSlides = parsedCommentary ? parsedCommentary.yearSections.length + 1 : 1;
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      setCurrentSlide(0);
    }
  };

  const handleRevealExplanation = () => {
    if (phase !== "summary") {
      return;
    }

    if (!gameResultId) {
      return;
    }

    // state로 전달된 해설도 없고 mutation 결과도 없을 때만 API 재호출
    if (!commentaryData && !stateCommentary && !isCommentaryLoading) {
      createCommentary({ gameResultId });
    }

    setPhase("fading");
  };

  const handleEnd = () => {
    clearPlayerName(); // 이름 초기화
    navigate("/");
  };

  const resultTitle = isCongWinner ? PLAY_RESULT_TITLE_CONG : PLAY_RESULT_TITLE_PABG;
  const winnerImageSrc = isCongWinner ? PLAY_RESULT_WIN_CONG_SRC : PLAY_RESULT_WIN_PABG_SRC;
  const loserImageSrc = isCongWinner ? PLAY_RESULT_LOSE_PABG_SRC : PLAY_RESULT_LOSE_CONG_SRC;
  const comparisonLabel = isCongWinner
    ? `콩쥐 이자보상배율 ${playerCoverageText}이 팥쥐 ${rivalCoverageText}을 넘었습니다.`
    : escapedZombie
      ? `이자보상배율 ${playerCoverageText} — 좀비기업은 벗어났지만 팥쥐(${rivalCoverageText})에는 못 미쳤습니다.`
      : `이자보상배율 ${playerCoverageText} — 좀비기업 상태 그대로입니다.`;

  const creditLines = useMemo(() => {
    const baseLines = [
      `최종 영업이익 ${balance.operatingProfit}만원 / 이자비용 ${balance.interestExpense}만원`,
      `이자보상배율 = 영업이익 ÷ 이자비용 = ${playerCoverageText}`,
      `팥쥐는 ${rivalCoverageText}로 정상기업 기준 OECD 가이드라인을 만족합니다.`,
      year1Policy ? `1년차 선택: ${year1Policy.title} (${year1Policy.effect})` : "1년차 선택을 기록할 수 없습니다.",
      year2Policy ? `2년차 선택: ${year2Policy.title} (${year2Policy.effect})` : "2년차 선택을 기록할 수 없습니다.",
      year3Policy ? `3년차 선택: ${year3Policy.title} (${year3Policy.effect})` : "3년차 선택을 기록할 수 없습니다.",
      isCongWinner
        ? "콩쥐는 팥쥐를 넘어 정상기업 기준선을 돌파했습니다."
        : escapedZombie
          ? "좀비기업은 벗어났지만 팥쥐의 벽은 넘지 못했습니다."
          : "이자보상배율 1.0 미만, 좀비기업 상태로 막을 내립니다.",
    ];

    // 해설 추가
    if (isCommentaryLoading) {
      baseLines.push('');
      baseLines.push('━━━━━━━━━━━━━━━━━━━━');
      baseLines.push('');
      baseLines.push('AI 해설을 생성하는 중입니다...');
      baseLines.push('잠시만 기다려주세요.');
    } else if (commentaryData?.commentary) {
      baseLines.push('');
      baseLines.push('━━━━━━━━━━━━━━━━━━━━');
      baseLines.push('');
      // 해설을 줄바꿈으로 분리
      const commentaryLines = commentaryData.commentary.split('\n');
      baseLines.push(...commentaryLines);
    }

    return baseLines;
  }, [
    balance.operatingProfit,
    balance.interestExpense,
    playerCoverageText,
    rivalCoverageText,
    year1Policy,
    year2Policy,
    year3Policy,
    isCongWinner,
    escapedZombie,
    commentaryData,
    isCommentaryLoading,
  ]);

  // 해설 파싱 — mutation 결과 우선, 없으면 location.state로 전달된 것 사용
  const parsedCommentary = useMemo(() => {
    const text = commentaryData?.commentary ?? stateCommentary;
    if (text) return parseCommentary(text);
    return null;
  }, [commentaryData, stateCommentary]);

  const endingButtonText = "끝";

  return (
    <S.Wrap>
      <S.Container>
        {phase !== "credits" && (
          <S.SummaryScene $phase={phase}>
            <S.SummaryTitleBlock>
              <S.SummaryTitle>{resultTitle}</S.SummaryTitle>
              <S.SummarySubtitle>{comparisonLabel}</S.SummarySubtitle>
            </S.SummaryTitleBlock>

            <S.SummaryBody>
              <S.CharacterPanel $position="left" $winner={isCongWinner}>
                <S.CharacterImage src={winnerImageSrc} alt="승자 에셋" aria-hidden="true" />
              </S.CharacterPanel>

              <S.SummaryPanel>
                <S.SummaryScore>
                  <S.SummaryScoreCard $winner={isCongWinner}>
                    <S.SummaryScoreLabel>콩쥐</S.SummaryScoreLabel>
                    <S.SummaryScoreValue>{playerCoverageText}</S.SummaryScoreValue>
                  </S.SummaryScoreCard>

                  <S.SummaryVs>VS</S.SummaryVs>

                  <S.SummaryScoreCard $winner={!isCongWinner}>
                    <S.SummaryScoreLabel>팥쥐</S.SummaryScoreLabel>
                    <S.SummaryScoreValue>{rivalCoverageText}</S.SummaryScoreValue>
                  </S.SummaryScoreCard>
                </S.SummaryScore>

                <S.GaugeContainer>
                  <S.GaugeWrapper>
                    <S.GaugeLabel>콩쥐</S.GaugeLabel>
                    <S.GaugeBarWrapper>
                      <S.GaugeBar 
                        $percentage={Math.min((playerCoverage / (Math.max(playerCoverage, RIVAL_INTEREST_COVERAGE) * 1.1)) * 100, 100)}
                        $isWinner={isCongWinner}
                      />
                      <S.GaugeValue>{playerCoverageText}</S.GaugeValue>
                    </S.GaugeBarWrapper>
                  </S.GaugeWrapper>

                  <S.GaugeWrapper>
                    <S.GaugeLabel>팥쥐</S.GaugeLabel>
                    <S.GaugeBarWrapper>
                      <S.GaugeBar 
                        $percentage={Math.min((RIVAL_INTEREST_COVERAGE / (Math.max(playerCoverage, RIVAL_INTEREST_COVERAGE) * 1.1)) * 100, 100)}
                        $isWinner={!isCongWinner}
                      />
                      <S.GaugeValue>{rivalCoverageText}</S.GaugeValue>
                    </S.GaugeBarWrapper>
                  </S.GaugeWrapper>
                </S.GaugeContainer>

                <S.SummaryAction>
                  <Button
                    text={gameResultId ? PLAY_RESULT_BUTTON_TEXT : "결과 저장 중..."}
                    variant="confirm"
                    width="160px"
                    height="48px"
                    fontFamily='"AtoZFont", sans-serif'
                    onClick={handleRevealExplanation}
                    disabled={!gameResultId}
                  />
                </S.SummaryAction>
              </S.SummaryPanel>

              <S.CharacterPanel $position="right" $winner={!isCongWinner}>
                <S.CharacterImage src={loserImageSrc} alt="패자 에셋" aria-hidden="true" />
              </S.CharacterPanel>
            </S.SummaryBody>
          </S.SummaryScene>
        )}

        {phase === "credits" && (
          <S.CreditsScene $visible onClick={handleSlideClick}>
            <S.SlideContainer>
              {/* 인트로 슬라이드 */}
              <S.Slide $active={currentSlide === 0}>
                <S.SlideContent>
                  <S.CreditLine>최종 영업이익 {balance.operatingProfit}만원 / 이자비용 {balance.interestExpense}만원</S.CreditLine>
                  <S.CreditLine>이자보상배율 = {playerCoverageText}</S.CreditLine>
                  <S.CreditLine>팥쥐는 {rivalCoverageText}로 정상기업 기준을 만족합니다.</S.CreditLine>
                  {parsedCommentary && parsedCommentary.conclusion.map((line, idx) => (
                    <S.CreditLine key={`conclusion-${idx}`}>{line}</S.CreditLine>
                  ))}
                  <S.CreditScoreLine>
                    목표값 {WIN_THRESHOLD.toFixed(1)}을 기준으로 승부가 갈렸습니다.
                  </S.CreditScoreLine>
                </S.SlideContent>
              </S.Slide>

              {/* 년차별 슬라이드 (슬라이드 1~3) */}
              {parsedCommentary && parsedCommentary.yearSections.map((section, idx) => {
                const policy = section.year === 1 ? year1Policy : section.year === 2 ? year2Policy : year3Policy;
                const gameImage = `/assets/game${section.year}.svg`;

                return (
                  <S.Slide key={section.year} $active={currentSlide === idx + 1}>
                    <S.SlideContent>
                      {/* 왼쪽: 정책 스크롤 */}
                      <S.PolicyScrollContainer>
                        <S.PolicyScrollImageWrapper>
                          <S.PolicyScrollImage src="/assets/scroll_full.svg" alt={`${section.year}년차 정책`} />
                          {policy && <S.PolicyTitle>{policy.title}</S.PolicyTitle>}
                        </S.PolicyScrollImageWrapper>
                      </S.PolicyScrollContainer>

                      {/* 중앙: 해설 텍스트 */}
                      <S.CommentaryContent>
                        {section.content.map((line, lineIdx) => (
                          <S.CommentaryLine key={lineIdx}>{line}</S.CommentaryLine>
                        ))}
                      </S.CommentaryContent>

                      {/* 오른쪽: 게임 이미지 */}
                      <S.GameImageContainer>
                        <S.GameImage src={gameImage} alt={`${section.year}년차 게임`} />
                      </S.GameImageContainer>
                    </S.SlideContent>
                  </S.Slide>
                );
              })}
            </S.SlideContainer>

            <S.SlideIndicator>
              {currentSlide + 1} / {parsedCommentary ? parsedCommentary.yearSections.length + 1 : 1}
            </S.SlideIndicator>

            <S.EndAction>
              <Button
                text={endingButtonText}
                variant="confirm"
                width="140px"
                height="48px"
                fontFamily='"AtoZFont", sans-serif'
                onClick={(e) => {
                  e.stopPropagation();
                  handleEnd();
                }}
              />
            </S.EndAction>
          </S.CreditsScene>
        )}
      </S.Container>
    </S.Wrap>
  );
}
