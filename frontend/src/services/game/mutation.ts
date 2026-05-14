import { useMutation, useQueryClient } from '@tanstack/react-query';
import { gameApi } from './api';
import type {
  GameResultCreateRequest,
  CommentaryRequest,
} from '@/types/api';

/**
 * 게임 결과 저장 mutation 훅
 */
export const useSaveGameResultMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: GameResultCreateRequest) =>
      gameApi.saveGameResult(request),
    onSuccess: () => {
      // 필요시 관련 쿼리 무효화
      queryClient.invalidateQueries({ queryKey: ['gameResult'] });
    },
  });
};

/**
 * 게임 해설 생성 mutation 훅
 */
export const useCreateCommentaryMutation = () => {
  return useMutation({
    mutationFn: (request: CommentaryRequest) =>
      gameApi.createCommentary(request),
  });
};
