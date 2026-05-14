import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { GameTransitionContext } from "@/components/ui/game-transition/context";

import {
  INITIAL_BALANCE_STATE,
  MINIGAME_HIGH_SCORE_THRESHOLD,
  computeMinigameOperatingDelta,
  type PlayBalanceState,
} from "@/constants/play-balance";
import {
  PLAY_GAME2_BACKGROUND_SRC,
  PLAY_GAME2_GRID_COLUMNS,
  PLAY_GAME2_GRID_ROWS,
  PLAY_GAME2_ITEM_SEED_SRC,
  PLAY_GAME2_ITEM_STONE_SRC,
  PLAY_GAME2_ITEM_WEED_SRC,
  PLAY_GAME2_STONE_PART_SRC,
  PLAY_GAME2_SCORE_LABEL,
  PLAY_GAME2_SCORE_SEED_GAIN,
  PLAY_GAME2_SCORE_STONE_PENALTY,
  PLAY_GAME2_SUCCESS_SCORE,
  PLAY_GAME2_SUCCESS_TEXT,
  PLAY_GAME2_TARGET_TEXT,
  PLAY_GAME2_TIME_LIMIT_SECONDS,
  PLAY_GAME2_WALL_MAX_BREAK_CLICKS,
  PLAY_GAME2_WALL_MIN_BREAK_CLICKS,
  PLAY_GAME2_WALL_CRACKED_SRC,
  PLAY_GAME2_WALL_DEFAULT_SRC,
  PLAY_GAME2_WEED_RUB_STEP,
  PLAY_GAME2_WEED_RUB_TARGET,
  PLAY_GAME2_WEED_TO_SEED_CHANCE,
} from "@/constants/play-game2";
import GameStamp from "@/components/ui/game-stamp";
import * as S from "./style";

type WallState = "default" | "cracked" | "broken";
type FieldItem = "stone" | "weed" | "seed" | null;

interface FieldCell {
  wallClicks: number;
  wallBreakClicks: number;
  item: FieldItem;
  weedRub: number;
}

interface PointerPoint {
  x: number;
  y: number;
}

interface DirtParticle {
  id: number;
  src: string;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rotate: number;
  size: number;
  delay: number;
  duration: number;
}

const PARTICLE_COUNT = 8;
const PARTICLE_LIFETIME_MS = 1200;
const BRICK_HIT_SOUND_SRC = "/audio/stone.mp3";
const LEAF_PART_SRC = "/assets/leaf_part.svg";
const LEAF_HIT_SOUND_SRC = "/audio/leaf.mp3";
const LEAF_EFFECT_MIN_INTERVAL_MS = 90;

const pickRevealedItem = (): Exclude<FieldItem, null> => {
  const roll = Math.random();

  if (roll < 0.4) {
    return "stone";
  }

  if (roll < 0.8) {
    return "weed";
  }

  return "seed";
};

const randomWallBreakClicks = () =>
  Math.floor(
    Math.random() * (PLAY_GAME2_WALL_MAX_BREAK_CLICKS - PLAY_GAME2_WALL_MIN_BREAK_CLICKS + 1),
  ) + PLAY_GAME2_WALL_MIN_BREAK_CLICKS;

const getWallCrackClicks = (wallBreakClicks: number) => Math.max(1, wallBreakClicks - 1);

