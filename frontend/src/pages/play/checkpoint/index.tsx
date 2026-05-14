import { useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { createPortal } from "react-dom";
import Button from "@/components/ui/button";
import { GameTransitionContext } from "@/components/ui/game-transition/context";
import { usePolicyQuery } from "@/services/policy";
import {
  computeInterestCoverage,
  INITIAL_BALANCE_STATE,
  type PlayBalanceState,
} from "@/constants/play-balance";
import {
  PLAY_CHECKPOINT_BACKGROUND_SRC,
  PLAY_CHECKPOINT_CONGG_IMAGE_SRC,
  PLAY_CHECKPOINT_NEXT_TEXT,
  PLAY_CHECKPOINT_PABG_IMAGE_SRC,
  PLAY_CHECKPOINT_PLAYER_LABEL,
  PLAY_CHECKPOINT_RATIO_ICON_SRC,
  PLAY_CHECKPOINT_RATIO_LABEL,
  PLAY_CHECKPOINT_RATIO_MAX,
  PLAY_CHECKPOINT_RIVAL_LABEL,
  PLAY_CHECKPOINT_RIVAL_RATIO,
  PLAY_CHECKPOINT_RIVAL_STATS,
  PLAY_CHECKPOINT_STAT_ITEMS,
} from "@/constants/play-checkpoint";
import * as S from "./style";

type CheckpointLocationState = {
  nextPath?: string;
  balance?: PlayBalanceState;
  previousBalance?: PlayBalanceState;
};

type StatKey = (typeof PLAY_CHECKPOINT_STAT_ITEMS)[number]["id"];

const PANEL_INITIAL_DELAY_MS = 800;
const PANEL_DURATION_MS = 1100;
const PANEL_STAGGER_MS = 160;
const STATS_START_DELAY_MS = PANEL_INITIAL_DELAY_MS + PANEL_STAGGER_MS + PANEL_DURATION_MS + 200;
const STATS_ANIM_DURATION_MS = 1200;

function formatRatio(value: number) {
  if (!Number.isFinite(value)) return "∞";
  const fixed = value.toFixed(1);
  return fixed.endsWith(".0") ? fixed.slice(0, -2) : fixed;
}

function isGoodDelta(id: StatKey, delta: number): boolean {
  if (id === "asset" || id === "profit") return delta > 0;
  return delta < 0;
}

export default function PlayCheckpointPage() {
  const { transitionTo } = useContext(GameTransitionContext);
  const location = useLocation();
  const state = (location.state ?? {}) as CheckpointLocationState;
  const balance = state.balance ?? INITIAL_BALANCE_STATE;
  const previousBalance = state.previousBalance ?? null;
  const nextPath = state.nextPath ?? "/play/policy";
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  const rivalRatio = PLAY_CHECKPOINT_RIVAL_RATIO;
  const targetRivalFill = Math.min(1, rivalRatio / PLAY_CHECKPOINT_RATIO_MAX);

  const playerRatio = useMemo(
    () => computeInterestCoverage(balance.operatingProfit, balance.interestExpense),
    [balance],
  );
  const targetPlayerFill = Math.min(1, playerRatio / PLAY_CHECKPOINT_RATIO_MAX);

  const prevOpProfit = previousBalance?.operatingProfit ?? 0;
  const prevIntExpense = previousBalance?.interestExpense ?? 0;
  const prevRatio = previousBalance
    ? computeInterestCoverage(previousBalance.operatingProfit, previousBalance.interestExpense)
    : 0;
  const prevFill = Math.min(1, prevRatio / PLAY_CHECKPOINT_RATIO_MAX);

  const [statsActive, setStatsActive] = useState(false);
  const [animatedOpProfit, setAnimatedOpProfit] = useState(() => prevOpProfit);
  const [animatedIntExpense, setAnimatedIntExpense] = useState(() => prevIntExpense);
  const [animatedPlayerRatio, setAnimatedPlayerRatio] = useState(() => prevRatio);
  const [animatedPlayerFill, setAnimatedPlayerFill] = useState(() => prevFill);
  const [animatedRivalRatio, setAnimatedRivalRatio] = useState(0);
  const [animatedRivalFill, setAnimatedRivalFill] = useState(0);
  const [isScrollOpen, setIsScrollOpen] = useState(false);

  // API에서 정책 데이터 가져오기
  const { data: policy1Data } = usePolicyQuery(1);
  const { data: policy2Data } = usePolicyQuery(2);
  const { data: policy3Data } = usePolicyQuery(3);

  // 선택한 정책들 가져오기
  const selectedPolicies = useMemo(() => {
    const policies = [];
    
    if (balance.year1PolicyId && policy1Data?.policies) {
      const policy = policy1Data.policies.find(p => String(p.id) === String(balance.year1PolicyId));
      if (policy) {
        policies.push({
          year: 1,
          title: policy.name,
          description: policy.description,
          effect: `영업${policy.operatingProfitChange >= 0 ? '+' : ''}${policy.operatingProfitChange} · 이자${policy.interestCostChange >= 0 ? '+' : ''}${policy.interestCostChange}`,
        });
      }
    }
    
    if (balance.year2PolicyId && policy2Data?.policies) {
      const policy = policy2Data.policies.find(p => String(p.id) === String(balance.year2PolicyId));
      if (policy) {
        policies.push({
          year: 2,
          title: policy.name,
          description: policy.description,
          effect: `영업${policy.operatingProfitChange >= 0 ? '+' : ''}${policy.operatingProfitChange} · 이자${policy.interestCostChange >= 0 ? '+' : ''}${policy.interestCostChange}`,
        });
      }
    }
    
    if (balance.year3PolicyId && policy3Data?.policies) {
      const policy = policy3Data.policies.find(p => String(p.id) === String(balance.year3PolicyId));
      if (policy) {
        policies.push({
          year: 3,
          title: policy.name,
          description: policy.description,
          effect: `영업${policy.operatingProfitChange >= 0 ? '+' : ''}${policy.operatingProfitChange} · 이자${policy.interestCostChange >= 0 ? '+' : ''}${policy.interestCostChange}`,
        });
      }
    }
    
    return policies;
  }, [balance, policy1Data, policy2Data, policy3Data]);

  useEffect(() => {
    const timer = window.setTimeout(() => setStatsActive(true), STATS_START_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!statsActive) return;
    const startTime = performance.now();
    let rafId: number;
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / STATS_ANIM_DURATION_MS);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedOpProfit(prevOpProfit + (balance.operatingProfit - prevOpProfit) * eased);
      setAnimatedIntExpense(prevIntExpense + (balance.interestExpense - prevIntExpense) * eased);
      setAnimatedPlayerRatio(prevRatio + (playerRatio - prevRatio) * eased);
      setAnimatedPlayerFill(prevFill + (targetPlayerFill - prevFill) * eased);
      setAnimatedRivalRatio(rivalRatio * eased);
      setAnimatedRivalFill(targetRivalFill * eased);
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [
    statsActive,
    prevOpProfit, prevIntExpense, prevRatio, prevFill,
    balance.operatingProfit, balance.interestExpense,
    playerRatio, targetPlayerFill,
    rivalRatio, targetRivalFill,
  ]);

  const displayOpValue = Math.round(animatedOpProfit * 200);
  const displayIntValue = Math.round(animatedIntExpense * 100);

  const getDisplayValue = (id: StatKey): string => {
    if (id === "asset" || id === "profit") return `${displayOpValue}원`;
    return `${displayIntValue}원`;
  };

  const getDelta = (id: StatKey): number | null => {
    if (!previousBalance) return null;
    if (id === "asset" || id === "profit") {
      return (
        Math.round(balance.operatingProfit * 200) -
        Math.round(previousBalance.operatingProfit * 200)
      );
    }
    return (
      Math.round(balance.interestExpense * 100) -
      Math.round(previousBalance.interestExpense * 100)
    );
  };

  const ratioDelta = previousBalance ? playerRatio - prevRatio : null;

  const handleNext = () => {
    transitionTo(nextPath, { state: balance });
  };

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    if (!wrap || !stage) return;

    const updateScale = () => {
      const wrapRect = wrap.getBoundingClientRect();
      const rawWidth = stage.scrollWidth;
      const rawHeight = stage.scrollHeight;
      const computed = window.getComputedStyle(wrap);
      const paddingX = parseFloat(computed.paddingLeft) + parseFloat(computed.paddingRight);
      const paddingY = parseFloat(computed.paddingTop) + parseFloat(computed.paddingBottom);
      const availableWidth = Math.max(0, wrapRect.width - paddingX);
      const availableHeight = Math.max(0, wrapRect.height - paddingY);
      setScale(Math.min(1, availableWidth / rawWidth, availableHeight / rawHeight));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(wrap);
    observer.observe(stage);
    window.addEventListener("resize", updateScale);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateScale);
    };
  }, []);

  return (
    <S.Wrap $backgroundSrc={PLAY_CHECKPOINT_BACKGROUND_SRC} ref={wrapRef}>
      <S.ScaleStage $scale={scale} ref={stageRef}>
        <S.Content>
          <S.Panel $delay={PANEL_INITIAL_DELAY_MS}>
            <S.LabelChip $variant="rival">{PLAY_CHECKPOINT_RIVAL_LABEL}</S.LabelChip>
            <S.PanelRow>
              <S.CharacterImage src={PLAY_CHECKPOINT_PABG_IMAGE_SRC} alt="팥쥐" />
              <S.PanelBody>
                <S.StatGrid>
                  {PLAY_CHECKPOINT_STAT_ITEMS.map((item) => (
                    <S.StatCard key={item.id}>
                      <S.IconBadge>
                        <S.IconImage src={item.iconSrc} alt="" aria-hidden="true" />
                      </S.IconBadge>
                      <S.StatText>
                        <S.StatLabel>{item.label}</S.StatLabel>
                        <S.StatValue>{PLAY_CHECKPOINT_RIVAL_STATS[item.id]}</S.StatValue>
                      </S.StatText>
                    </S.StatCard>
                  ))}
                </S.StatGrid>
                <S.RatioRow>
                  <S.RatioBadge>
                    <S.IconImage src={PLAY_CHECKPOINT_RATIO_ICON_SRC} alt="" aria-hidden="true" />
                  </S.RatioBadge>
                  <S.RatioBody>
                    <S.RatioHeader>
                      <S.RatioLabel>{PLAY_CHECKPOINT_RATIO_LABEL}</S.RatioLabel>
                      <S.RatioValue>{formatRatio(animatedRivalRatio)}</S.RatioValue>
                    </S.RatioHeader>
                    <S.RatioTrack>
                      <S.RatioUnfilled />
                      <S.RatioFill $fill={animatedRivalFill} $tone="warm" />
                    </S.RatioTrack>
                  </S.RatioBody>
                </S.RatioRow>
              </S.PanelBody>
            </S.PanelRow>
          </S.Panel>

          <S.Panel $delay={PANEL_INITIAL_DELAY_MS + PANEL_STAGGER_MS}>
            <S.LabelChip $variant="player">{PLAY_CHECKPOINT_PLAYER_LABEL}</S.LabelChip>
            <S.PanelRow>
              <S.CharacterImage src={PLAY_CHECKPOINT_CONGG_IMAGE_SRC} alt="콩쥐" />
              <S.PanelBody>
                <S.StatGrid>
                  {PLAY_CHECKPOINT_STAT_ITEMS.map((item) => {
                    const delta = getDelta(item.id);
                    return (
                      <S.StatCard key={item.id}>
                        <S.IconBadge>
                          <S.IconImage src={item.iconSrc} alt="" aria-hidden="true" />
                        </S.IconBadge>
                        <S.StatText>
                          <S.StatLabel>{item.label}</S.StatLabel>
                          <S.StatValue>{getDisplayValue(item.id)}</S.StatValue>
                          {delta != null && delta !== 0 && (
                            <S.DeltaBadge $good={isGoodDelta(item.id, delta)}>
                              {delta > 0 ? "▲" : "▼"} {Math.abs(delta).toLocaleString()}원
                            </S.DeltaBadge>
                          )}
                        </S.StatText>
                      </S.StatCard>
                    );
                  })}
                </S.StatGrid>
                <S.RatioRow>
                  <S.RatioBadge>
                    <S.IconImage src={PLAY_CHECKPOINT_RATIO_ICON_SRC} alt="" aria-hidden="true" />
                  </S.RatioBadge>
                  <S.RatioBody>
                    <S.RatioHeader>
                      <S.RatioLabel>{PLAY_CHECKPOINT_RATIO_LABEL}</S.RatioLabel>
                      <S.RatioValue>
                        {formatRatio(animatedPlayerRatio)}
                        {ratioDelta != null && Math.abs(ratioDelta) >= 0.05 && (
                          <S.RatioDelta $good={ratioDelta > 0}>
                            {ratioDelta > 0 ? "▲" : "▼"} {Math.abs(ratioDelta).toFixed(2)}
                          </S.RatioDelta>
                        )}
                      </S.RatioValue>
                    </S.RatioHeader>
                    <S.RatioTrack>
                      <S.RatioUnfilled />
                      <S.RatioFill $fill={animatedPlayerFill} $tone="cool" />
                    </S.RatioTrack>
                  </S.RatioBody>
                </S.RatioRow>
              </S.PanelBody>
            </S.PanelRow>

          </S.Panel>

          {/* 족자함 - Panel 밖에 배치 */}
          <S.ScrollBoxContainer>
            <S.ScrollBoxButton 
              onClick={() => setIsScrollOpen(!isScrollOpen)}
              $isOpen={isScrollOpen}
            >
              <S.ScrollBoxImage src="/assets/scroll_box.svg" alt="정책 보기" />
            </S.ScrollBoxButton>
          </S.ScrollBoxContainer>
        </S.Content>

        <S.NextAction>
          <Button
            text={PLAY_CHECKPOINT_NEXT_TEXT}
            variant="confirm"
            width="140px"
            height="60px"
            fontFamily='"Paperlogy", sans-serif'
            onClick={handleNext}
          />
        </S.NextAction>
      </S.ScaleStage>

      {/* 모달은 Portal로 root에 렌더링 */}
      {isScrollOpen && createPortal(
        <S.ScrollBoxModal onClick={() => setIsScrollOpen(false)}>
          <S.ScrollModalBackdrop />
          <S.ScrollModalContent>
            <S.ScrollModalTitle>선택한 정책</S.ScrollModalTitle>
            <S.ScrollCardRow>
              {[1, 2, 3].map((year) => {
                const policy = selectedPolicies.find(p => p.year === year);
                return (
                  <S.ScrollCardColumn key={year} $hasPolicy={!!policy}>
                    {policy ? (
                      <>
                        <S.ScrollCardWrapper>
                          <div style={{ position: 'relative' }}>
                            <S.ScrollImage src="/assets/scroll.svg" alt={`${year}년차 정책`} />
                            <S.ScrollContent>
                              <S.ScrollYear>{year}년차</S.ScrollYear>
                              <S.ScrollTitle>{policy.title}</S.ScrollTitle>
                              <S.ScrollDescription>
                                {policy.description.split('\n').map((line, idx) => (
                                  <p key={idx}>{line}</p>
                                ))}
                              </S.ScrollDescription>
                            </S.ScrollContent>
                          </div>
                          <S.ScrollBottomImage src="/assets/scroll_bottom.svg" alt="" />
                        </S.ScrollCardWrapper>
                        <S.ScrollEffect>{policy.effect}</S.ScrollEffect>
                      </>
                    ) : (
                      <S.EmptyScrollSlot>{year}년차</S.EmptyScrollSlot>
                    )}
                  </S.ScrollCardColumn>
                );
              })}
            </S.ScrollCardRow>
            <S.ScrollModalClose onClick={(e) => { e.stopPropagation(); setIsScrollOpen(false); }}>
              닫기
            </S.ScrollModalClose>
          </S.ScrollModalContent>
        </S.ScrollBoxModal>,
        document.body
      )}
    </S.Wrap>
  );
}
