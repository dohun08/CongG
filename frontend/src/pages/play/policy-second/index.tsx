import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { GameTransitionContext } from "@/components/ui/game-transition/context";
import {
  INITIAL_BALANCE_STATE,
  type PlayBalanceState,
} from "@/constants/play-balance";
import {
  PLAY_POLICY_BACKGROUND_SRC,
  PLAY_POLICY_AUDIO_SRC,
  PLAY_POLICY_SCROLL_BOTTOM_SRC,
  PLAY_POLICY_SCROLL_SRC,
  PLAY_POLICY_TITLE_YEAR2,
  type PlayPolicyItem,
} from "@/constants/play-policy";
import { usePolicyQuery } from "@/services/policy";
import PolicyExplanationModal from "@/components/ui/policy-explanation-modal";
import * as S from "@/pages/play/policy/style";

const CARD_RISE_BASE_DELAY_MS = 160;
const CARD_RISE_STAGGER_MS = 180;
const STAMP_ASSET_SRC = "/assets/coating.svg";
const STAMP_TRANSITION_DELAY_MS = 1000;

export default function PlaySecondPolicyPage() {
  const { transitionTo } = useContext(GameTransitionContext);
  const location = useLocation();
  const { data: policyData, isLoading } = usePolicyQuery(2);
  const incomingBalance = useMemo<PlayBalanceState>(
    () => ((location.state ?? INITIAL_BALANCE_STATE) as PlayBalanceState),
    [location.state],
  );
  const whooshTimeoutsRef = useRef<number[]>([]);
  const whooshAudiosRef = useRef<HTMLAudioElement[]>([]);
  const isLockedRef = useRef(false);
  const [stampedIndex, setStampedIndex] = useState<number | null>(null);
  const [selectedPolicyId, setSelectedPolicyId] = useState<number | null>(null);

  const policyItems = useMemo<PlayPolicyItem[]>(() => {
    if (!policyData?.policies) return [];
    
    return policyData.policies.map((policy) => ({
      id: String(policy.id),
      title: policy.name,
      description: policy.description.split('\n'),
      effect: `영업${policy.operatingProfitChange >= 0 ? '+' : ''}${policy.operatingProfitChange} · 이자${policy.interestCostChange >= 0 ? '+' : ''}${policy.interestCostChange}`,
      iconSrc: "/icons/open-book.svg",
      effectOperating: policy.operatingProfitChange,
      effectInterest: policy.interestCostChange,
      sideEffectOperating: policy.sideEffectType === 'OPERATING_PROFIT' ? policy.sideEffectValue : undefined,
      sideEffectInterest: policy.sideEffectType === 'INTEREST_COST' ? policy.sideEffectValue : undefined,
    }));
  }, [policyData]);

  const handleSelectPolicy = (policy: PlayPolicyItem, index: number) => {
    if (isLockedRef.current) return;
    isLockedRef.current = true;

    const next: PlayBalanceState = {
      ...incomingBalance,
      operatingProfit: incomingBalance.operatingProfit + policy.effectOperating,
      interestExpense: incomingBalance.interestExpense + policy.effectInterest,
      year2PolicyId: policy.id,
      pendingOperatingSideEffect: policy.sideEffectOperating,
      pendingInterestSideEffect: policy.sideEffectInterest,
    };

    setStampedIndex(index);

    window.setTimeout(() => {
      transitionTo("/play/game2/intro", { state: next });
    }, STAMP_TRANSITION_DELAY_MS);
  };

  useEffect(() => {
    if (!policyItems.length) return;

    const playWhoosh = () => {
      const fx = new Audio(PLAY_POLICY_AUDIO_SRC);
      fx.preload = "auto";
      fx.currentTime = 0;
      whooshAudiosRef.current.push(fx);
      fx.play().catch(() => {});
      fx.onended = () => {
        whooshAudiosRef.current = whooshAudiosRef.current.filter((a) => a !== fx);
      };
    };

    whooshTimeoutsRef.current = policyItems.map((_, index) =>
      window.setTimeout(playWhoosh, CARD_RISE_BASE_DELAY_MS + index * CARD_RISE_STAGGER_MS),
    );

    return () => {
      whooshTimeoutsRef.current.forEach((id) => window.clearTimeout(id));
      whooshTimeoutsRef.current = [];
      whooshAudiosRef.current.forEach((a) => { a.pause(); a.currentTime = 0; });
      whooshAudiosRef.current = [];
    };
  }, [policyItems]);

  if (isLoading) {
    return (
      <S.Wrap $backgroundSrc={PLAY_POLICY_BACKGROUND_SRC}>
        <S.Backdrop aria-hidden="true" />
        <S.Title>정책 불러오는 중...</S.Title>
      </S.Wrap>
    );
  }

  return (
    <S.Wrap $backgroundSrc={PLAY_POLICY_BACKGROUND_SRC}>
      <S.Backdrop aria-hidden="true" />
      <S.Title>{PLAY_POLICY_TITLE_YEAR2}</S.Title>

      <PolicyExplanationModal
        isOpen={selectedPolicyId !== null}
        onClose={() => setSelectedPolicyId(null)}
        policies={policyData?.policies.filter(p => p.id === selectedPolicyId) || []}
        year={2}
      />

      <S.CardRow>
        {policyItems.map((item, index) => (
          <S.CardColumn
            key={item.id}
            $index={index}
            role="button"
            tabIndex={0}
            onClick={() => handleSelectPolicy(item, index)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                handleSelectPolicy(item, index);
              }
            }}
          >
            <S.ScrollCard $index={index}>
              <S.QuestionButton
                $index={index}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPolicyId(Number(item.id));
                }}
              >
                <img src="/assets/question.svg" alt="정책 설명 보기" />
              </S.QuestionButton>

              <S.ScrollUnrollMask $index={index}>
                <S.ScrollImage src={PLAY_POLICY_SCROLL_SRC} alt="정책 스크롤" />
                <S.CardContentMask $index={index}>
                  <S.CardContent>
                    <S.CardTitle>{item.title}</S.CardTitle>
                    <S.Description>
                      {item.description.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </S.Description>
                  </S.CardContent>
                </S.CardContentMask>
              </S.ScrollUnrollMask>

              <S.ScrollBottomReveal $index={index}>
                <S.ScrollBottomImage src={PLAY_POLICY_SCROLL_BOTTOM_SRC} alt="" aria-hidden="true" />
              </S.ScrollBottomReveal>

              {stampedIndex === index && (
                <S.StampWrap>
                  <S.StampRipple $delay={160} />
                  <S.StampRipple $delay={300} />
                  <S.StampImage src={STAMP_ASSET_SRC} alt="" aria-hidden="true" />
                </S.StampWrap>
              )}
            </S.ScrollCard>

            <S.EffectChip $index={index}>{item.effect}</S.EffectChip>
          </S.CardColumn>
        ))}
      </S.CardRow>
    </S.Wrap>
  );
}
