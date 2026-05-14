import { useQuery } from '@tanstack/react-query';
import { statsApi } from './api';

/**
 * 게임 통계를 조회하는 쿼리 훅
 */
export const useStatsQuery = () => {
  return useQuery({
    queryKey: ['stats'],
    queryFn: () => statsApi.getStats(),
    staleTime: 1000 * 60, // 1분
    gcTime: 1000 * 60 * 5, // 5분
  });
};

/**
 * 리더보드(부자콩쥐)를 조회하는 쿼리 훅
 */
export const useLeaderboardQuery = (limit: number = 5) => {
  return useQuery({
    queryKey: ['leaderboard', limit],
    queryFn: () => statsApi.getLeaderboard(limit),
    staleTime: 1000 * 30, // 30초
    gcTime: 1000 * 60 * 5, // 5분
  });
};
