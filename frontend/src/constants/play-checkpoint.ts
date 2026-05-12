export const PLAY_CHECKPOINT_BACKGROUND_SRC = "/assets/playBg_ground.svg";

export const PLAY_CHECKPOINT_PLAYER_LABEL = "콩쥐(나)";
export const PLAY_CHECKPOINT_RIVAL_LABEL = "팥쥐";
export const PLAY_CHECKPOINT_NEXT_TEXT = "다음";

export const PLAY_CHECKPOINT_RATIO_LABEL = "이자보상배율";
export const PLAY_CHECKPOINT_RATIO_MAX = 3;
export const PLAY_CHECKPOINT_RATIO_ICON_SRC = "/icons/Interest_coverage_ratio.svg";

export const PLAY_CHECKPOINT_STAT_ITEMS = [
  { id: "asset", label: "총자산", iconSrc: "/icons/money_bag.svg" },
  { id: "debt", label: "빚", iconSrc: "/icons/debt.svg" },
  { id: "profit", label: "이익", iconSrc: "/icons/benefit.svg" },
  { id: "interest", label: "이자비용", iconSrc: "/icons/interest.svg" },
] as const;

export const PLAY_CHECKPOINT_RIVAL_STATS = {
  asset: "10000원",
  debt: "10000원",
  profit: "10000원",
  interest: "10000원",
} as const;

export const PLAY_CHECKPOINT_RIVAL_RATIO = 3;

export const PLAY_CHECKPOINT_PABG_IMAGE_SRC = "/assets/pabg.svg";
export const PLAY_CHECKPOINT_CONGG_IMAGE_SRC = "/assets/congg.svg";
