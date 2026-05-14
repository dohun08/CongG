import { axiosInstance } from '@/lib/axiosInstance';
import type { ApiResponse, PolicyYearResponse } from '@/types/api';

export const policyApi = {
  /**
   * 특정 연도의 정책 목록 조회
   * @param year - 조회할 연도 (1, 2, 3)
   */
  getPoliciesByYear: async (year: number): Promise<PolicyYearResponse> => {
    const response = await axiosInstance.get<ApiResponse<PolicyYearResponse>>(
      `/api/policy/year/${year}`
    );
    return response.data.data;
  },
};
