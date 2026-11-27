// agritech-frontend/src/modules/reports/audit/services/audit.service.ts
import { get, ApiResponse } from '@/modules/core/api/axios';
import { AuditLogQuery, AuditLogListResponse } from '../../types';

export const getAuditLogs = async (
  query?: AuditLogQuery
): Promise<ApiResponse<AuditLogListResponse>> => {
  const params = new URLSearchParams();
  if (query?.module) params.append('module', query.module);
  if (query?.action) params.append('action', query.action);
  if (query?.username) params.append('username', query.username);
  if (query?.search) params.append('search', query.search);
  if (query?.start_date) params.append('start_date', query.start_date);
  if (query?.end_date) params.append('end_date', query.end_date);
  if (query?.limit !== undefined) params.append('limit', String(query.limit));
  if (query?.offset !== undefined) params.append('offset', String(query.offset));

  const qs = params.toString();
  const url = qs ? `/api/v1/reports/audit?${qs}` : '/api/v1/reports/audit';
  return get<ApiResponse<AuditLogListResponse>>(url);
};

export const getAuditModules = async (): Promise<ApiResponse<string[]>> => {
  return get<ApiResponse<string[]>>('/api/v1/reports/audit/modules');
};
