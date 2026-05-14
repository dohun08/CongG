import { useMutation } from '@tanstack/react-query';
import { companyApi } from './api';
import type { DiagnosisRequest } from '@/types/api';

export const useDiagnosisMutation = () => {
  return useMutation({
    mutationFn: (request: DiagnosisRequest) => companyApi.calculate(request),
  });
};
