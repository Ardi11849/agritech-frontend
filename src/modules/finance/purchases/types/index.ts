export const ALLOCATION_TYPES = ['Direct', 'Shared', 'Asset'] as const;
export type AllocationType = (typeof ALLOCATION_TYPES)[number];

export interface PurchaseItemDetail {
  id: string;
  purchase_id: string;
  line_number: number;
  item_id: string | null;
  item_name: string;
  category: string;
  unit: string;
  quantity: number;
  price_per_unit: number;
  subtotal: number;
  discount: number;
  shipping_cost: number;
  total_cost: number;
  effective_unit_cost: number;
  allocation_type: AllocationType;
  session_id: string | null;
  session_name: string | null;
  allocation_days: number;
  daily_allocation_rate: number;
  is_synced_to_inventory: boolean;
}

export interface PurchaseHeaderItem extends Record<string, unknown> {
  id: string;
  invoice_number: string;
  transaction_date: string;
  supplier_id: string | null;
  supplier_name: string;
  location_id: string;
  location_name: string;
  subtotal_amount: number;
  global_discount: number;
  global_shipping: number;
  total_amount: number;
  item_count: number;
  notes: string;
  items: PurchaseItemDetail[];
  created_at: string;
  created_by: string;
  modify_at: string;
  modify_by: string;
}

export interface PurchaseKpi {
  total_purchases_count: number;
  total_spend_amount: number;
  direct_cost_total: number;
  shared_and_asset_cost_total: number;
}

export interface PurchaseListResponse {
  kpi: PurchaseKpi;
  items: PurchaseHeaderItem[];
}

export interface PurchaseListQuery {
  location_id?: string;
  supplier_id?: string;
  allocation_type?: AllocationType | 'Semua';
  session_id?: string;
  start_date?: string;
  end_date?: string;
  search?: string;
  sort_order?: 'asc' | 'desc';
}

export interface CreatePurchaseItemPayload {
  item_id?: string | null;
  item_name: string;
  category?: string;
  unit?: string;
  quantity: number;
  price_per_unit: number;
  allocation_type: AllocationType;
  session_id?: string | null;
  allocation_days?: number;
}

export interface CreatePurchasePayload extends Record<string, unknown> {
  transaction_date?: string;
  supplier_id?: string | null;
  supplier_name?: string | null;
  location_id: string;
  global_discount?: number;
  global_shipping?: number;
  notes?: string;
  items: CreatePurchaseItemPayload[];
}
