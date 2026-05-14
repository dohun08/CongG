import { axiosInstance } from '@/lib/axiosInstance';
import type {
  ApiResponse,
  GameResultCreateRequest,
  GameResultCreateResponse,
  CommentaryRequest,
  CommentaryResponse,
  LeaderboardResponse,
} from '@/types/api';

export const gameApi = {
  /**
   * 게임 결과 저장
   */
  saveGameResult: async (
    request: GameResultCreateRequest
  ): Promise<GameResultCreateResponse> => {
    const response = await axiosInstance.post<ApiResponse<GameResultCreateResponse>>(
      '/api/game/result',
      request
    );
    return response.data.data;
  },

  /**
   * 게임 결과에 대한 해설 생성
   */
  createCommentary: async (
    request: CommentaryRequest
  ): Promise<CommentaryResponse> => {
    const response = await axiosInstance.post<ApiResponse<CommentaryResponse>>(
      '/api/game/commentary',
      request
    );
    return response.data.data;
  },

  /**
   * 부자콩쥐 리더보드 조회 (WIN 결과 상위 N명)
   */
  getLeaderboard: async (limit = 5): Promise<LeaderboardResponse> => {
    const response = await axiosInstance.get<ApiResponse<LeaderboardResponse>>(
      `/api/game/leaderboard?limit=${limit}`
    );
    return response.data.data;
  },
};
