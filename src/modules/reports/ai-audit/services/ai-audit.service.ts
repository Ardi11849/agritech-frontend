// agritech-frontend/src/modules/reports/ai-audit/services/ai-audit.service.ts
import { get, ApiResponse } from '@/modules/core/api/axios';
import { AiAuditScanQuery, AiAuditScanResponse } from '../../types';

export const runAiAuditScan = async (
  query?: AiAuditScanQuery
): Promise<ApiResponse<AiAuditScanResponse>> => {
  const params = new URLSearchParams();
  if (query?.category) params.append('category', query.category);

  const qs = params.toString();
  const url = qs ? `/api/v1/reports/ai-audit/scan?${qs}` : '/api/v1/reports/ai-audit/scan';
  return get<ApiResponse<AiAuditScanResponse>>(url);
};
