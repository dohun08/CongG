import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "@/components/ui/button";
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
import * as S from "./style";

export default function PlayResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const balance = useMemo<PlayBalanceState>(
    () => ((location.state ?? INITIAL_BALANCE_STATE) as PlayBalanceState),
    [location.state],
  );

  const playerCoverage = useMemo(
    () => computeInterestCoverage(balance.operatingProfit, balance.interestExpense),
    [balance.interestExpense, balance.operatingProfit],
  );
  const playerCoverageText = formatInterestCoverage(playerCoverage);
  const rivalCoverageText = formatInterestCoverage(RIVAL_INTEREST_COVERAGE);

  const isCongWinner = playerCoverage > RIVAL_INTEREST_COVERAGE;
  const escapedZombie = playerCoverage >= ZOMBIE_THRESHOLD;
  const [phase, setPhase] = useState<"summary" | "fading" | "credits">("summary");

  const year1Policy = findPolicyById(balance.year1PolicyId);
  const year2Policy = findPolicyById(balance.year2PolicyId);
  const year3Policy = findPolicyById(balance.year3PolicyId);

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

  const handleRevealExplanation = () => {
    if (phase !== "summary") {
      return;
    }

    setPhase("fading");
  };

  const handleEnd = () => {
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

  const creditLines = [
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
    "해설은 여기서 천천히 끝까지 올라갑니다.",
  ];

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

                <S.SummaryAction>
                  <Button
                    text={PLAY_RESULT_BUTTON_TEXT}
                    variant="confirm"
                    width="160px"
                    height="48px"
                    fontFamily='"AtoZFont", sans-serif'
                    onClick={handleRevealExplanation}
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
          <S.CreditsScene $visible>
            <S.CreditsArtLeft src={winnerImageSrc} alt="" aria-hidden="true" />
            <S.CreditsArtRight src={loserImageSrc} alt="" aria-hidden="true" />

            <S.CreditsRollViewport>
              <S.CreditsRoll>
                {creditLines.map((line, index) => (
                  <S.CreditLine key={`${line}-${index}`} $delay={index * 180}>
                    {line}
                  </S.CreditLine>
                ))}

                <S.CreditScoreLine $delay={creditLines.length * 180 + 120}>
                  목표값 {WIN_THRESHOLD.toFixed(1)}을 기준으로 승부가 갈렸습니다.
                </S.CreditScoreLine>
              </S.CreditsRoll>
            </S.CreditsRollViewport>

            <S.EndAction>
              <Button
                text={endingButtonText}
                variant="confirm"
                width="140px"
                height="48px"
                fontFamily='"AtoZFont", sans-serif'
                onClick={handleEnd}
              />
            </S.EndAction>
          </S.CreditsScene>
        )}
      </S.Container>
    </S.Wrap>
  );
}
