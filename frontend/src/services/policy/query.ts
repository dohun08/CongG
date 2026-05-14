import { useQuery } from '@tanstack/react-query';
import { policyApi } from './api';

/**
 * 특정 연도의 정책 목록을 조회하는 쿼리 훅
 */
export const usePolicyQuery = (year: number) => {
  return useQuery({
    queryKey: ['policy', year],
    queryFn: () => policyApi.getPoliciesByYear(year),
    staleTime: 1000 * 60 * 5, // 5분
    gcTime: 1000 * 60 * 10, // 10분
    enabled: year >= 1 && year <= 3, // 1~3년도만 유효
  });
};
