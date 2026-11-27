export type StockHealthStatus = 'SAFE' | 'LOW_STOCK' | 'OUT_OF_STOCK';

export type MovementType =
  | 'STOCK_IN'
  | 'STOCK_OUT'
  | 'RETURN_IN'
  | 'RETURN_OUT'
  | 'OPNAME_ADJUSTMENT';

export interface InventoryKpi {
  total_sku: number;
  safe_count: number;
  low_stock_count: number;
  out_of_stock_count: number;
  total_valuation_rp: number;
}

export interface InventoryItem extends Record<string, unknown> {
  id: string;
  category_id: string;
  category_name: string;
  name: string;
  default_unit: string;
  min_stock_level: number;
  current_stock: number;
  average_unit_cost: number;
  total_valuation_rp: number;
  stock_health: StockHealthStatus;
  is_active: boolean;
  modify_at: string;
}

export interface InventorySummaryResponse {
  kpi: InventoryKpi;
  items: InventoryItem[];
}

export interface InventorySummaryQuery {
  category_id?: string;
  stock_health?: StockHealthStatus;
  search?: string;
  is_active?: boolean;
}

export interface CreateMovementPayload extends Record<string, unknown> {
  item_id: string;
  movement_type: 'STOCK_IN' | 'STOCK_OUT' | 'RETURN_IN' | 'RETURN_OUT';
  quantity: number;
  unit_cost?: number;
  supplier_id?: string | null;
  customer_id?: string | null;
  installation_id?: string | null;
  reference_no?: string;
  notes?: string;
  transaction_date?: string;
}

export interface CreateStockOpnamePayload extends Record<string, unknown> {
  item_id: string;
  actual_physical_stock: number;
  reference_no?: string;
  notes: string;
  transaction_date?: string;
}

export interface InventoryLedgerItem extends Record<string, unknown> {
  id: string;
  item_id: string;
  item_name: string;
  default_unit: string;
  movement_type: MovementType;
  quantity: number;
  delta_quantity: number;
  balance_before: number;
  balance_after: number;
  unit_cost: number;
  average_unit_cost_after: number;
  total_cost_value: number;
  stock_health: StockHealthStatus;
  supplier_id?: string | null;
  supplier_name?: string | null;
  customer_id?: string | null;
  customer_name?: string | null;
  installation_id?: string | null;
  installation_name?: string | null;
  reference_no: string;
  notes: string;
  transaction_date: string;
  created_at: string;
  created_by: string;
}

export interface StockCardResponse {
  item: InventoryItem;
  total_movements: number;
  movements: InventoryLedgerItem[];
}

export interface StockCardQuery {
  movement_type?: MovementType;
  start_date?: string;
  end_date?: string;
  sort_order?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}
