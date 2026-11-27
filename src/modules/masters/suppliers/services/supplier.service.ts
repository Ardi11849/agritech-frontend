import { get, post, put, del } from '@/modules/core/api/axios';
import {
  SupplierItem,
  CreateSupplierPayload,
  UpdateSupplierPayload,
  SupplierListParams,
} from '../types';

interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
  error?: string;
}

/**
 * Mengambil daftar pemasok / supplier
 */
export const getSuppliers = async (
  params?: SupplierListParams
): Promise<SupplierItem[]> => {
  const query = new URLSearchParams();
  if (params?.category) query.append('category', params.category);
  if (params?.search) query.append('search', params.search);
  if (params?.is_active !== undefined) query.append('is_active', String(params.is_active));

  const endpoint = `/api/v1/masters/suppliers${query.toString() ? `?${query.toString()}` : ''}`;
  const response = await get<ApiResponse<SupplierItem[]>>(endpoint);
  return response.data || [];
};

/**
 * Mengambil detail pemasok berdasarkan ID
 */
export const getSupplierById = async (id: string): Promise<SupplierItem> => {
  const response = await get<ApiResponse<SupplierItem>>(`/api/v1/masters/suppliers/${id}`);
  return response.data;
};

/**
 * Mendaftarkan pemasok baru
 */
export const createSupplier = async (
  payload: CreateSupplierPayload
): Promise<SupplierItem> => {
  const response = await post<ApiResponse<SupplierItem>>('/api/v1/masters/suppliers', payload);
  return response.data;
};

/**
 * Memperbarui data pemasok
 */
export const updateSupplier = async (
  id: string,
  payload: UpdateSupplierPayload
): Promise<SupplierItem> => {
  const response = await put<ApiResponse<SupplierItem>>(`/api/v1/masters/suppliers/${id}`, payload);
  return response.data;
};

/**
 * Menghapus data pemasok
 */
export const deleteSupplier = async (id: string): Promise<void> => {
  await del<ApiResponse<null>>(`/api/v1/masters/suppliers/${id}`);
};
