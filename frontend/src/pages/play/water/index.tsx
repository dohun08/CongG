import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { GameTransitionContext } from "@/components/ui/game-transition/context";
import { Bodies, Body, Engine, Events, Mouse, MouseConstraint, Render, Runner, World } from "matter-js";
import Button from "@/components/ui/button";
import {
  INITIAL_BALANCE_STATE,
  MINIGAME_HIGH_SCORE_THRESHOLD,
  computeMinigameOperatingDelta,
  type PlayBalanceState,
} from "@/constants/play-balance";
import {
  PLAY_WATER_BACKGROUND_SRC,
  PLAY_WATER_DESCRIPTION,
  PLAY_WATER_DRAG_HINT,
  PLAY_WATER_DROP_SRC,
  PLAY_WATER_DROP_BASE_SIZE,
  PLAY_WATER_DROP_INITIAL_COUNT,
  PLAY_WATER_DROP_FRICTION,
  PLAY_WATER_DROP_FRICTION_AIR,
  PLAY_WATER_DROP_GAIN,
  PLAY_WATER_DROP_HIT_SCALE,
  PLAY_WATER_DROP_MAX_RADIUS,
  PLAY_WATER_DROP_MIN_RADIUS,
  PLAY_WATER_DROP_REST_SPEED,
  PLAY_WATER_DROP_REST_TIMEOUT_MS,
  PLAY_WATER_DROP_REST_Y_PADDING,
  PLAY_WATER_DROP_RESTITUTION,
  PLAY_WATER_DROP_SPAWN_INTERVAL_MS,
  PLAY_WATER_DROP_TARGET_COUNT,
  PLAY_WATER_DRAG_STIFFNESS,
  PLAY_WATER_GAUGE_LABEL,
  PLAY_WATER_GAUGE_ZERO_TEXT,
  PLAY_WATER_FLOOR_BOUNCE_MIN_VELOCITY,
  PLAY_WATER_FLOOR_SPLASH_COUNT,
  PLAY_WATER_GRAVITY_Y,
  PLAY_WATER_INACTIVITY_PENALTY_AMOUNT,
  PLAY_WATER_INACTIVITY_PENALTY_DELAY_MS,
  PLAY_WATER_JAR_CAPTURE_SCALE,
  PLAY_WATER_JAR_AUDIO_SRC,
  PLAY_WATER_JAR_SPAWN_AVOID_PADDING,
  PLAY_WATER_LEAK_PER_SECOND,
  PLAY_WATER_SCROLL_SRC,
  PLAY_WATER_START_TEXT,
  PLAY_WATER_SPLASH_FRICTION,
  PLAY_WATER_SPLASH_FRICTION_AIR,
  PLAY_WATER_SPLASH_LIFETIME_MS,
  PLAY_WATER_SPLASH_MAX_RADIUS,
  PLAY_WATER_SPLASH_MAX_VELOCITY,
  PLAY_WATER_SPLASH_MIN_RADIUS,
  PLAY_WATER_SPLASH_MIN_VELOCITY,
  PLAY_WATER_SPLASH_RESTITUTION,
  PLAY_WATER_TIME_LIMIT_SECONDS,
  PLAY_WATER_TITLE,
} from "@/constants/play-water";
import GameStamp from "@/components/ui/game-stamp";
import * as S from "./style";

type StageSize = {
  width: number;
  height: number;
};

