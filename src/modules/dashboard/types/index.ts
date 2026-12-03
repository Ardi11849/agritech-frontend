// agritech-frontend/src/modules/dashboard/types/index.ts

import type { TaxAlertStatus, TaxpayerType } from '@/modules/finance/tax/types';

export interface FinanceStats {
  totalRealizedRevenue: number;
  totalPaidInflow: number;
  totalOutflow: number;
  cashBalance: number;
  totalReceivables: number;
  receivablesCount: number;
}

export interface MonthlyChartPoint {
  year: number;
  month: number; // 1-12
  label: string; // 'Jan', 'Feb', etc.
  salesAmount: number;
  costsAmount: number;
  netAmount: number;
}

export interface ExpiringAllocationAlert {
  id: string;
  invoice_number: string;
  item_name: string;
  allocation_type: string;
  allocation_days: number;
  days_elapsed: number;
  remaining_days: number;
  purchase_date: string;
  total_price: number;
}

export interface CriticalStockAlert {
  item_id: string;
  item_name: string;
  category_name: string;
  current_stock: number;
  min_stock: number;
  default_unit: string;
  stock_health: 'OUT_OF_STOCK' | 'LOW_STOCK';
}

export interface ActiveSessionProgress {
  id: string;
  session_name: string;
  plant_name: string;
  plant_variety: string;
  location_name: string;
  installation_name?: string;
  hst: number;
  target_growth_est_days: number;
  progress_percent: number;
  remaining_days: number;
  phase: string;
  total_holes: number;
  target_yield_kg: number;
  is_ready_harvest: boolean;
  target_ideal_min_ph?: number;
  target_ideal_max_ph?: number;
  target_ideal_min_ppm?: number;
  target_ideal_max_ppm?: number;
}

export interface FarmHealthStats {
  ai_health_score: number;
  critical_anomalies: number;
  warning_anomalies: number;
  active_sessions_count: number;
  reported_today_count: number;
  unreported_today_count: number;
  avg_target_min_ph?: number;
  avg_target_max_ph?: number;
  avg_target_min_ppm?: number;
  avg_target_max_ppm?: number;
  single_active_plant_name?: string;
  single_active_plant_hst?: number;
}

export interface TaxObligationAlert {
  period_month: number;
  period_year: number;
  total_revenue: number;
  taxable_revenue: number;
  estimated_tax_amount: number;
  tax_rate_percent: number;
  taxpayer_type: TaxpayerType;
  deadline_date: string;
  days_remaining: number;
  status: 'Unpaid' | 'Paid';
  alert_status: TaxAlertStatus;
}

export interface QuickTaskFormData {
  title: string;
  priority: 'High' | 'Medium' | 'Low';
  story_points: number;
  due_date: string;
  assigned_to?: string;
  session_id?: string;
}
