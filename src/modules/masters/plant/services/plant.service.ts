import { get, post, put, del } from '@/modules/core/api/axios';
import {
  PlantItem,
  CreatePlantPayload,
  UpdatePlantPayload,
  PlantListParams,
} from '../types';

interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
  error?: string;
}

/**
 * Mengambil daftar seluruh master tanaman & varietas
 */
export const getPlants = async (params?: PlantListParams): Promise<PlantItem[]> => {
  const query = new URLSearchParams();
  if (params?.search) query.append('search', params.search);
  if (params?.is_active !== undefined) query.append('is_active', String(params.is_active));

  const endpoint = `/api/v1/masters/plants${query.toString() ? `?${query.toString()}` : ''}`;
  const response = await get<ApiResponse<PlantItem[]>>(endpoint);
  return response.data || [];
};

/**
 * Mengambil detail tanaman tunggal berdasarkan ID
 */
export const getPlantById = async (id: string): Promise<PlantItem> => {
  const response = await get<ApiResponse<PlantItem>>(`/api/v1/masters/plants/${id}`);
  return response.data;
};

/**
 * Menambahkan profil tanaman dan parameter agronomi baru
 */
export const createPlant = async (payload: CreatePlantPayload): Promise<PlantItem> => {
  const response = await post<ApiResponse<PlantItem>>('/api/v1/masters/plants', payload);
  return response.data;
};

/**
 * Memperbarui data parameter tanaman
 */
export const updatePlant = async (
  id: string,
  payload: UpdatePlantPayload
): Promise<PlantItem> => {
  const response = await put<ApiResponse<PlantItem>>(`/api/v1/masters/plants/${id}`, payload);
  return response.data;
};

/**
 * Menghapus profil tanaman (dilarang jika ada referensi aktif)
 */
export const deletePlant = async (id: string): Promise<void> => {
  await del<ApiResponse<null>>(`/api/v1/masters/plants/${id}`);
};
