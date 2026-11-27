// agritech-frontend/src/modules/reports/summary/services/summary.service.ts
import { get, ApiResponse } from '@/modules/core/api/axios';
import { CashflowSummaryQuery, CashflowSummaryResponse } from '../../types';

export const getCashflowSummary = async (
  query?: CashflowSummaryQuery
): Promise<ApiResponse<CashflowSummaryResponse>> => {
  const params = new URLSearchParams();
  if (query?.start_date) params.append('start_date', query.start_date);
  if (query?.end_date) params.append('end_date', query.end_date);
  if (query?.location_id) params.append('location_id', query.location_id);
  if (query?.type_filter && query.type_filter !== 'ALL') params.append('type_filter', query.type_filter);
  if (query?.realized_only !== undefined) params.append('realized_only', String(query.realized_only));
  if (query?.search) params.append('search', query.search);
  if (query?.sort_order) params.append('sort_order', query.sort_order);

  const qs = params.toString();
  const url = qs ? `/api/v1/reports/summary?${qs}` : '/api/v1/reports/summary';
  return get<ApiResponse<CashflowSummaryResponse>>(url);
};
