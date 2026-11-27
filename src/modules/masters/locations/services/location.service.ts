import { get, post, put, del } from '@/modules/core/api/axios';
import {
  LocationItem,
  CreateLocationPayload,
  UpdateLocationPayload,
  LocationListParams,
} from '../types';

interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
  error?: string;
}

/**
 * Mengambil daftar seluruh master lokasi kebun beserta agregasi unit instalasi & kapasitas lubang
 */
export const getLocations = async (params?: LocationListParams): Promise<LocationItem[]> => {
  const query = new URLSearchParams();
  if (params?.search) query.append('search', params.search);
  if (params?.is_active !== undefined) query.append('is_active', String(params.is_active));

  const endpoint = `/api/v1/masters/locations${query.toString() ? `?${query.toString()}` : ''}`;
  const response = await get<ApiResponse<LocationItem[]>>(endpoint);
  return response.data || [];
};

/**
 * Mengambil detail lokasi kebun tunggal
 */
export const getLocationById = async (id: string): Promise<LocationItem> => {
  const response = await get<ApiResponse<LocationItem>>(`/api/v1/masters/locations/${id}`);
  return response.data;
};

/**
 * Menambahkan lokasi kebun/greenhouse baru
 */
export const createLocation = async (payload: CreateLocationPayload): Promise<LocationItem> => {
  const response = await post<ApiResponse<LocationItem>>('/api/v1/masters/locations', payload);
  return response.data;
};

/**
 * Memperbarui data lokasi kebun
 */
export const updateLocation = async (
  id: string,
  payload: UpdateLocationPayload
): Promise<LocationItem> => {
  const response = await put<ApiResponse<LocationItem>>(`/api/v1/masters/locations/${id}`, payload);
  return response.data;
};

/**
 * Menghapus lokasi kebun (akan ditolak backend jika masih memiliki instalasi)
 */
export const deleteLocation = async (id: string): Promise<void> => {
  await del<ApiResponse<null>>(`/api/v1/masters/locations/${id}`);
};
