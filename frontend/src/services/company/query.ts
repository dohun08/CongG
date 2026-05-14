import { useQuery } from '@tanstack/react-query';
import { companyApi } from './api';

export const useCompanyPopularQuery = () => {
  return useQuery({
    queryKey: ['company', 'popular'],
    queryFn: () => companyApi.getPopular(),
    staleTime: 1000 * 60 * 5,
  });
};

export const useCompanySearchQuery = (keyword: string) => {
  return useQuery({
    queryKey: ['company', 'search', keyword],
    queryFn: () => companyApi.search(keyword),
    enabled: keyword.trim().length > 0,
    staleTime: 1000 * 30,
  });
};

export const useCompanyDetailQuery = (corpCode: string, corpName: string) => {
  return useQuery({
    queryKey: ['company', 'detail', corpCode],
    queryFn: () => companyApi.getDetail(corpCode, corpName),
    enabled: Boolean(corpCode),
    staleTime: 1000 * 60 * 5,
  });
};
