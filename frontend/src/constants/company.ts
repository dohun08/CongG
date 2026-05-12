export interface CompanyCardItem {
  id: number;
  name: string;
  displayName: string;
  gauge: number;
  imageUrl: string;
}

export const COMPANY_CARDS: CompanyCardItem[] = [
  { id: 1, name: "새참상회", displayName: "기업 이름", gauge: 92, imageUrl: "/assets/onboarding2.svg" },
  { id: 2, name: "해님금융", displayName: "기업 이름", gauge: 88, imageUrl: "/assets/onboarding2.svg" },
  { id: 3, name: "달님기업", displayName: "기업 이름", gauge: 84, imageUrl: "/assets/onboarding2.svg" },
  { id: 4, name: "한빛전자", displayName: "기업 이름", gauge: 80, imageUrl: "/assets/onboarding2.svg" },
  { id: 5, name: "파도테크", displayName: "기업 이름", gauge: 76, imageUrl: "/assets/onboarding2.svg" },
  { id: 6, name: "바람물산", displayName: "기업 이름", gauge: 72, imageUrl: "/assets/onboarding2.svg" },
  { id: 7, name: "가온식품", displayName: "기업 이름", gauge: 68, imageUrl: "/assets/onboarding2.svg" },
  { id: 8, name: "초록바이오", displayName: "기업 이름", gauge: 64, imageUrl: "/assets/onboarding2.svg" },
  { id: 9, name: "모아건설", displayName: "기업 이름", gauge: 60, imageUrl: "/assets/onboarding2.svg" },
  { id: 10, name: "우리유통", displayName: "기업 이름", gauge: 56, imageUrl: "/assets/onboarding2.svg" },
  { id: 11, name: "청명기획", displayName: "기업 이름", gauge: 52, imageUrl: "/assets/onboarding2.svg" },
  { id: 12, name: "소금데이터", displayName: "기업 이름", gauge: 48, imageUrl: "/assets/onboarding2.svg" },
];

export const COMPANY_POPULAR_CARDS = COMPANY_CARDS.slice(0, 5);

export const COMPANY_SEARCH_PLACEHOLDER = "찾고 싶은 기업을 검색해주세요";
