import { axiosInstance } from '@/lib/axiosInstance';
import type {
  ApiResponse,
  CompanySearchItem,
  CompanyDetailApiResponse,
  DiagnosisRequest,
  ZombieScoreResult,
} from '@/types/api';

export const companyApi = {
  getPopular: async (): Promise<CompanySearchItem[]> => {
    const response = await axiosInstance.get<ApiResponse<CompanySearchItem[]>>('/api/company/popular');
    return response.data.data;
  },

  search: async (keyword: string): Promise<CompanySearchItem[]> => {
    const response = await axiosInstance.get<ApiResponse<CompanySearchItem[]>>(
      `/api/company/search?q=${encodeURIComponent(keyword)}`
    );
    return response.data.data;
  },

  getDetail: async (corpCode: string, corpName: string): Promise<CompanyDetailApiResponse> => {
    const response = await axiosInstance.get<ApiResponse<CompanyDetailApiResponse>>(
      `/api/company/${corpCode}?corpName=${encodeURIComponent(corpName)}`
    );
    return response.data.data;
  },

  calculate: async (request: DiagnosisRequest): Promise<ZombieScoreResult> => {
    const response = await axiosInstance.post<ApiResponse<ZombieScoreResult>>(
      '/api/diagnosis/calculate',
      request
    );
    return response.data.data;
  },
};
