import { get, post, put, del, ApiResponse } from '@/modules/core/api/axios';
import {
  TaxDashboardData,
  TaxDashboardQuery,
  PayTaxPayload,
  UpdateTaxSettingsPayload,
  TaxReport,
  TaxSettings,
  TaxAnnualRecapResponse,
} from '../types';

export const taxService = {
  getTaxDashboard: async (query?: TaxDashboardQuery): Promise<ApiResponse<TaxDashboardData>> => {
    const params: Record<string, string | number | undefined> = {};
    if (query?.month !== undefined) params.month = query.month;
    if (query?.year !== undefined) params.year = query.year;
    if (query?.date) params.date = query.date;

    return get<ApiResponse<TaxDashboardData>>('/api/v1/finance/tax/dashboard', params);
  },

  payTax: async (payload: PayTaxPayload): Promise<ApiResponse<TaxReport>> => {
    return post<ApiResponse<TaxReport>>(
      '/api/v1/finance/tax/pay',
      payload as unknown as Record<string, unknown>
    );
  },

  updateTaxSettings: async (
    payload: UpdateTaxSettingsPayload
  ): Promise<ApiResponse<TaxSettings>> => {
    return put<ApiResponse<TaxSettings>>(
      '/api/v1/finance/tax/settings',
      payload as unknown as Record<string, unknown>
    );
  },

  deleteTaxReport: async (id: string): Promise<ApiResponse<null>> => {
    return del<ApiResponse<null>>(`/api/v1/finance/tax/reports/${id}`);
  },

  getAnnualRecap: async (year?: number): Promise<ApiResponse<TaxAnnualRecapResponse>> => {
    const params: Record<string, number | undefined> = {};
    if (year !== undefined) params.year = year;
    return get<ApiResponse<TaxAnnualRecapResponse>>('/api/v1/finance/tax/annual-recap', params);
  },
};
