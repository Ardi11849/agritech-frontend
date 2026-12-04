import { get, put, ApiResponse } from '@/modules/core/api/axios';
import { CompanyProfile, UpdateCompanyProfilePayload } from '../types';

export const companyService = {
  getCompanyProfile: async (): Promise<ApiResponse<CompanyProfile>> => {
    return get<ApiResponse<CompanyProfile>>('/api/v1/masters/company-profile');
  },

  updateCompanyProfile: async (
    payload: UpdateCompanyProfilePayload
  ): Promise<ApiResponse<CompanyProfile>> => {
    return put<ApiResponse<CompanyProfile>>(
      '/api/v1/masters/company-profile',
      payload as unknown as Record<string, unknown>
    );
  },
};
