export const PLAY_POLICY_TITLE_YEAR1 = "1년차 정책 선택";
export const PLAY_POLICY_TITLE_YEAR2 = "2년차 정책 선택";
export const PLAY_POLICY_TITLE_YEAR3 = "3년차 정책 선택";
export const PLAY_POLICY_TITLE = PLAY_POLICY_TITLE_YEAR1;
export const PLAY_POLICY_PROMPT = "기업을 살릴 정책을 하나 골라주세요!";

export const PLAY_POLICY_BACKGROUND_SRC = "/assets/playBg.svg";
export const PLAY_POLICY_SCROLL_SRC = "/assets/scroll.svg";
export const PLAY_POLICY_SCROLL_BOTTOM_SRC = "/assets/scroll_bottom.svg";
export const PLAY_POLICY_AUDIO_SRC = "/audio/policy.mp3";

export interface PlayPolicyItem {
  id: string;
  title: string;
  description: string[];
  effect: string;
  iconSrc: string;
  effectOperating: number;
  effectInterest: number;
  sideEffectOperating?: number;
  sideEffectInterest?: number;
}

const POLICY_ICON_OPEN_BOOK = "/icons/open-book.svg";
const POLICY_ICON_SEARCH = "/icons/search.svg";
const POLICY_ICON_HOME = "/icons/home.svg";

export const PLAY_POLICY_YEAR1_ITEMS: PlayPolicyItem[] = [
  {
    id: "year1-deregulation",
    title: "규제완화",
    description: [
      "기업 활동을 옥죄던 규제를",
      "한 번에 풀어 영업이익을",
      "단숨에 끌어올린다",
    ],
    effect: "영업+40 · 다음해 이자+35",
    iconSrc: POLICY_ICON_OPEN_BOOK,
    effectOperating: 40,
    effectInterest: 0,
    sideEffectInterest: 35,
  },
  {
    id: "year1-employment-support",
    title: "고용유지 지원",
    description: [
      "보조금으로 직원 해고를 막아",
      "조직 안정을 지킨다",
      "효과는 작지만 부작용도 없다",
    ],
    effect: "영업+10 · 이자+10",
    iconSrc: POLICY_ICON_HOME,
    effectOperating: 10,
    effectInterest: 10,
  },
  {
    id: "year1-emergency-bailout",
    title: "긴급구제금융",
    description: [
      "정부가 직접 자금을 투입해",
      "당장의 파산은 막지만",
      "이자 부담이 크게 늘어난다",
    ],
    effect: "이자+50 · 다음해 이자+30",
    iconSrc: POLICY_ICON_SEARCH,
    effectOperating: 0,
    effectInterest: 50,
    sideEffectInterest: 30,
  },
];

export const PLAY_POLICY_YEAR2_ITEMS: PlayPolicyItem[] = [
  {
    id: "year2-ma",
    title: "인수합병",
    description: [
      "경쟁사를 인수해 시장 지위를",
      "끌어올리고 이자 부담은",
      "구조조정으로 줄인다",
    ],
    effect: "영업+60 · 이자-30",
    iconSrc: POLICY_ICON_OPEN_BOOK,
    effectOperating: 60,
    effectInterest: -30,
  },
  {
    id: "year2-rnd",
    title: "연구개발 투자",
    description: [
      "당장의 이익은 줄지만",
      "기술 경쟁력에 투자해",
      "다음해 영업이익이 크게 오른다",
    ],
    effect: "영업+40 · 다음해 영업+30",
    iconSrc: POLICY_ICON_HOME,
    effectOperating: 40,
    effectInterest: 10,
    sideEffectOperating: 30,
  },
  {
    id: "year2-emergency-bailout",
    title: "긴급구제금융",
    description: [
      "두번째 구제금융에 의존한다",
      "당장은 버티지만 다음해",
      "이자 부담이 또 커진다",
    ],
    effect: "이자+50 · 다음해 이자+30",
    iconSrc: POLICY_ICON_SEARCH,
    effectOperating: 0,
    effectInterest: 50,
    sideEffectInterest: 30,
  },
];

export const PLAY_POLICY_YEAR3_ITEMS: PlayPolicyItem[] = [
  {
    id: "year3-liquidation",
    title: "파산정리",
    description: [
      "부실 사업을 정리하고",
      "체질을 완전히 바꾼다",
      "마지막 한 방의 결단",
    ],
    effect: "영업+100 · 이자-40",
    iconSrc: POLICY_ICON_OPEN_BOOK,
    effectOperating: 100,
    effectInterest: -40,
  },
  {
    id: "year3-ma",
    title: "인수합병",
    description: [
      "경쟁사를 인수해",
      "마지막 성장 동력을 확보하고",
      "이자도 함께 줄인다",
    ],
    effect: "영업+60 · 이자-30",
    iconSrc: POLICY_ICON_HOME,
    effectOperating: 60,
    effectInterest: -30,
  },
  {
    id: "year3-emergency-bailout",
    title: "긴급구제금융",
    description: [
      "끝까지 정부 지원에 의존한다",
      "당장은 살아남지만",
      "이자 부담은 그대로 남는다",
    ],
    effect: "이자+50",
    iconSrc: POLICY_ICON_SEARCH,
    effectOperating: 0,
    effectInterest: 50,
  },
];

export const PLAY_POLICY_ALL_ITEMS: PlayPolicyItem[] = [
  ...PLAY_POLICY_YEAR1_ITEMS,
  ...PLAY_POLICY_YEAR2_ITEMS,
  ...PLAY_POLICY_YEAR3_ITEMS,
];

export function findPolicyById(id: string | undefined): PlayPolicyItem | undefined {
  if (!id) {
    return undefined;
  }

  return PLAY_POLICY_ALL_ITEMS.find((item) => item.id === id);
}

export const PLAY_POLICY_ITEMS: PlayPolicyItem[] = PLAY_POLICY_YEAR1_ITEMS;
