// ==========================================
// Finance / Tax Types (src/modules/finance/tax/types/index.ts)
// ==========================================

export type TaxStatus = 'Unpaid' | 'Paid';
export type TaxpayerType = 'Individual' | 'Corporate';
export type TaxAlertStatus = 'PAID' | 'EXEMPT' | 'NORMAL' | 'WARNING_H7' | 'OVERDUE';

export interface TaxSettings {
  id: string;
  scheme_name: string;
  rate: number;                // Pecahan desimal 0.0050
  rate_percent: number;        // Persentase 0.50
  taxpayer_type: TaxpayerType; // 'Individual' | 'Corporate'
  tax_free_threshold: number;  // Default 500000000 untuk Individual, 0 untuk Corporate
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
  taxpayer_type: TaxpayerType;
  tax_free_threshold: number;
  ytd_revenue_before_period: number;
  ytd_cumulative_revenue: number;
  taxable_revenue: number;
  remaining_tax_free_quota: number;
  threshold_usage_percent: number;
  is_tax_exempt: boolean;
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
  taxpayer_type?: TaxpayerType;
  tax_free_threshold?: number;
  description?: string;
}

export interface TaxAnnualMonthRow {
  month: number;
  month_name: string;
  realized_sales_count: number;
  gross_revenue: number;
  cumulative_ytd_revenue: number;
  taxable_revenue: number;
  tax_amount: number;
  status: TaxStatus;
  is_tax_exempt: boolean;
  billing_code: string;
  payment_date: string | null;
}

export interface TaxAnnualTotals {
  total_sales_count: number;
  total_gross_revenue: number;
  total_taxable_revenue: number;
  total_tax_payable: number;
  total_tax_paid: number;
  total_tax_unpaid: number;
}

export interface TaxAnnualRecapResponse {
  year: number;
  taxpayer_type: TaxpayerType;
  scheme_name: string;
  tax_rate: number;
  tax_rate_percent: number;
  tax_free_threshold: number;
  months: TaxAnnualMonthRow[];
  totals: TaxAnnualTotals;
}