export default function PlayGame2Page() {
  const { transitionTo } = useContext(GameTransitionContext);
  const location = useLocation();
  const incomingBalance = useMemo<PlayBalanceState>(
    () => ((location.state ?? INITIAL_BALANCE_STATE) as PlayBalanceState),
    [location.state],
  );
  const totalBrickCount = PLAY_GAME2_GRID_COLUMNS * PLAY_GAME2_GRID_ROWS;

  const [score, setScore] = useState(0);
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(PLAY_GAME2_TIME_LIMIT_SECONDS);
  const [gameStatus, setGameStatus] = useState<"playing" | "success" | "timeout">("playing");
  const hasTransitionedRef = useRef(false);
  const stampTimerRef = useRef<number>(0);
  const [stampResult, setStampResult] = useState<"clear" | "fail" | null>(null);
  const [cells, setCells] = useState<FieldCell[]>(() =>
    Array.from({ length: totalBrickCount }, () => ({
      wallClicks: 0,
      wallBreakClicks: randomWallBreakClicks(),
      item: null,
      weedRub: 0,
    })),
  );
  const activeWeedIndexRef = useRef<number | null>(null);
  const activeWeedPointerIdRef = useRef<number | null>(null);
  const lastWeedPointRef = useRef<PointerPoint | null>(null);
  const lastLeafEffectAtRef = useRef(0);
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const particleIdRef = useRef(0);
  const [particles, setParticles] = useState<DirtParticle[]>([]);

  const spawnDirtParticles = (originRect: DOMRect, src: string = PLAY_GAME2_STONE_PART_SRC) => {
    const fieldEl = fieldRef.current;

    if (!fieldEl) {
      return;
    }

    const fieldRect = fieldEl.getBoundingClientRect();
    const centerX = originRect.left - fieldRect.left + originRect.width / 2;
    const centerY = originRect.top - fieldRect.top + originRect.height / 2;

    const created: DirtParticle[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
      const angle = (i / PARTICLE_COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.7;
      const speed = 80 + Math.random() * 130;
      created.push({
        id: particleIdRef.current++,
        src,
        x: centerX,
        y: centerY,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed * 0.7 - (20 + Math.random() * 50),
        rotate: (Math.random() - 0.5) * 1080,
        size: 4 + Math.random() * 8,
        delay: Math.random() * 60,
        duration: 700 + Math.random() * 350,
      });
    }

    setParticles((prev) => [...prev, ...created]);

    const ids = new Set(created.map((p) => p.id));
    window.setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
    }, PARTICLE_LIFETIME_MS);
  };

  const isPlaying = gameStatus === "playing";

  const wallStates = useMemo<WallState[]>(() => {
    return cells.map((cell) => {
      const clickCount = cell.wallClicks;
      const crackClicks = getWallCrackClicks(cell.wallBreakClicks);

      if (clickCount >= cell.wallBreakClicks) {
        return "broken";
      }

      if (clickCount >= crackClicks) {
        return "cracked";
      }

      return "default";
    });
  }, [cells]);

  useEffect(() => {
    if (gameStatus !== "playing") {
      return;
    }

    if (score >= PLAY_GAME2_SUCCESS_SCORE) {
      setGameStatus("success");
      return;
    }
  }, [gameStatus, score]);

  useEffect(() => {
    if (gameStatus !== "playing") {
      return;
    }

    if (timeLeftSeconds > 0) {
      const timerId = window.setInterval(() => {
        setTimeLeftSeconds((currentSeconds) => {
          if (currentSeconds <= 1) {
            window.clearInterval(timerId);
            return 0;
          }

          return currentSeconds - 1;
        });
      }, 1000);

      return () => {
        window.clearInterval(timerId);
      };
    }

    setGameStatus(score >= PLAY_GAME2_SUCCESS_SCORE ? "success" : "timeout");
  }, [gameStatus, score, timeLeftSeconds]);

  useEffect(() => {
    if (gameStatus === "playing") {
      return;
    }

    if (hasTransitionedRef.current) {
      return;
    }
    hasTransitionedRef.current = true;

    const succeeded = gameStatus === "success";
    setStampResult(succeeded ? "clear" : "fail");

    const opDelta = computeMinigameOperatingDelta(succeeded, score);
    const nextOpProfit = incomingBalance.operatingProfit + opDelta + (incomingBalance.pendingOperatingSideEffect ?? 0);
    const nextInterest = incomingBalance.interestExpense + (incomingBalance.pendingInterestSideEffect ?? 0);
    const nextState: PlayBalanceState = {
      ...incomingBalance,
      operatingProfit: nextOpProfit,
      interestExpense: nextInterest,
      pendingOperatingSideEffect: undefined,
      pendingInterestSideEffect: undefined,
      game2Score: score,
      game2Succeeded: succeeded,
      year2Icr: nextInterest > 0 ? nextOpProfit / nextInterest : 0,
      year2MiniResult: succeeded ? 'SUCCESS' : score >= MINIGAME_HIGH_SCORE_THRESHOLD ? 'HIGH' : 'LOW',
    };

    stampTimerRef.current = window.setTimeout(() => {
      transitionTo("/play/checkpoint", {
        replace: true,
        state: {
          nextPath: "/play/policy-3",
          balance: nextState,
          previousBalance: incomingBalance,
        },
      });
    }, 1200);
  }, [gameStatus, incomingBalance, score, transitionTo]);

  const stopWeedRub = () => {
    activeWeedIndexRef.current = null;
    activeWeedPointerIdRef.current = null;
    lastWeedPointRef.current = null;
  };

  const handleBrickClick = (
    targetIndex: number,
    event: import("react").MouseEvent<HTMLButtonElement>,
  ) => {
    if (!isPlaying) {
      return;
    }

    spawnDirtParticles(event.currentTarget.getBoundingClientRect());

    const hitSound = new Audio(BRICK_HIT_SOUND_SRC);
    void hitSound.play().catch(() => {});

    setCells((previous) => {
      const target = previous[targetIndex];

      if (!target || target.wallClicks >= target.wallBreakClicks) {
        return previous;
      }

      const next = [...previous];
      const nextWallClicks = target.wallClicks + 1;

      next[targetIndex] = {
        ...target,
        wallClicks: nextWallClicks,
        item:
          nextWallClicks >= target.wallBreakClicks && target.item === null
            ? pickRevealedItem()
            : target.item,
      };

      return next;
    });
  };

  const handleRevealedItemClick = (targetIndex: number) => {
    if (!isPlaying) {
      return;
    }

    setCells((previous) => {
      const target = previous[targetIndex];

      if (!target) {
        return previous;
      }

      if (target.item === "stone") {
        setScore((prevScore) => prevScore - PLAY_GAME2_SCORE_STONE_PENALTY);
        const next = [...previous];
        next[targetIndex] = {
          ...target,
          item: null,
        };
        return next;
      }

      if (target.item === "seed") {
        setScore((prevScore) => prevScore + PLAY_GAME2_SCORE_SEED_GAIN);
        const next = [...previous];
        next[targetIndex] = {
          ...target,
          item: null,
        };
        return next;
      }

      return previous;
    });
  };

  const advanceWeedRub = (targetIndex: number) => {
    if (!isPlaying) {
      return;
    }

    let shouldClear = false;

    setCells((previous) => {
      const target = previous[targetIndex];

      if (!target || target.item !== "weed") {
        return previous;
      }

      const nextRub = Math.min(PLAY_GAME2_WEED_RUB_TARGET, target.weedRub + PLAY_GAME2_WEED_RUB_STEP);
      shouldClear = nextRub >= PLAY_GAME2_WEED_RUB_TARGET;

      const next = [...previous];
      next[targetIndex] = {
        ...target,
        weedRub: shouldClear ? 0 : nextRub,
        item: shouldClear
          ? Math.random() < PLAY_GAME2_WEED_TO_SEED_CHANCE
            ? "seed"
            : null
          : "weed",
      };

      return next;
    });

    if (shouldClear) {
      stopWeedRub();
    }
  };

  const handleWeedPointerDown = (
    targetIndex: number,
    event: import("react").PointerEvent<HTMLButtonElement>,
  ) => {
    if (!isPlaying) {
      return;
    }

    stopWeedRub();
    activeWeedIndexRef.current = targetIndex;
    activeWeedPointerIdRef.current = event.pointerId;
    lastWeedPointRef.current = { x: event.clientX, y: event.clientY };

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleWeedPointerMove = (
    targetIndex: number,
    event: import("react").PointerEvent<HTMLButtonElement>,
  ) => {
    if (!isPlaying) {
      return;
    }

    if (activeWeedIndexRef.current !== targetIndex) {
      return;
    }

    if (activeWeedPointerIdRef.current !== event.pointerId) {
      return;
    }

    if ((event.buttons & 1) !== 1) {
      return;
    }

    const lastPoint = lastWeedPointRef.current;
    const currentPoint = { x: event.clientX, y: event.clientY };

    if (lastPoint) {
      const distance = Math.hypot(currentPoint.x - lastPoint.x, currentPoint.y - lastPoint.y);

      if (distance < 2) {
        return;
      }
    }

    lastWeedPointRef.current = currentPoint;

    const now = performance.now();
    if (now - lastLeafEffectAtRef.current >= LEAF_EFFECT_MIN_INTERVAL_MS) {
      lastLeafEffectAtRef.current = now;
      spawnDirtParticles(event.currentTarget.getBoundingClientRect(), LEAF_PART_SRC);
      const leafSound = new Audio(LEAF_HIT_SOUND_SRC);
      void leafSound.play().catch(() => {});
    }

    advanceWeedRub(targetIndex);
  };

  const handleWeedPointerUp = (event: import("react").PointerEvent<HTMLButtonElement>) => {
    if (activeWeedPointerIdRef.current === event.pointerId) {
      stopWeedRub();
    }
  };

  const handleWeedLostPointerCapture = () => {
    stopWeedRub();
  };

  return (
    <S.Wrap $backgroundSrc={PLAY_GAME2_BACKGROUND_SRC}>
<S.TimerText>{`${timeLeftSeconds}s`}</S.TimerText>
      <S.GameStatusBanner $status={gameStatus}>
        {gameStatus === "playing" ? PLAY_GAME2_TARGET_TEXT : PLAY_GAME2_SUCCESS_TEXT}
      </S.GameStatusBanner>
      <S.ScoreBadge>
        <S.ScoreLabel>{PLAY_GAME2_SCORE_LABEL}</S.ScoreLabel>
        <S.ScoreValue>{score}</S.ScoreValue>
      </S.ScoreBadge>

      <S.FieldArea ref={fieldRef}>
        <S.BrickBoardViewport>
          <S.BrickBoard>
            {wallStates.map((wallState, index) => {
              const isBroken = wallState === "broken";
              const item = cells[index]?.item ?? null;
              const weedRub = cells[index]?.weedRub ?? 0;
              const brickImageSrc =
                wallState === "cracked" ? PLAY_GAME2_WALL_CRACKED_SRC : PLAY_GAME2_WALL_DEFAULT_SRC;

              const revealedItemSrc =
                item === "stone"
                  ? PLAY_GAME2_ITEM_STONE_SRC
                  : item === "seed"
                    ? PLAY_GAME2_ITEM_SEED_SRC
                    : item === "weed"
                      ? PLAY_GAME2_ITEM_WEED_SRC
                      : "";

              return (
                <S.BrickCell key={`brick-${index}`}>
                  {!isBroken ? (
                    <S.BrickButton
                      type="button"
                      aria-label={`벽돌 ${index + 1}`}
                      onClick={(event) => handleBrickClick(index, event)}
                      disabled={!isPlaying}
                    >
                      <S.BrickImage src={brickImageSrc} alt="" aria-hidden="true" draggable={false} />
                    </S.BrickButton>
                  ) : item === "weed" ? (
                    <S.ItemButton
                      type="button"
                      aria-label={`잡초 ${index + 1}`}
                      onPointerDown={(event) => handleWeedPointerDown(index, event)}
                      onPointerMove={(event) => handleWeedPointerMove(index, event)}
                      onPointerUp={handleWeedPointerUp}
                      onPointerCancel={stopWeedRub}
                      onLostPointerCapture={handleWeedLostPointerCapture}
                      disabled={!isPlaying}
                    >
                      <S.ItemImage src={revealedItemSrc} alt="" aria-hidden="true" draggable={false} />
                      <S.WeedProgressTrack>
                        <S.WeedProgressFill $value={weedRub} />
                      </S.WeedProgressTrack>
                    </S.ItemButton>
                  ) : item ? (
                    <S.ItemButton
                      type="button"
                      aria-label={`${item === "stone" ? "돌" : "씨앗"} ${index + 1}`}
                      onClick={() => handleRevealedItemClick(index)}
                      disabled={!isPlaying}
                    >
                      <S.ItemImage src={revealedItemSrc} alt="" aria-hidden="true" draggable={false} />
                    </S.ItemButton>
                  ) : (
                    <S.BrokenCell />
                  )}
                </S.BrickCell>
              );
            })}
          </S.BrickBoard>
        </S.BrickBoardViewport>

        <S.ParticleLayer>
          {particles.map((particle) => (
            <S.Particle
              key={particle.id}
              src={particle.src}
              alt=""
              aria-hidden="true"
              draggable={false}
              style={{
                left: `${particle.x - particle.size / 2}px`,
                top: `${particle.y - particle.size / 2}px`,
                animationDelay: `${particle.delay}ms`,
                animationDuration: `${particle.duration}ms`,
                ["--dx" as never]: `${particle.dx}px`,
                ["--dy" as never]: `${particle.dy}px`,
                ["--rotate" as never]: `${particle.rotate}deg`,
                ["--size" as never]: `${particle.size}px`,
              }}
            />
          ))}
        </S.ParticleLayer>
      </S.FieldArea>

      {stampResult && <GameStamp result={stampResult} />}
    </S.Wrap>
  );
}
