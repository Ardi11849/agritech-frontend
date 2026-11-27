import { get, post, put, del } from '@/modules/core/api/axios';
import {
  MasterItem,
  CreateMasterItemPayload,
  UpdateMasterItemPayload,
  MasterItemListParams,
} from '../types';

interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
  error?: string;
}

/**
 * Mengambil daftar master barang / katalog
 */
export const getMasterItems = async (
  params?: MasterItemListParams
): Promise<MasterItem[]> => {
  const query = new URLSearchParams();
  if (params?.category_id) query.append('category_id', params.category_id);
  if (params?.search) query.append('search', params.search);
  if (params?.is_active !== undefined) query.append('is_active', String(params.is_active));

  const endpoint = `/api/v1/masters/items${query.toString() ? `?${query.toString()}` : ''}`;
  const response = await get<ApiResponse<MasterItem[]>>(endpoint);
  return response.data || [];
};

/**
 * Mengambil detail master barang berdasarkan ID
 */
export const getMasterItemById = async (id: string): Promise<MasterItem> => {
  const response = await get<ApiResponse<MasterItem>>(`/api/v1/masters/items/${id}`);
  return response.data;
};

/**
 * Membuat master barang baru
 */
export const createMasterItem = async (
  payload: CreateMasterItemPayload
): Promise<MasterItem> => {
  const response = await post<ApiResponse<MasterItem>>('/api/v1/masters/items', payload);
  return response.data;
};

/**
 * Memperbarui master barang
 */
export const updateMasterItem = async (
  id: string,
  payload: UpdateMasterItemPayload
): Promise<MasterItem> => {
  const response = await put<ApiResponse<MasterItem>>(`/api/v1/masters/items/${id}`, payload);
  return response.data;
};

/**
 * Menghapus master barang
 */
export const deleteMasterItem = async (id: string): Promise<void> => {
  await del<ApiResponse<null>>(`/api/v1/masters/items/${id}`);
};
