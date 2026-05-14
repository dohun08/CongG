import { axiosInstance } from '@/lib/axiosInstance';
import type { ApiResponse, StatsResponse, LeaderboardResponse } from '@/types/api';

export const statsApi = {
  /**
   * 게임 통계 조회
   */
  getStats: async (): Promise<StatsResponse> => {
    const response = await axiosInstance.get<ApiResponse<StatsResponse>>(
      '/api/game/stats'
    );
    return response.data.data;
  },

  /**
   * 리더보드 조회 (부자콩쥐)
   * @param limit - 조회할 상위 개수
   */
  getLeaderboard: async (limit: number): Promise<LeaderboardResponse> => {
    const response = await axiosInstance.get<ApiResponse<LeaderboardResponse>>(
      `/api/game/leaderboard`,
      { params: { limit } }
    );
    return response.data.data;
  },
};
