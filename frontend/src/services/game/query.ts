import { useQuery } from '@tanstack/react-query';
import { gameApi } from './api';

export const useLeaderboardQuery = (limit = 5) => {
  return useQuery({
    queryKey: ['leaderboard', limit],
    queryFn: () => gameApi.getLeaderboard(limit),
    staleTime: 30_000,
  });
};
