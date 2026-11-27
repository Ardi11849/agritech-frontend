export const ITEM_UNIT_PRESETS = [
  'PCS',
  'KG',
  'GRAM',
  'LITER',
  'ML',
  'PACK',
  'SLAB',
  'ROLL',
  'BOTOL',
] as const;

export type ItemUnitPreset = typeof ITEM_UNIT_PRESETS[number];

export interface ItemCategoryItem extends Record<string, unknown> {
  id: string;
  name: string;
  description: string;
  is_active: boolean;
  item_count: number;
  active_item_count: number;
  created_at: string;
  created_by?: string | null;
  modify_at: string;
  modify_by?: string | null;
}

export interface CreateItemCategoryPayload extends Record<string, unknown> {
  name: string;
  description?: string;
  is_active?: boolean;
}

export type UpdateItemCategoryPayload = CreateItemCategoryPayload;

export interface ItemCategoryListParams {
  search?: string;
  is_active?: boolean;
}

export interface MasterItem extends Record<string, unknown> {
  id: string;
  category_id: string;
  category_name: string;
  name: string;
  default_unit: string;
  min_stock_level: number;
  current_stock?: number;
  average_unit_cost?: number;
  stock_health?: 'SAFE' | 'LOW_STOCK' | 'OUT_OF_STOCK';
  is_active: boolean;
  created_at: string;
  created_by?: string | null;
  modify_at: string;
  modify_by?: string | null;
}

export interface CreateMasterItemPayload extends Record<string, unknown> {
  category_id: string;
  name: string;
  default_unit?: string;
  min_stock_level?: number;
  is_active?: boolean;
}

export type UpdateMasterItemPayload = CreateMasterItemPayload;

export interface MasterItemListParams {
  category_id?: string;
  search?: string;
  is_active?: boolean;
}

export interface ItemStats {
  totalItems: number;
  totalCategories: number;
  minStockItems: number;
  activeItems: number;
}
