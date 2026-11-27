// agritech-frontend/src/modules/reports/types/index.ts

// ============================================================================
// 1. Cashflow Summary (/reports/summary)
// ============================================================================
export type CashflowEntryType = 'INFLOW' | 'OUTFLOW';
export type CashflowTypeFilter = 'ALL' | 'INFLOW' | 'OUTFLOW';
export type SortOrder = 'ASC' | 'DESC';

export interface CashflowSummaryQuery {
  start_date?: string; // YYYY-MM-DD
  end_date?: string;   // YYYY-MM-DD
  location_id?: string;
  type_filter?: CashflowTypeFilter;
  realized_only?: boolean;
  search?: string;
  sort_order?: SortOrder;
}

export interface CashflowPeriodMeta {
  start_date: string;
  end_date: string;
  location_id: string | null;
  realized_only: boolean;
}

export interface CashflowSummaryKpi {
  total_gross_sales: number;
  total_shipping_subsidy: number;
  total_inflow: number;
  total_outflow: number;
  net_cashflow: number;
  profit_margin_percent: number;
  inflow_count: number;
  outflow_count: number;
  total_entries: number;
}

export interface CashflowLedgerEntry extends Record<string, unknown> {
  id: string;
  date: string;
  entry_type: CashflowEntryType;
  category: string;
  reference_number: string;
  counterparty: string;
  location_id: string;
  location_name: string;
  description: string;
  gross_amount: number;
  shipping_subsidy: number;
  amount: number;
  status: 'Order' | 'Realized' | null;
  payment_status: 'Lunas' | 'Piutang' | null;
  target_path: string;
}

export interface CashflowSummaryResponse {
  period: CashflowPeriodMeta;
  kpi: CashflowSummaryKpi;
  entries: CashflowLedgerEntry[];
}

// ============================================================================
// 2. Audit Trail (/reports/audit)
// ============================================================================
export type AuditAction = 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'LOCK' | 'ADJUST' | 'INSERT';

export interface AuditLogQuery {
  module?: string; // Single or comma-separated: "PURCHASES,SALES"
  action?: AuditAction;
  username?: string;
  search?: string;
  start_date?: string; // YYYY-MM-DD
  end_date?: string;   // YYYY-MM-DD
  limit?: number;      // 1..500, default 200
  offset?: number;     // >= 0, default 0
}

export interface AuditLogItem extends Record<string, unknown> {
  id: string;
  user_id: string | null;
  username: string;
  action: AuditAction;
  module: string;
  target_id: string;
  description: string;
  old_data: Record<string, unknown> | null;
  new_data: Record<string, unknown> | null;
  ip_address: string | null;
  created_at: string; // ISO-8601 UTC
}

export interface AuditLogListResponse {
  total_count: number;
  limit: number;
  offset: number;
  items: AuditLogItem[];
}

// ============================================================================
// 3. AI Audit Intelligence (/reports/ai-audit)
// ============================================================================
export type AnomalySeverity = 'critical' | 'warning' | 'info';
export type AnomalyCategory = 'PURCHASE' | 'HPP' | 'SALES' | 'INVENTORY';

export interface AiAuditScanQuery {
  category?: AnomalyCategory;
}

export interface AiAuditStats {
  health_score: number; // 0..100
  critical: number;
  warning: number;
  info: number;
  total_anomalies: number;
  total_impact_rp: number;
  scanned_at: string; // ISO-8601 UTC
}

export interface AiAuditInsight extends Record<string, unknown> {
  id: string;
  category: AnomalyCategory;
  type: AnomalySeverity;
  title: string;
  message: string;
  suggestion: string;
  impact_value: number;
  related_id?: string;
  target_path?: string;
  detected_at?: string;
}

export interface AiAuditScanResponse {
  stats: AiAuditStats;
  insights: AiAuditInsight[];
}
