export const SALE_STATUSES = ['Order', 'Realized'] as const;
export type SaleStatus = (typeof SALE_STATUSES)[number];

export const PAYMENT_STATUSES = ['Lunas', 'Piutang'] as const;
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export const SHIPPING_BORNE_BY_OPTIONS = ['Pembeli', 'Penjual'] as const;
export type ShippingBorneBy = (typeof SHIPPING_BORNE_BY_OPTIONS)[number];

export const SALES_CHANNELS = [
  'Direct',
  'B2B / Restoran',
  'Supermarket',
  'Marketplace',
  'Reseller',
  'WhatsApp',
] as const;

export interface SaleItem extends Record<string, unknown> {
  id: string;
  sale_number: string;
  sale_date: string;
  session_id: string;
  session_name: string;
  plant_name: string;
  location_id: string;
  location_name: string;
  customer_id: string | null;
  customer_name: string;
  sales_channel: string;
  unit: string;
  requested_quantity: number;
  quantity: number;
  fulfillment_rate_percent: number;
  price_per_unit: number;
  gross_revenue: number;
  discount: number;
  total_revenue: number;
  shipping_cost: number;
  shipping_borne_by: ShippingBorneBy;
  seller_shipping_subsidy: number;
  net_proceeds: number;
  status: SaleStatus;
  payment_status: PaymentStatus;
  paid_at: string | null;
  notes: string;
  created_at: string;
  created_by: string;
  modify_at: string;
  modify_by: string;
}

export interface SaleKpi {
  total_realized_revenue: number;
  total_receivable_amount: number;
  total_sold_kg: number;
  total_shipping_subsidy: number;
  order_pipeline_count: number;
}

export interface SaleListResponse {
  kpi: SaleKpi;
  items: SaleItem[];
}

export interface SaleListQuery {
  session_id?: string;
  location_id?: string;
  customer_id?: string;
  status?: SaleStatus | 'Semua';
  payment_status?: PaymentStatus | 'Semua';
  start_date?: string;
  end_date?: string;
  search?: string;
  sort_order?: 'asc' | 'desc';
}

export interface CreateSalePayload extends Record<string, unknown> {
  sale_date?: string;
  session_id: string;
  location_id?: string | null;
  customer_id?: string | null;
  customer_name?: string | null;
  sales_channel?: string;
  unit?: string;
  requested_quantity?: number;
  quantity: number;
  price_per_unit: number;
  discount?: number;
  shipping_cost?: number;
  shipping_borne_by?: ShippingBorneBy;
  status?: SaleStatus;
  payment_status?: PaymentStatus;
  notes?: string;
}

export type UpdateSalePayload = CreateSalePayload;

export interface UpdateSaleStatusPayload extends Record<string, unknown> {
  status: SaleStatus;
}

export interface UpdatePaymentStatusPayload extends Record<string, unknown> {
  payment_status: PaymentStatus;
}
