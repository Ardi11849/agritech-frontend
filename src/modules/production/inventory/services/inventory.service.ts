import { get, post } from '@/modules/core/api/axios';
import {
  InventorySummaryResponse,
  InventorySummaryQuery,
  CreateMovementPayload,
  CreateStockOpnamePayload,
  InventoryLedgerItem,
  StockCardResponse,
  StockCardQuery,
} from '../types';

interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
  error?: string;
}

/**
 * Mengambil ringkasan KPI gudang & daftar posisi saldo stok seluruh barang
 */
export const getInventorySummary = async (
  params?: InventorySummaryQuery
): Promise<InventorySummaryResponse> => {
  const query = new URLSearchParams();
  if (params?.category_id) query.append('category_id', params.category_id);
  if (params?.stock_health) query.append('stock_health', params.stock_health);
  if (params?.search) query.append('search', params.search);
  if (params?.is_active !== undefined) query.append('is_active', String(params.is_active));

  const endpoint = `/api/v1/inventory/summary${query.toString() ? `?${query.toString()}` : ''}`;
  const response = await get<ApiResponse<InventorySummaryResponse>>(endpoint);
  return response.data;
};

/**
 * Mencatat pergerakan mutasi stok secara atomik (STOCK_IN, STOCK_OUT, RETURN_IN, RETURN_OUT)
 */
export const recordMovement = async (
  payload: CreateMovementPayload
): Promise<InventoryLedgerItem> => {
  const response = await post<ApiResponse<InventoryLedgerItem>>(
    '/api/v1/inventory/movements',
    payload
  );
  return response.data;
};

/**
 * Mencatat hasil stok opname fisik dan rekonsiliasi saldo buku besar gudang
 */
export const recordStockOpname = async (
  payload: CreateStockOpnamePayload
): Promise<InventoryLedgerItem> => {
  const response = await post<ApiResponse<InventoryLedgerItem>>(
    '/api/v1/inventory/stock-opname',
    payload
  );
  return response.data;
};

/**
 * Mengambil riwayat kronologis mutasi buku besar kartu stok per barang
 */
export const getStockCard = async (
  itemId: string,
  params?: StockCardQuery
): Promise<StockCardResponse> => {
  const query = new URLSearchParams();
  if (params?.movement_type) query.append('movement_type', params.movement_type);
  if (params?.start_date) query.append('start_date', params.start_date);
  if (params?.end_date) query.append('end_date', params.end_date);
  if (params?.sort_order) query.append('sort_order', params.sort_order);
  if (params?.limit !== undefined) query.append('limit', String(params.limit));
  if (params?.offset !== undefined) query.append('offset', String(params.offset));

  const endpoint = `/api/v1/inventory/items/${itemId}/stock-card${
    query.toString() ? `?${query.toString()}` : ''
  }`;
  const response = await get<ApiResponse<StockCardResponse>>(endpoint);
  return response.data;
};
