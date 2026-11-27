import { get, post, put, del } from '@/modules/core/api/axios';
import {
  InstallationItem,
  CreateInstallationPayload,
  UpdateInstallationPayload,
  InstallationListParams,
} from '../types';

interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
  error?: string;
}

/**
 * Mengambil daftar seluruh unit instalasi tanam
 */
export const getInstallations = async (
  params?: InstallationListParams
): Promise<InstallationItem[]> => {
  const query = new URLSearchParams();
  if (params?.location_id) query.append('location_id', params.location_id);
  if (params?.status) query.append('status', params.status);
  if (params?.search) query.append('search', params.search);

  const endpoint = `/api/v1/masters/installations${
    query.toString() ? `?${query.toString()}` : ''
  }`;
  const response = await get<ApiResponse<InstallationItem[]>>(endpoint);
  return response.data || [];
};

/**
 * Mengambil detail unit instalasi tunggal
 */
export const getInstallationById = async (id: string): Promise<InstallationItem> => {
  const response = await get<ApiResponse<InstallationItem>>(`/api/v1/masters/installations/${id}`);
  return response.data;
};

/**
 * Menambahkan unit instalasi tanam baru
 */
export const createInstallation = async (
  payload: CreateInstallationPayload
): Promise<InstallationItem> => {
  const response = await post<ApiResponse<InstallationItem>>(
    '/api/v1/masters/installations',
    payload
  );
  return response.data;
};

/**
 * Memperbarui data unit instalasi
 */
export const updateInstallation = async (
  id: string,
  payload: UpdateInstallationPayload
): Promise<InstallationItem> => {
  const response = await put<ApiResponse<InstallationItem>>(
    `/api/v1/masters/installations/${id}`,
    payload
  );
  return response.data;
};

/**
 * Menghapus unit instalasi (ditolak jika sedang terikat pada sesi tanam aktif)
 */
export const deleteInstallation = async (id: string): Promise<void> => {
  await del<ApiResponse<null>>(`/api/v1/masters/installations/${id}`);
};
