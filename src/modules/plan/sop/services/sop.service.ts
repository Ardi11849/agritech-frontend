import { get, post, put, del } from '@/modules/core/api/axios';
import {
  SopItem,
  SopListResponse,
  SopListQuery,
  CreateSopPayload,
  UpdateSopPayload,
} from '../types';

interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
  error?: string;
}

export const getSops = async (params?: SopListQuery): Promise<SopListResponse> => {
  const query = new URLSearchParams();
  if (params?.category && params.category !== 'Semua') query.append('category', params.category);
  if (params?.status && params.status !== 'Semua') query.append('status', params.status);
  if (params?.search) query.append('search', params.search);
  if (params?.sort_order) query.append('sort_order', params.sort_order);

  const endpoint = `/api/v1/plan/sops${query.toString() ? `?${query.toString()}` : ''}`;
  const response = await get<ApiResponse<SopListResponse>>(endpoint);
  return response.data;
};

export const getSopById = async (id: string): Promise<SopItem> => {
  const response = await get<ApiResponse<SopItem>>(`/api/v1/plan/sops/${id}`);
  return response.data;
};

export const createSop = async (payload: CreateSopPayload): Promise<SopItem> => {
  const response = await post<ApiResponse<SopItem>>('/api/v1/plan/sops', payload);
  return response.data;
};

export const updateSop = async (id: string, payload: UpdateSopPayload): Promise<SopItem> => {
  const response = await put<ApiResponse<SopItem>>(`/api/v1/plan/sops/${id}`, payload);
  return response.data;
};

export const deleteSop = async (id: string): Promise<void> => {
  await del<ApiResponse<void>>(`/api/v1/plan/sops/${id}`);
};
