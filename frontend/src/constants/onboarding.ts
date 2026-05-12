export const RANKS = [
  { rank: "1위", nickname: "닉네임", score: "1000점" },
  { rank: "2위", nickname: "닉네임", score: "1000점" },
  { rank: "3위", nickname: "닉네임", score: "1000점" },
  { rank: "4위", nickname: "닉네임", score: "1000점" },
  { rank: "5위", nickname: "닉네임", score: "1000점" },
] as const;

export const RICH_RANKS = [
  { rank: "1위", nickname: "콩쥐", score: "9999점" },
  { rank: "2위", nickname: "팥쥐", score: "8500점" },
  { rank: "3위", nickname: "새참상회", score: "7800점" },
  { rank: "4위", nickname: "해님금융", score: "7200점" },
  { rank: "5위", nickname: "달님기업", score: "6900점" },
] as const;

export const HERO_SLIDES = ["/assets/onboarding.svg", "/assets/onboarding2.svg"] as const;

export const OVERLAY_CARDS = [
  { image: "/assets/onboarding.svg", label: "콩쥐" },
  { image: "/assets/onboarding2.svg", label: "기업" },
] as const;

export const SLIDE_DESCRIPTIONS = [
  {
    hero:
      "콩쥐 시점으로 2년 경영 시뮬레이션을 진행하며\n정책 선택과 미니게임 결과에 따라 기업의 운명이 달라집니다.\n직접 선택하고 결과를 확인하며 좀비기업 구조를 체험해보세요.",
    intro:
      "콩쥐 시나리오에서는 1년차·2년차 정책 선택, 랜덤 경제 이벤트, 미니게임 결과가 반영되어 기업 상태가 변화합니다.",
  },
  {
    hero:
      "기업 재무 데이터를 기반으로 이자보상배율과 위험 점수를 계산해\n정상·재무위험·좀비위험을 직관적으로 확인할 수 있습니다.\n지표 근거와 해설을 함께 제공해 학습 효율을 높입니다.",
    intro:
      "기업 판독 기능에서는 영업이익, 이자비용, 매출 등 핵심 지표를 입력해 위험도를 분석하고 결과 해설까지 확인할 수 있습니다.",
  },
] as const;

export const HERO_MESSAGE_TEXT = "콩쥐팥쥐를 활용하여 좀비기업 문제를 체험하는 웹사이트입니다.";

export const INTRO_TITLE = "웹을 소개해요";
export const INTRO_TEXT =
  "경제 기사로는 이해하기 어려운 좀비기업 문제를 전래동화 콩쥐팥쥐 이야기로 쉽고 재미있게 체험해보세요. 정책 선택과 미니게임을 통해 기업의 미래를 직접 바꿀 수 있습니다.";

export const FOOTER_BRAND = "콩쥐야 왜울어?";
export const FOOTER_TEXT =
  "주소: 부산광역시 강서구 가락대로 1393 봉림동 15 (46708)\n\nCopyright © 솔빗 all rights reserved.";