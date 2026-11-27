import { get, post, ApiResponse } from '@/modules/core/api/axios';
import {
  HppListResponse,
  HppListQuery,
  RHPPDetailReport,
} from '../types';

export const hppService = {
  getHppAnalysis: async (query?: HppListQuery): Promise<ApiResponse<HppListResponse>> => {
    const params: Record<string, string | number | undefined> = {};
    if (query?.location_id) params.location_id = query.location_id;
    if (query?.status) params.status = query.status;
    if (query?.search) params.search = query.search;
    if (query?.date) params.date = query.date;
    if (query?.sort_order) params.sort_order = query.sort_order;

    return get<ApiResponse<HppListResponse>>('/api/v1/finance/hpp', params);
  },

  getRhppDetail: async (
    sessionId: string,
    date?: string
  ): Promise<ApiResponse<RHPPDetailReport>> => {
    const params: Record<string, string | undefined> = {};
    if (date) params.date = date;

    return get<ApiResponse<RHPPDetailReport>>(`/api/v1/finance/hpp/${sessionId}`, params);
  },

  lockHppSnapshot: async (sessionId: string): Promise<ApiResponse<RHPPDetailReport>> => {
    return post<ApiResponse<RHPPDetailReport>>(`/api/v1/finance/hpp/${sessionId}/lock-snapshot`);
  },
};
