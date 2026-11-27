// ==========================================
// Finance / Tax Types (src/modules/finance/tax/types/index.ts)
// ==========================================

export type TaxStatus = 'Unpaid' | 'Paid';
export type TaxAlertStatus = 'PAID' | 'NORMAL' | 'WARNING_H7' | 'OVERDUE';

export interface TaxSettings {
  id: string;
  scheme_name: string;
  rate: number;         // Pecahan desimal 0.0050
  rate_percent: number; // Persentase 0.50
  description: string;
  modify_at: string;
  modify_by: string;
}

export interface TaxCurrentPeriod {
  report_id: string | null;
  period_month: number;
  period_year: number;
  total_revenue: number;
  realized_sales_count: number;
  tax_rate: number;
  tax_rate_percent: number;
  estimated_tax_amount: number;
  status: TaxStatus;
  deadline_date: string;
  days_remaining: number;
  alert_status: TaxAlertStatus;
  payment_date: string | null;
  billing_code: string;
  notes: string;
}

export interface TaxReport extends Record<string, unknown> {
  id: string;
  period_month: number;
  period_year: number;
  total_revenue: number;
  tax_rate: number;
  tax_rate_percent: number;
  tax_amount: number;
  status: TaxStatus;
  payment_date: string | null;
  billing_code: string;
  notes: string;
  created_at: string;
  created_by: string;
  modify_at: string;
  modify_by: string;
}

export interface TaxDashboardData {
  settings: TaxSettings;
  current_period: TaxCurrentPeriod;
  tax_history: TaxReport[];
}

export interface TaxDashboardQuery {
  month?: number;
  year?: number;
  date?: string;
}

export interface PayTaxPayload {
  period_month: number;
  period_year: number;
  payment_date?: string;
  billing_code: string;
  notes?: string;
}

export interface UpdateTaxSettingsPayload {
  scheme_name: string;
  rate: number; // Pecahan desimal (0.50% -> 0.0050)
  description?: string;
}
