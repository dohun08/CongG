// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

// Enums
export type ResultType = 'WIN' | 'DRAW' | 'LOSE';
export type MiniGameResult = 'SUCCESS' | 'HIGH' | 'LOW';
export type SideEffectType = 'INTEREST_COST' | 'OPERATING_PROFIT' | 'NONE';

// Policy types
export interface PolicyResponse {
  id: number;
  name: string;
  description: string;
  detailedExplanation: string;
  operatingProfitChange: number;
  interestCostChange: number;
  sideEffectType: SideEffectType;
  sideEffectValue: number;
  sideEffectDescription: string;
}

export interface PolicyYearResponse {
  year: number;
  policies: PolicyResponse[];
}

// Game Result types
export interface GameResultCreateRequest {
  sessionId: string;
  playerName: string;
  resultType: ResultType;
  finalIcr: number;
  year1PolicyId: number;
  year2PolicyId: number;
  year3PolicyId: number;
  year1MiniResult: MiniGameResult;
  year2MiniResult: MiniGameResult;
  year3MiniResult: MiniGameResult;
  year1Icr: number;
  year2Icr: number;
  year3Icr: number;
  year1OperatingProfit: number;
  year2OperatingProfit: number;
  year3OperatingProfit: number;
  year1InterestCost: number;
  year2InterestCost: number;
  year3InterestCost: number;
}

export interface GameResultCreateResponse {
  gameResultId: number;
  message: string;
}

// Commentary types
export interface CommentaryRequest {
  gameResultId: number;
}

export interface CommentaryResponse {
  gameResultId: number;
  commentary: string;
}

// Stats types
export interface StatsResponse {
  totalPlayCount: number;
  winRate: number;
  drawRate: number;
  loseRate: number;
  averageFinalIcr: number;
  mostSelectedPolicy: MostSelectedPolicy;
  policySelectionRate: PolicySelectionRate;
}

export interface MostSelectedPolicy {
  year1: string | null;
  year2: string | null;
  year3: string | null;
}

export interface PolicySelectionRate {
  year1: PolicyRate[];
  year2: PolicyRate[];
  year3: PolicyRate[];
}

export interface PolicyRate {
  policyName: string;
  rate: number;
}

// Leaderboard types
export interface LeaderboardEntry {
  rank: number;
  playerName: string;
  finalIcr: number;
}

export interface LeaderboardResponse {
  entries: LeaderboardEntry[];
}
