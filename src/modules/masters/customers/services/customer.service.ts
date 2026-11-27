import { get, post, put, del, type ApiResponse } from '@/modules/core/api/axios';
import {
  CustomerItem,
  CreateCustomerPayload,
  UpdateCustomerPayload,
  CustomerListParams,
} from '../types';

/**
 * Mengambil daftar pelanggan / mitra pembeli
 */
export const getCustomers = async (
  params?: CustomerListParams
): Promise<CustomerItem[]> => {
  const query = new URLSearchParams();
  if (params?.category) query.append('category', params.category);
  if (params?.search) query.append('search', params.search);
  if (params?.is_active !== undefined) query.append('is_active', String(params.is_active));

  const endpoint = `/api/v1/masters/customers${query.toString() ? `?${query.toString()}` : ''}`;
  const response = await get<ApiResponse<CustomerItem[]>>(endpoint);
  return response.data || [];
};

/**
 * Mengambil detail pelanggan berdasarkan ID
 */
export const getCustomerById = async (id: string): Promise<CustomerItem> => {
  const response = await get<ApiResponse<CustomerItem>>(`/api/v1/masters/customers/${id}`);
  return response.data;
};

/**
 * Mendaftarkan pelanggan baru
 */
export const createCustomer = async (
  payload: CreateCustomerPayload
): Promise<CustomerItem> => {
  const response = await post<ApiResponse<CustomerItem>>('/api/v1/masters/customers', payload);
  return response.data;
};

/**
 * Memperbarui data pelanggan
 */
export const updateCustomer = async (
  id: string,
  payload: UpdateCustomerPayload
): Promise<CustomerItem> => {
  const response = await put<ApiResponse<CustomerItem>>(`/api/v1/masters/customers/${id}`, payload);
  return response.data;
};

/**
 * Menghapus data pelanggan
 */
export const deleteCustomer = async (id: string): Promise<void> => {
  await del<ApiResponse<null>>(`/api/v1/masters/customers/${id}`);
};
