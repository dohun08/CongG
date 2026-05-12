import { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { GameTransitionContext } from "@/components/ui/game-transition/context";
import Button from "@/components/ui/button";
import {
  INITIAL_BALANCE_STATE,
  type PlayBalanceState,
  computeMinigameOperatingDelta,
} from "@/constants/play-balance";
import {
  PLAY_GAME3_BACKGROUND_SRC,
  PLAY_GAME3_CONTROL_HINT,
  PLAY_GAME3_DOTE_RICE_IMAGE_SRC,
  PLAY_GAME3_GAUGE_LABEL,
  PLAY_GAME3_RICE_IMAGE_SRC,
} from "@/constants/play-game3";
import GameStamp from "@/components/ui/game-stamp";
import * as S from "./style";
import * as G from "@/pages/play/game2/style";

const RICE_PART_SRC = "/assets/rice_part.svg";

const GAME_DURATION_S = 20;
const SUCCESS_COUNT = 3;
const HIGH_COUNT = 2;

const BAR_WIDTH_BY_PHASE = [0, 16, 13, 10] as const;

const ACCEL_RIGHT   = 280;
const ACCEL_LEFT    = 160;
const MAX_VEL_RIGHT =  80;
const MAX_VEL_LEFT  = -55;

type Particle = { id: number; x: number; y: number; dx: number; dy: number; rot: number; delay: number };

function randomRicePos(barWidth: number) {
  return 10 + Math.random() * (90 - barWidth);
}

export default function PlayGame3Page() {
  const { transitionTo } = useContext(GameTransitionContext);
  const location = useLocation();
  const balance = useMemo<PlayBalanceState>(
    () => ((location.state ?? INITIAL_BALANCE_STATE) as PlayBalanceState),
    [location.state],
  );

  const [barLeft, setBarLeft]           = useState(10);
  const [barWidth, setBarWidth]         = useState(16);
  const [ricePos, setRicePos]           = useState(60);
  const [gauge, setGauge]               = useState(0);
  const [harvestCount, setHarvestCount] = useState(0);
  const [timeLeft, setTimeLeft]         = useState(GAME_DURATION_S);
  const [particles, setParticles]       = useState<Particle[]>([]);

  const [endingBalance, setEndingBalance]   = useState<PlayBalanceState | null>(null);
  const [curtainVisible, setCurtainVisible] = useState(false);
  const [sceneVisible, setSceneVisible]     = useState(false);
  const [stampResult, setStampResult]       = useState<"clear" | "fail" | null>(null);

  const gsRef        = useRef({ barLeft: 10, barVel: 0, ricePos: 60, gauge: 0, harvestCount: 0, t: GAME_DURATION_S, isDown: false, prevTs: 0, done: false });
  const rafRef       = useRef(0);
  const endCalledRef = useRef(false);
  const particleId   = useRef(0);
  const wrapRef      = useRef<HTMLElement>(null);
  const trackRef     = useRef<HTMLDivElement>(null);
  const riceImgRef   = useRef<HTMLImageElement>(null);

  const spawnParticles = useCallback(() => {
    const riceEl = riceImgRef.current;
    const wrapEl = wrapRef.current;
    if (!riceEl || !wrapEl) return;

    const ir = riceEl.getBoundingClientRect();
    const wr = wrapEl.getBoundingClientRect();
    const baseX = ir.left - wr.left;
    const baseY = ir.top  - wr.top;

    // 파티클마다 벼 이미지 전체 면적에서 개별 랜덤 위치
    const batch: Particle[] = Array.from({ length: 22 }, (_, i) => ({
      id:    particleId.current++,
      x:     baseX + ir.width  * (0.05 + Math.random() * 0.7),
      y:     baseY + ir.height * (0.1  + Math.random() * 0.4),
      dx:    Math.round(-70 + Math.random() * 140),
      dy:    Math.round(40  + Math.random() * 100),
      rot:   Math.round(-200 + Math.random() * 400),
      delay: i * 20,
    }));

    setParticles(prev => [...prev, ...batch]);
    const ids = new Set(batch.map(p => p.id));
    window.setTimeout(() => {
      setParticles(prev => prev.filter(p => !ids.has(p.id)));
    }, 1000);
  }, []);

  const endGame = useCallback(
    (count: number) => {
      if (endCalledRef.current) return;
      endCalledRef.current = true;
      const succeeded = count >= SUCCESS_COUNT;
      const score     = count >= SUCCESS_COUNT ? 90 : count >= HIGH_COUNT ? 75 : 20;
      const opDelta   = computeMinigameOperatingDelta(succeeded, score);
      const newBalance = { ...balance, operatingProfit: balance.operatingProfit + opDelta };
      setStampResult(succeeded ? "clear" : "fail");
      window.setTimeout(() => {
        setEndingBalance(newBalance);
      }, 1200);
    },
    [balance],
  );

  useEffect(() => {
    if (!endingBalance) return;
    setCurtainVisible(true);
    const t1 = window.setTimeout(() => setSceneVisible(true), 3200);
    return () => window.clearTimeout(t1);
  }, [endingBalance]);

  const handleGoToResult = () => {
    if (!endingBalance) return;
    transitionTo("/play/result", { state: endingBalance });
  };

  useEffect(() => {
    const g = gsRef.current;
    g.prevTs  = performance.now();
    g.ricePos = randomRicePos(BAR_WIDTH_BY_PHASE[1]);
    setRicePos(g.ricePos);

    const loop = (ts: number) => {
      const dt = Math.min(ts - g.prevTs, 50);
      g.prevTs = ts;
      const nd = dt / 1000;
      if (g.done) return;

      const elapsed = GAME_DURATION_S - g.t;
      const phase   = elapsed < 7 ? 1 : elapsed < 14 ? 2 : 3;
      const bw      = BAR_WIDTH_BY_PHASE[phase];

      g.t = Math.max(0, g.t - nd);

      const maxLeft = 100 - bw;
      if (g.isDown) {
        g.barVel = Math.min(MAX_VEL_RIGHT, g.barVel + ACCEL_RIGHT * nd);
      } else {
        g.barVel = Math.max(MAX_VEL_LEFT,  g.barVel - ACCEL_LEFT  * nd);
      }
      g.barLeft += g.barVel * nd;
      if (g.barLeft <= 0)       { g.barLeft = 0;       if (g.barVel < 0) g.barVel = 0; }
      if (g.barLeft >= maxLeft) { g.barLeft = maxLeft; if (g.barVel > 0) g.barVel = 0; }

      const hit = g.ricePos >= g.barLeft && g.ricePos <= g.barLeft + bw;

      g.gauge = hit
        ? Math.min(100, g.gauge + 40 * nd)
        : Math.max(0,   g.gauge - 26 * nd);

      if (g.gauge >= 100) {
        g.gauge = 0;
        g.harvestCount++;
        g.ricePos = randomRicePos(bw);
        setRicePos(g.ricePos);
        setHarvestCount(g.harvestCount);
        spawnParticles();

        if (g.harvestCount >= SUCCESS_COUNT) {
          g.done = true;
          endGame(g.harvestCount);
          return;
        }
      }

      setBarLeft(g.barLeft);
      setBarWidth(bw);
      setGauge(g.gauge);
      setTimeLeft(Math.ceil(g.t));

      if (g.t <= 0) {
        g.done = true;
        endGame(g.harvestCount);
        return;
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [endGame, spawnParticles]);

  return (
    <S.Wrap
      ref={wrapRef}
      $backgroundSrc={PLAY_GAME3_BACKGROUND_SRC}
      onPointerDown={() => { gsRef.current.isDown = true; }}
      onPointerUp={() => { gsRef.current.isDown = false; }}
      onPointerLeave={() => { gsRef.current.isDown = false; }}
      style={{ userSelect: "none", touchAction: "none", cursor: "pointer" }}
    >
      <S.TimerText>{timeLeft}</S.TimerText>
      <S.RiceImage ref={riceImgRef} src={PLAY_GAME3_RICE_IMAGE_SRC} alt="" aria-hidden />

      {particles.map(p => (
        <S.RiceParticle
          key={p.id}
          src={RICE_PART_SRC}
          alt=""
          aria-hidden
          $x={p.x} $y={p.y} $dx={p.dx} $dy={p.dy} $rot={p.rot} $delay={p.delay}
        />
      ))}

      <S.Panels>
        <S.ControlPanel>
          <S.HintText>{PLAY_GAME3_CONTROL_HINT}</S.HintText>
          <S.SliderTrack ref={trackRef}>
            <S.SliderFill $widthPercent={barWidth} $leftPercent={barLeft} />
            <S.DoteRice
              src={PLAY_GAME3_DOTE_RICE_IMAGE_SRC}
              alt=""
              aria-hidden
              $leftPercent={ricePos}
            />
          </S.SliderTrack>
        </S.ControlPanel>
        <S.GaugePanel>
          <S.GaugeHeader>
            <S.GaugeLabel>{PLAY_GAME3_GAUGE_LABEL}</S.GaugeLabel>
            <S.GaugeValue>수확: {harvestCount}개</S.GaugeValue>
          </S.GaugeHeader>
          <S.GaugeTrack>
            <S.GaugeFill $widthPercent={gauge} />
          </S.GaugeTrack>
        </S.GaugePanel>
      </S.Panels>

      {stampResult && !endingBalance && <GameStamp result={stampResult} />}

      {endingBalance && (
        <G.EndingCurtainLayer aria-hidden={!curtainVisible} $visible={curtainVisible}>
          <G.EndingCurtain $visible={curtainVisible} />

          {sceneVisible && (
            <G.EndingCredits>
              <G.EndingStageTitle>3년간의 여정 완료</G.EndingStageTitle>

              <G.EndingNarration>
                <G.EndingNarrationLine $delay={0}>3년간의 정책 선택이 모두 끝났습니다.</G.EndingNarrationLine>
                <G.EndingNarrationLine $delay={220}>콩쥐는 주어진 환경에서 최선을 다했습니다.</G.EndingNarrationLine>
                <G.EndingNarrationLine $delay={440}>이자보상배율이 팥쥐(3.0)를 넘었는지 이제 확인할 시간입니다.</G.EndingNarrationLine>
                <G.EndingNarrationLine $delay={660}>선택의 결과는 언제나 숫자로 드러납니다.</G.EndingNarrationLine>
              </G.EndingNarration>

              <G.EndingAction>
                <Button
                  text="결과 확인하기"
                  variant="confirm"
                  width="180px"
                  height="48px"
                  fontFamily='"AtoZFont", sans-serif'
                  onClick={handleGoToResult}
                />
              </G.EndingAction>
            </G.EndingCredits>
          )}
        </G.EndingCurtainLayer>
      )}
    </S.Wrap>
  );
}
