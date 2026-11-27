import { get, post, put, del, type ApiResponse } from '@/modules/core/api/axios';
import {
  SaleItem,
  SaleListResponse,
  SaleListQuery,
  CreateSalePayload,
  UpdateSalePayload,
} from '../types';

export const getSales = async (params?: SaleListQuery): Promise<SaleListResponse> => {
  const query = new URLSearchParams();
  if (params?.session_id && params.session_id !== 'Semua') query.append('session_id', params.session_id);
  if (params?.location_id && params.location_id !== 'Semua') query.append('location_id', params.location_id);
  if (params?.customer_id && params.customer_id !== 'Semua') query.append('customer_id', params.customer_id);
  if (params?.status && params.status !== 'Semua') query.append('status', params.status);
  if (params?.payment_status && params.payment_status !== 'Semua') query.append('payment_status', params.payment_status);
  if (params?.start_date) query.append('start_date', params.start_date);
  if (params?.end_date) query.append('end_date', params.end_date);
  if (params?.search) query.append('search', params.search);
  if (params?.sort_order) query.append('sort_order', params.sort_order);

  const endpoint = `/api/v1/finance/sales${query.toString() ? `?${query.toString()}` : ''}`;
  const response = await get<ApiResponse<SaleListResponse>>(endpoint);
  return response.data;
};

export const getSaleById = async (id: string): Promise<SaleItem> => {
  const response = await get<ApiResponse<SaleItem>>(`/api/v1/finance/sales/${id}`);
  return response.data;
};

export const createSale = async (payload: CreateSalePayload): Promise<SaleItem> => {
  const response = await post<ApiResponse<SaleItem>>('/api/v1/finance/sales', payload);
  return response.data;
};

export const updateSale = async (id: string, payload: UpdateSalePayload): Promise<SaleItem> => {
  const response = await put<ApiResponse<SaleItem>>(`/api/v1/finance/sales/${id}`, payload);
  return response.data;
};

export const deleteSale = async (id: string): Promise<void> => {
  await del<ApiResponse<void>>(`/api/v1/finance/sales/${id}`);
};
