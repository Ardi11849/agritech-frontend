import { get, post, put, del } from '@/modules/core/api/axios';
import {
  ItemCategoryItem,
  CreateItemCategoryPayload,
  UpdateItemCategoryPayload,
  ItemCategoryListParams,
} from '../types';

interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
  error?: string;
}

/**
 * Mengambil daftar kategori barang
 */
export const getItemCategories = async (
  params?: ItemCategoryListParams
): Promise<ItemCategoryItem[]> => {
  const query = new URLSearchParams();
  if (params?.search) query.append('search', params.search);
  if (params?.is_active !== undefined) query.append('is_active', String(params.is_active));

  const endpoint = `/api/v1/masters/item-categories${query.toString() ? `?${query.toString()}` : ''}`;
  const response = await get<ApiResponse<ItemCategoryItem[]>>(endpoint);
  return response.data || [];
};

/**
 * Mengambil detail kategori barang berdasarkan ID
 */
export const getItemCategoryById = async (id: string): Promise<ItemCategoryItem> => {
  const response = await get<ApiResponse<ItemCategoryItem>>(`/api/v1/masters/item-categories/${id}`);
  return response.data;
};

/**
 * Membuat kategori barang baru
 */
export const createItemCategory = async (
  payload: CreateItemCategoryPayload
): Promise<ItemCategoryItem> => {
  const response = await post<ApiResponse<ItemCategoryItem>>(
    '/api/v1/masters/item-categories',
    payload
  );
  return response.data;
};

/**
 * Memperbarui kategori barang
 */
export const updateItemCategory = async (
  id: string,
  payload: UpdateItemCategoryPayload
): Promise<ItemCategoryItem> => {
  const response = await put<ApiResponse<ItemCategoryItem>>(
    `/api/v1/masters/item-categories/${id}`,
    payload
  );
  return response.data;
};

/**
 * Menghapus kategori barang (ditolak jika memiliki item_count > 0)
 */
export const deleteItemCategory = async (id: string): Promise<void> => {
  await del<ApiResponse<null>>(`/api/v1/masters/item-categories/${id}`);
};
