export const PLAY_WATER_BACKGROUND_SRC = "/assets/playBg_water.svg";
export const PLAY_WATER_SCROLL_SRC = "/assets/old_scroll.svg";

export const PLAY_WATER_TITLE = "밑빠진 독에 물붓기";
export const PLAY_WATER_DESCRIPTION =
  "하늘에서 떨어지는 물을 독에 계속 채우지만, 독의 바닥에 구멍이 있어 물이 끊임없이 새어나간다. 플레이어는 물을 계속 넣어도 독이 쉽게 채워지지 않는 상황을 경험하게 된다.";
export const PLAY_WATER_DRAG_HINT = "물을 드래그해서 장독대에 넣으세요";
export const PLAY_WATER_START_TEXT = "시작";
export const PLAY_WATER_GAUGE_LABEL = "장독대 게이지";
export const PLAY_WATER_GAUGE_ZERO_TEXT = "0%";

export const PLAY_WATER_ICON_ASSET = "/assets/scroll.svg";
export const PLAY_WATER_ICON_DEBT = "/assets/old_scroll.svg";
export const PLAY_WATER_ICON_SALES = "/assets/water.svg";
export const PLAY_WATER_ICON_INTEREST = "/assets/wall_stone2.svg";

export interface PlayWaterStatItem {
  id: string;
  label: string;
  value: string;
  iconSrc: string;
}

export const PLAY_WATER_PLAYER_LABEL = "콩쥐(나)";
export const PLAY_WATER_RIVAL_LABEL = "팥쥐";
export const PLAY_WATER_DROP_SRC = "/assets/water.svg";
export const PLAY_WATER_JAR_AUDIO_SRC = "/audio/water.mp3";

export const PLAY_WATER_DIFFICULTY = 1;
export const PLAY_WATER_TIME_LIMIT_SECONDS = 20;
export const PLAY_WATER_DROP_TARGET_COUNT = 12;
export const PLAY_WATER_DROP_INITIAL_COUNT = 5;
export const PLAY_WATER_DROP_SPAWN_INTERVAL_MS = 450;
export const PLAY_WATER_DROP_MIN_RADIUS = 10;
export const PLAY_WATER_DROP_MAX_RADIUS = 22;
export const PLAY_WATER_DROP_HIT_SCALE = 1.5;
export const PLAY_WATER_DROP_BASE_SIZE = 64;
export const PLAY_WATER_DROP_GAIN = 8;
export const PLAY_WATER_FILL_ANIMATION_MS = 2000;
export const PLAY_WATER_GRAVITY_Y = 0.1;
export const PLAY_WATER_DROP_RESTITUTION = 0.72;
export const PLAY_WATER_DROP_FRICTION = 0.02;
export const PLAY_WATER_DROP_FRICTION_AIR = 0.001;
export const PLAY_WATER_FLOOR_BOUNCE_MIN_VELOCITY = 1.2;
export const PLAY_WATER_FLOOR_BOUNCE_FORCE = 0.0065;
export const PLAY_WATER_FLOOR_SPLASH_FORCE = 0.0025;
export const PLAY_WATER_FLOOR_SPLASH_COUNT = 3;
export const PLAY_WATER_SPLASH_MIN_RADIUS = 5;
export const PLAY_WATER_SPLASH_MAX_RADIUS = 9;
export const PLAY_WATER_SPLASH_RESTITUTION = 0.68;
export const PLAY_WATER_SPLASH_FRICTION = 0.01;
export const PLAY_WATER_SPLASH_FRICTION_AIR = 0.03;
export const PLAY_WATER_SPLASH_MIN_VELOCITY = 2.2;
export const PLAY_WATER_SPLASH_MAX_VELOCITY = 5.2;
export const PLAY_WATER_SPLASH_LIFETIME_MS = 900;
export const PLAY_WATER_DROP_REST_SPEED = 0.35;
export const PLAY_WATER_DROP_REST_TIMEOUT_MS = 700;
export const PLAY_WATER_DROP_REST_Y_PADDING = 28;
export const PLAY_WATER_DRAG_STIFFNESS = 0.95;
export const PLAY_WATER_LEAK_PER_SECOND = 1;
export const PLAY_WATER_INACTIVITY_PENALTY_DELAY_MS = 11000;
export const PLAY_WATER_INACTIVITY_PENALTY_AMOUNT = 1;
export const PLAY_WATER_JAR_CAPTURE_SCALE = 0.82;
export const PLAY_WATER_JAR_SPAWN_AVOID_PADDING = 26;

export const PLAY_WATER_STATS: PlayWaterStatItem[] = [
  {
    id: "asset",
    label: "자산",
    value: "10000원",
    iconSrc: PLAY_WATER_ICON_ASSET,
  },
  {
    id: "debt",
    label: "빚",
    value: "10000원",
    iconSrc: PLAY_WATER_ICON_DEBT,
  },
  {
    id: "sales",
    label: "매출",
    value: "10000원",
    iconSrc: PLAY_WATER_ICON_SALES,
  },
  {
    id: "interest",
    label: "이자비용",
    value: "10",
    iconSrc: PLAY_WATER_ICON_INTEREST,
  },
] as const;
