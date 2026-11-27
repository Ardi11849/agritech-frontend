import { get, post, del, type ApiResponse } from '@/modules/core/api/axios';
import {
  PurchaseHeaderItem,
  PurchaseListResponse,
  PurchaseListQuery,
  CreatePurchasePayload,
} from '../types';

export const getPurchases = async (params?: PurchaseListQuery): Promise<PurchaseListResponse> => {
  const query = new URLSearchParams();
  if (params?.location_id && params.location_id !== 'Semua') query.append('location_id', params.location_id);
  if (params?.supplier_id && params.supplier_id !== 'Semua') query.append('supplier_id', params.supplier_id);
  if (params?.allocation_type && params.allocation_type !== 'Semua') query.append('allocation_type', params.allocation_type);
  if (params?.session_id && params.session_id !== 'Semua') query.append('session_id', params.session_id);
  if (params?.start_date) query.append('start_date', params.start_date);
  if (params?.end_date) query.append('end_date', params.end_date);
  if (params?.search) query.append('search', params.search);
  if (params?.sort_order) query.append('sort_order', params.sort_order);

  const endpoint = `/api/v1/finance/purchases${query.toString() ? `?${query.toString()}` : ''}`;
  const response = await get<ApiResponse<PurchaseListResponse>>(endpoint);
  return response.data;
};

export const getPurchaseById = async (id: string): Promise<PurchaseHeaderItem> => {
  const response = await get<ApiResponse<PurchaseHeaderItem>>(`/api/v1/finance/purchases/${id}`);
  return response.data;
};

export const createPurchase = async (payload: CreatePurchasePayload): Promise<PurchaseHeaderItem> => {
  const response = await post<ApiResponse<PurchaseHeaderItem>>('/api/v1/finance/purchases', payload);
  return response.data;
};

export const deletePurchase = async (id: string): Promise<void> => {
  await del<ApiResponse<void>>(`/api/v1/finance/purchases/${id}`);
};