type SpawnAvoidRange = {
  minX: number;
  maxX: number;
};

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function pickSpawnX(radius: number, stageWidth: number, avoidRange?: SpawnAvoidRange) {
  const minX = radius;
  const maxX = Math.max(stageWidth - radius, radius);

  if (!avoidRange || maxX <= minX) {
    return randomBetween(minX, maxX);
  }

  const avoidMin = Math.max(avoidRange.minX, minX);
  const avoidMax = Math.min(avoidRange.maxX, maxX);

  if (avoidMax <= minX || avoidMin >= maxX) {
    return randomBetween(minX, maxX);
  }

  const leftMax = Math.max(minX, avoidMin - radius);
  const rightMin = Math.min(maxX, avoidMax + radius);
  const leftSpan = leftMax - minX;
  const rightSpan = maxX - rightMin;

  if (leftSpan <= 0 && rightSpan <= 0) {
    return randomBetween(minX, maxX);
  }

  if (leftSpan > 0 && rightSpan > 0) {
    const pickLeft = Math.random() < leftSpan / (leftSpan + rightSpan);
    return pickLeft ? randomBetween(minX, leftMax) : randomBetween(rightMin, maxX);
  }

  if (leftSpan > 0) {
    return randomBetween(minX, leftMax);
  }

  return randomBetween(rightMin, maxX);
}

function createDropBody(id: number, stageSize: StageSize, avoidRange?: SpawnAvoidRange) {
  const visualRadius = randomBetween(PLAY_WATER_DROP_MIN_RADIUS, PLAY_WATER_DROP_MAX_RADIUS);
  const physicsRadius = visualRadius * PLAY_WATER_DROP_HIT_SCALE;
  const safeWidth = Math.max(stageSize.width, physicsRadius * 2);
  const safeHeight = Math.max(stageSize.height, physicsRadius * 2);
  const x = pickSpawnX(physicsRadius, safeWidth, avoidRange);
  const y = randomBetween(-safeHeight * 0.35, -physicsRadius * 2.2);
  const scale = (visualRadius * 2) / PLAY_WATER_DROP_BASE_SIZE;

  const body = Bodies.circle(x, y, physicsRadius, {
    restitution: PLAY_WATER_DROP_RESTITUTION,
    friction: PLAY_WATER_DROP_FRICTION,
    frictionAir: PLAY_WATER_DROP_FRICTION_AIR,
    label: "drop",
    render: {
      sprite: {
        texture: PLAY_WATER_DROP_SRC,
        xScale: scale,
        yScale: scale,
      },
    },
  });

  body.plugin = { dropId: id, radius: visualRadius };
  return body;
}

function createSplashBody(origin: { x: number; y: number }) {
  const radius = randomBetween(PLAY_WATER_SPLASH_MIN_RADIUS, PLAY_WATER_SPLASH_MAX_RADIUS);
  const scale = (radius * 2) / PLAY_WATER_DROP_BASE_SIZE;

  const body = Bodies.circle(origin.x, origin.y, radius, {
    restitution: PLAY_WATER_SPLASH_RESTITUTION,
    friction: PLAY_WATER_SPLASH_FRICTION,
    frictionAir: PLAY_WATER_SPLASH_FRICTION_AIR,
    label: "splash",
    render: {
      sprite: {
        texture: PLAY_WATER_DROP_SRC,
        xScale: scale,
        yScale: scale,
      },
    },
  });

  body.plugin = {
    splash: true,
    despawnAt: performance.now() + PLAY_WATER_SPLASH_LIFETIME_MS,
  };

  return body;
}

