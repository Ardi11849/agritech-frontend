// ==========================================
// Finance / HPP Types (src/modules/finance/hpp/types/index.ts)
// ==========================================

export interface HppSummaryKPI {
  total_cumulative_hpp: number;
  total_cumulative_revenue: number;
  total_cumulative_shipping_subsidy: number;
  total_cumulative_net_profit: number;
  average_profit_margin_percent: number;
  profitable_sessions_count: number;
  loss_sessions_count: number;
}

export interface HppSessionItem extends Record<string, unknown> {
  session_id: string;
  session_name: string;
  plant_name: string;
  plant_variety: string;
  location_id: string;
  location_name: string;
  status: 'Active' | 'Completed';
  start_date: string;
  end_date: string;
  harvest_date: string | null;
  duration_days: number;
  total_holes: number;
  waste_qty: number;
  waste_percentage: number;
  direct_costs: number;
  allocated_shared_costs: number;
  allocated_asset_costs: number;
  allocated_costs: number;
  total_hpp: number;
  total_revenue: number;
  total_shipping_subsidy: number;
  net_revenue: number;
  net_profit: number;
  profit_margin_percent: number;
  effective_yield_kg: number;
  cost_per_kg: number;
  net_revenue_per_kg: number;
  profit_per_kg: number;
  is_snapshot_locked: boolean;
  hpp_snapshot_locked_at: string | null;
}

export interface HppListResponse {
  kpi: HppSummaryKPI;
  items: HppSessionItem[];
}

export interface HppListQuery {
  location_id?: string;
  status?: 'Active' | 'Completed';
  search?: string;
  date?: string;
  sort_order?: 'asc' | 'desc';
}

export interface HppSnapshotInfo {
  final_hpp: number | null;
  final_revenue: number | null;
  final_shipping_subsidy: number | null;
  final_net_profit: number | null;
  locked_at: string | null;
  locked_by: string | null;
}

export interface RHPPDirectPurchaseItem {
  purchase_item_id: string;
  purchase_id: string;
  invoice_number: string;
  transaction_date: string;
  item_name: string;
  category: string;
  unit: string;
  quantity: number;
  total_cost: number;
  allocation_type: 'Direct';
}

export interface RHPPAllocatedPurchaseItem {
  purchase_item_id: string;
  purchase_id: string;
  invoice_number: string;
  transaction_date: string;
  item_name: string;
  category: string;
  allocation_type: 'Shared' | 'Asset';
  item_total_cost: number;
  allocation_days: number;
  daily_rate: number;
  overlap_days: number;
  overlap_start_date: string;
  overlap_end_date: string;
  average_ratio_percent: number;
  allocated_cost: number;
}

export interface RHPPRealizedSaleItem {
  sale_id: string;
  sale_number: string;
  sale_date: string;
  customer_name: string;
  unit: string;
  quantity: number;
  price_per_unit: number;
  gross_revenue: number;
  discount: number;
  total_revenue: number;
  seller_shipping_subsidy: number;
  net_proceeds: number;
  payment_status: 'Lunas' | 'Piutang';
}

export interface RHPPDetailReport {
  summary: HppSessionItem;
  snapshot: HppSnapshotInfo;
  direct_purchase_items: RHPPDirectPurchaseItem[];
  allocated_purchase_items: RHPPAllocatedPurchaseItem[];
  realized_sales: RHPPRealizedSaleItem[];
}
