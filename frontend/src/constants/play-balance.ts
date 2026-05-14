export const STARTING_OPERATING_PROFIT = 50;
export const STARTING_INTEREST_EXPENSE = 100;

export const RIVAL_INTEREST_COVERAGE = 3.0;
export const WIN_THRESHOLD = 3.0;
export const ZOMBIE_THRESHOLD = 1.0;

export const MINIGAME_SUCCESS_GAIN = 20;
export const MINIGAME_HIGH_SCORE_GAIN = 5;
export const MINIGAME_LOW_SCORE_PENALTY = 15;
export const MINIGAME_HIGH_SCORE_THRESHOLD = 70;

export interface PlayBalanceState {
  operatingProfit: number;
  interestExpense: number;
  year1PolicyId?: string;
  year2PolicyId?: string;
  year3PolicyId?: string;
  pendingOperatingSideEffect?: number;
  pendingInterestSideEffect?: number;
  waterScore?: number;
  waterSucceeded?: boolean;
  game2Score?: number;
  game2Succeeded?: boolean;
  year1Icr?: number;
  year2Icr?: number;
  year1MiniResult?: 'SUCCESS' | 'HIGH' | 'LOW';
  year2MiniResult?: 'SUCCESS' | 'HIGH' | 'LOW';
}

export const INITIAL_BALANCE_STATE: PlayBalanceState = {
  operatingProfit: STARTING_OPERATING_PROFIT,
  interestExpense: STARTING_INTEREST_EXPENSE,
};

export function computeMinigameOperatingDelta(succeeded: boolean, score: number): number {
  if (succeeded) {
    return MINIGAME_SUCCESS_GAIN;
  }

  if (score >= MINIGAME_HIGH_SCORE_THRESHOLD) {
    return MINIGAME_HIGH_SCORE_GAIN;
  }

  return -MINIGAME_LOW_SCORE_PENALTY;
}

export function computeInterestCoverage(operatingProfit: number, interestExpense: number): number {
  if (interestExpense <= 0) {
    return Number.POSITIVE_INFINITY;
  }

  return operatingProfit / interestExpense;
}

export function formatInterestCoverage(value: number): string {
  if (!Number.isFinite(value)) {
    return "∞";
  }

  return value.toFixed(2);
}