export default function PlayWaterPage() {
  const { transitionTo } = useContext(GameTransitionContext);
  const location = useLocation();
  const incomingBalance = useMemo<PlayBalanceState>(
    () => ((location.state ?? INITIAL_BALANCE_STATE) as PlayBalanceState),
    [location.state],
  );

  const stageRef = useRef<HTMLDivElement | null>(null);
  const physicsRef = useRef<HTMLDivElement | null>(null);
  const jarTargetRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<Engine | null>(null);
  const renderRef = useRef<Render | null>(null);
  const runnerRef = useRef<Runner | null>(null);
  const dropsRef = useRef<Body[]>([]);
  const jarBodyRef = useRef<Body | null>(null);
  const boundsRef = useRef<Body[]>([]);
  const dropIdRef = useRef(0);
  const waterAudioRef = useRef<HTMLAudioElement | null>(null);
  const stageSizeRef = useRef<StageSize>({ width: 0, height: 0 });
  const lastSuccessfulFillAtRef = useRef<number>(Date.now());
  const hasTransitionedRef = useRef(false);
  const stampTimerRef = useRef<number>(0);

  const [stageSize, setStageSize] = useState<StageSize>({ width: 0, height: 0 });
  const [gameStarted, setGameStarted] = useState(false);
  const [gauge, setGauge] = useState(0);
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(PLAY_WATER_TIME_LIMIT_SECONDS);
  const [succeeded, setSucceeded] = useState(false);
  const [stampResult, setStampResult] = useState<"clear" | "fail" | null>(null);

  useEffect(() => {
    const audio = new Audio(PLAY_WATER_JAR_AUDIO_SRC);
    audio.preload = "auto";
    waterAudioRef.current = audio;

    return () => {
      waterAudioRef.current = null;
    };
  }, []);

  useEffect(() => {
    stageSizeRef.current = stageSize;
  }, [stageSize]);

  useEffect(() => {
    if (!gameStarted) {
      return;
    }

    const stage = stageRef.current;

    if (!stage) {
      return;
    }

    const updateSize = () => {
      setStageSize({
        width: stage.clientWidth,
        height: stage.clientHeight,
      });
    };

    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(stage);

    return () => {
      observer.disconnect();
    };
  }, [gameStarted]);

  useEffect(() => {
    if (!gameStarted) {
      return;
    }

    const timerIntervalId = window.setInterval(() => {
      setTimeLeftSeconds((currentSeconds) => {
        if (currentSeconds <= 1) {
          window.clearInterval(timerIntervalId);
          return 0;
        }

        return currentSeconds - 1;
      });
    }, 1000);

    return () => {
      window.clearInterval(timerIntervalId);
    };
  }, [gameStarted]);

  useEffect(() => {
    if (!gameStarted) {
      return;
    }

    if (timeLeftSeconds > 0 && !succeeded) {
      return;
    }

    if (hasTransitionedRef.current) {
      return;
    }
    hasTransitionedRef.current = true;

    setStampResult(succeeded ? "clear" : "fail");

    const opDelta = computeMinigameOperatingDelta(succeeded, gauge);
    const pendingOp = incomingBalance.pendingOperatingSideEffect ?? 0;
    const pendingInt = incomingBalance.pendingInterestSideEffect ?? 0;
    const nextOpProfit = incomingBalance.operatingProfit + opDelta + pendingOp;
    const nextInterest = incomingBalance.interestExpense + pendingInt;
    const nextState: PlayBalanceState = {
      ...incomingBalance,
      operatingProfit: nextOpProfit,
      interestExpense: nextInterest,
      pendingOperatingSideEffect: undefined,
      pendingInterestSideEffect: undefined,
      waterScore: gauge,
      waterSucceeded: succeeded,
      year1Icr: nextInterest > 0 ? nextOpProfit / nextInterest : 0,
      year1MiniResult: succeeded ? 'SUCCESS' : gauge >= MINIGAME_HIGH_SCORE_THRESHOLD ? 'HIGH' : 'LOW',
    };

    stampTimerRef.current = window.setTimeout(() => {
      transitionTo("/play/checkpoint", {
        replace: true,
        state: {
          nextPath: "/play/policy-2",
          balance: nextState,
          previousBalance: incomingBalance,
        },
      });
    }, 1200);
  }, [gameStarted, transitionTo, timeLeftSeconds, succeeded, gauge, incomingBalance]);

  useEffect(() => {
    if (!gameStarted || stageSize.width === 0 || stageSize.height === 0) {
      return;
    }
    const stage = stageRef.current;
    const physicsLayer = physicsRef.current;

    if (!stage || !physicsLayer) {
      return;
    }

    const engine = Engine.create();
    engine.gravity.y = PLAY_WATER_GRAVITY_Y;
    engineRef.current = engine;

    const render = Render.create({
      element: physicsLayer,
      engine,
      options: {
        width: stageSize.width,
        height: stageSize.height,
        wireframes: false,
        background: "transparent",
      },
    });

    render.canvas.style.touchAction = "none";
    render.canvas.style.display = "block";
    render.canvas.style.pointerEvents = "auto";
    renderRef.current = render;
    Render.run(render);

    const runner = Runner.create();
    runnerRef.current = runner;
    Runner.run(runner, engine);

    const bounds: Body[] = [];
    const wallThickness = 60;
    bounds.push(
      Bodies.rectangle(stageSize.width / 2, stageSize.height + wallThickness / 2, stageSize.width, wallThickness, {
        isStatic: true,
        label: "floor",
        render: { visible: false },
      }),
    );
    bounds.push(
      Bodies.rectangle(-wallThickness / 2, stageSize.height / 2, wallThickness, stageSize.height * 2, {
        isStatic: true,
        label: "wall-left",
        render: { visible: false },
      }),
    );
    bounds.push(
      Bodies.rectangle(stageSize.width + wallThickness / 2, stageSize.height / 2, wallThickness, stageSize.height * 2, {
        isStatic: true,
        label: "wall-right",
        render: { visible: false },
      }),
    );
    World.add(engine.world, bounds);
    boundsRef.current = bounds;

    const jarTarget = jarTargetRef.current;
    if (jarTarget) {
      const stageRect = stage.getBoundingClientRect();
      const jarRect = jarTarget.getBoundingClientRect();
      const jarWidth = jarRect.width * PLAY_WATER_JAR_CAPTURE_SCALE;
      const jarHeight = jarRect.height * PLAY_WATER_JAR_CAPTURE_SCALE;
      const jarBody = Bodies.rectangle(
        jarRect.left - stageRect.left + jarRect.width / 2,
        jarRect.top - stageRect.top + jarRect.height / 2,
        jarWidth,
        jarHeight,
        {
          isStatic: true,
          isSensor: true,
          label: "jar",
          render: { visible: false },
        },
      );
      jarBodyRef.current = jarBody;
      World.add(engine.world, jarBody);
    }

    const spawnDrop = () => {
      const jarBody = jarBodyRef.current;
      const avoidRange = jarBody
        ? {
            minX: jarBody.bounds.min.x - PLAY_WATER_JAR_SPAWN_AVOID_PADDING,
            maxX: jarBody.bounds.max.x + PLAY_WATER_JAR_SPAWN_AVOID_PADDING,
          }
        : undefined;
      const body = createDropBody(dropIdRef.current++, stageSizeRef.current, avoidRange);
      dropsRef.current.push(body);
      World.add(engine.world, body);
    };

    const spawnSplash = (origin: { x: number; y: number }) => {
      const splashBody = createSplashBody(origin);
      const velocity = randomBetween(PLAY_WATER_SPLASH_MIN_VELOCITY, PLAY_WATER_SPLASH_MAX_VELOCITY);
      const angle = randomBetween(-Math.PI * 0.85, -Math.PI * 0.15);
      Body.setVelocity(splashBody, {
        x: Math.cos(angle) * velocity,
        y: Math.sin(angle) * velocity,
      });
      dropsRef.current.push(splashBody);
      World.add(engine.world, splashBody);
    };

    dropsRef.current = [];
    for (let index = 0; index < PLAY_WATER_DROP_INITIAL_COUNT; index += 1) {
      spawnDrop();
    }

    const spawnIntervalId = window.setInterval(() => {
      const activeDropCount = dropsRef.current.filter((body) => body.label === "drop").length;
      if (activeDropCount >= PLAY_WATER_DROP_TARGET_COUNT) {
        return;
      }
      spawnDrop();
    }, PLAY_WATER_DROP_SPAWN_INTERVAL_MS);

    const mouse = Mouse.create(render.canvas);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: PLAY_WATER_DRAG_STIFFNESS,
        render: { visible: false },
      },
    });
    World.add(engine.world, mouseConstraint);
    render.mouse = mouse;

    const handleCollision = (event: { pairs: Array<{ bodyA: Body; bodyB: Body }> }) => {
      event.pairs.forEach((pair) => {
        const dropBody = pair.bodyA.label === "drop" ? pair.bodyA : pair.bodyB.label === "drop" ? pair.bodyB : null;
        const jarBody = pair.bodyA.label === "jar" ? pair.bodyA : pair.bodyB.label === "jar" ? pair.bodyB : null;

        if (!dropBody || !jarBody) {
          return;
        }

        lastSuccessfulFillAtRef.current = Date.now();
        setGauge((currentGauge) => {
          const next = Math.min(100, currentGauge + PLAY_WATER_DROP_GAIN);
          if (next >= 100) {
            setSucceeded(true);
          }
          return next;
        });

        if (waterAudioRef.current) {
          waterAudioRef.current.currentTime = 0;
          waterAudioRef.current.play().catch(() => {
            // Browser may block autoplay; ignore.
          });
        }

        World.remove(engine.world, dropBody);
        dropsRef.current = dropsRef.current.filter((body) => body !== dropBody);
        spawnDrop();
      });

      event.pairs.forEach((pair) => {
        const dropBody = pair.bodyA.label === "drop" ? pair.bodyA : pair.bodyB.label === "drop" ? pair.bodyB : null;
        const floorBody =
          pair.bodyA.label === "floor" ? pair.bodyA : pair.bodyB.label === "floor" ? pair.bodyB : null;

        if (!dropBody || !floorBody) {
          return;
        }

        if (Math.abs(dropBody.velocity.y) < PLAY_WATER_FLOOR_BOUNCE_MIN_VELOCITY) {
          return;
        }

        const pluginData = dropBody.plugin as { lastSplashAt?: number; floorHitAt?: number } | undefined;
        const now = performance.now();
        if (pluginData && pluginData.lastSplashAt && now - pluginData.lastSplashAt < 140) {
          return;
        }
        if (pluginData) {
          pluginData.lastSplashAt = now;
          pluginData.floorHitAt = now;
        }

        for (let index = 0; index < PLAY_WATER_FLOOR_SPLASH_COUNT; index += 1) {
          spawnSplash({
            x: dropBody.position.x + randomBetween(-10, 10),
            y: dropBody.position.y - randomBetween(6, 12),
          });
        }

        World.remove(engine.world, dropBody);
        dropsRef.current = dropsRef.current.filter((body) => body !== dropBody);
      });
    };

    const handleBeforeUpdate = () => {
      const { height } = stageSizeRef.current;
      const maxRadius = PLAY_WATER_DROP_MAX_RADIUS * PLAY_WATER_DROP_HIT_SCALE * 2.4;
      const now = performance.now();

      dropsRef.current.forEach((drop) => {
        const pluginData =
          drop.plugin as { splash?: boolean; despawnAt?: number; floorHitAt?: number } | undefined;
        if (pluginData?.splash && pluginData.despawnAt && performance.now() > pluginData.despawnAt) {
          World.remove(engine.world, drop);
          dropsRef.current = dropsRef.current.filter((body) => body !== drop);
          return;
        }

        if (
          drop.label === "drop" &&
          pluginData?.floorHitAt &&
          now - pluginData.floorHitAt > PLAY_WATER_DROP_REST_TIMEOUT_MS &&
          drop.speed < PLAY_WATER_DROP_REST_SPEED &&
          drop.position.y >= height - PLAY_WATER_DROP_REST_Y_PADDING
        ) {
          World.remove(engine.world, drop);
          dropsRef.current = dropsRef.current.filter((body) => body !== drop);
          spawnDrop();
          return;
        }

        if (drop.position.y > height + maxRadius) {
          World.remove(engine.world, drop);
          dropsRef.current = dropsRef.current.filter((body) => body !== drop);
          if (drop.label === "drop") {
            spawnDrop();
          }
        }
      });
    };

    Events.on(engine, "collisionStart", handleCollision);
    Events.on(engine, "beforeUpdate", handleBeforeUpdate);

    return () => {
      Events.off(engine, "collisionStart", handleCollision);
      Events.off(engine, "beforeUpdate", handleBeforeUpdate);
      World.clear(engine.world, false);
      Engine.clear(engine);
      Runner.stop(runner);
      Render.stop(render);
      window.clearInterval(spawnIntervalId);
      if (render.canvas.parentNode) {
        render.canvas.parentNode.removeChild(render.canvas);
      }
      renderRef.current = null;
      runnerRef.current = null;
      engineRef.current = null;
      dropsRef.current = [];
      boundsRef.current = [];
      jarBodyRef.current = null;
    };
  }, [gameStarted, stageSize]);

  useEffect(() => {
    if (!gameStarted) {
      return;
    }

    const leakIntervalId = window.setInterval(() => {
      setGauge((currentGauge) => Math.max(0, currentGauge - PLAY_WATER_LEAK_PER_SECOND));
    }, 1000);

    return () => {
      window.clearInterval(leakIntervalId);
    };
  }, [gameStarted]);

  useEffect(() => {
    if (!gameStarted) {
      return;
    }

    const penaltyIntervalId = window.setInterval(() => {
      const now = Date.now();

      if (now - lastSuccessfulFillAtRef.current < PLAY_WATER_INACTIVITY_PENALTY_DELAY_MS) {
        return;
      }

      setGauge((currentGauge) => Math.max(0, currentGauge - PLAY_WATER_INACTIVITY_PENALTY_AMOUNT));
      lastSuccessfulFillAtRef.current = now;
    }, 500);

    return () => {
      window.clearInterval(penaltyIntervalId);
    };
  }, [gameStarted]);

  const handleStartGame = () => {
    lastSuccessfulFillAtRef.current = Date.now();
    setTimeLeftSeconds(PLAY_WATER_TIME_LIMIT_SECONDS);
    setGauge(0);
    setGameStarted(true);
  };

  return (
    <S.Wrap $backgroundSrc={PLAY_WATER_BACKGROUND_SRC}>
      {!gameStarted ? (
        <S.ModalLayer>
          <S.GameStage ref={stageRef}>
            <S.MissionScroll>
              <S.ScrollWrapper>
                <S.ScrollImage src="/assets/old_scroll.svg" alt="스크롤" />
                <S.ScrollContent>
                  <S.GameDescriptionImage src="/assets/game_description1.svg" alt="게임 설명" />
                  <S.ScrollTitle>{PLAY_WATER_TITLE}</S.ScrollTitle>
                  <S.ScrollDescription>{PLAY_WATER_DESCRIPTION}</S.ScrollDescription>
                  <Button
                    text={PLAY_WATER_START_TEXT}
                    variant="confirm"
                    width="260px"
                    height="40px"
                    fontFamily='"Paperlogy", sans-serif'
                    onClick={handleStartGame}
                  />
                </S.ScrollContent>
              </S.ScrollWrapper>
            </S.MissionScroll>
          </S.GameStage>
        </S.ModalLayer>
      ) : (
        <S.GameStage ref={stageRef}>
          <S.PhysicsLayer ref={physicsRef} />
          <S.TimeBadge>{timeLeftSeconds}초</S.TimeBadge>

          <S.JarWaterArea ref={jarTargetRef}>
            <S.JarWaterLevel $fill={gauge} />
          </S.JarWaterArea>

          <S.GaugeDock>
            <S.GaugeHeader>
              <S.GaugeLabel>{PLAY_WATER_GAUGE_LABEL}</S.GaugeLabel>
              <S.GaugeValue>{gauge === 0 ? PLAY_WATER_GAUGE_ZERO_TEXT : `${gauge}%`}</S.GaugeValue>
            </S.GaugeHeader>
            <S.GaugeTrack>
              <S.GaugeFill $fill={gauge} />
            </S.GaugeTrack>
          </S.GaugeDock>

          {stampResult && <GameStamp result={stampResult} />}
        </S.GameStage>
      )}
    </S.Wrap>
  );
}
