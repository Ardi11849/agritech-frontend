import { get, post, put, del } from '@/modules/core/api/axios';
import {
  SessionListResponse,
  SessionListQuery,
  SessionDetail,
  CreateSessionPayload,
  UpdateSessionPayload,
  CompleteHarvestPayload,
} from '../types';

interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
  error?: string;
}

/**
 * Mengambil daftar sesi tanam beserta ringkasan KPI
 */
export const getSessions = async (
  params?: SessionListQuery
): Promise<SessionListResponse> => {
  const query = new URLSearchParams();
  if (params?.location_id) query.append('location_id', params.location_id);
  if (params?.installation_id) query.append('installation_id', params.installation_id);
  if (params?.plant_type_id) query.append('plant_type_id', params.plant_type_id);
  if (params?.status) query.append('status', params.status);
  if (params?.search) query.append('search', params.search);
  if (params?.date) query.append('date', params.date);
  if (params?.sort_order) query.append('sort_order', params.sort_order);

  const endpoint = `/api/v1/sessions${query.toString() ? `?${query.toString()}` : ''}`;
  const response = await get<ApiResponse<SessionListResponse>>(endpoint);
  return response.data;
};

/**
 * Mengambil detail lengkap sesi tanam beserta snapshot parameter biologis
 */
export const getSessionById = async (
  id: string,
  date?: string
): Promise<SessionDetail> => {
  const query = new URLSearchParams();
  if (date) query.append('date', date);

  const endpoint = `/api/v1/sessions/${id}${query.toString() ? `?${query.toString()}` : ''}`;
  const response = await get<ApiResponse<SessionDetail>>(endpoint);
  return response.data;
};

/**
 * Membuat sesi tanam baru (otomatis membuat snapshot target dari master tanaman)
 */
export const createSession = async (
  payload: CreateSessionPayload
): Promise<SessionDetail> => {
  const response = await post<ApiResponse<SessionDetail>>('/api/v1/sessions', payload);
  return response.data;
};

/**
 * Memperbarui data sesi tanam (dilarang jika sesi sudah terkunci/selesai)
 */
export const updateSession = async (
  id: string,
  payload: UpdateSessionPayload
): Promise<SessionDetail> => {
  const response = await put<ApiResponse<SessionDetail>>(`/api/v1/sessions/${id}`, payload);
  return response.data;
};

/**
 * Mencatat hasil panen akhir dan mengunci sesi tanam (is_locked = true)
 */
export const completeHarvest = async (
  id: string,
  payload: CompleteHarvestPayload
): Promise<SessionDetail> => {
  const response = await post<ApiResponse<SessionDetail>>(
    `/api/v1/sessions/${id}/complete-harvest`,
    payload
  );
  return response.data;
};

/**
 * Menghapus sesi tanam (dilarang jika sesi sudah terkunci/selesai)
 */
export const deleteSession = async (id: string): Promise<void> => {
  await del<ApiResponse<null>>(`/api/v1/sessions/${id}`);
};
