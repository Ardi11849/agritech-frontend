import { get, post, put, patch, del } from '@/modules/core/api/axios';
import {
  FarmTask,
  TaskListResponse,
  TaskListQuery,
  CreateTaskPayload,
  UpdateTaskPayload,
  UpdateTaskStatusPayload,
} from '../types';

interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
  error?: string;
}

export const getTasks = async (params?: TaskListQuery): Promise<TaskListResponse> => {
  const query = new URLSearchParams();
  if (params?.status && params.status !== 'Semua') query.append('status', params.status);
  if (params?.priority && params.priority !== 'Semua') query.append('priority', params.priority);
  if (params?.assigned_to && params.assigned_to !== 'Semua') query.append('assigned_to', params.assigned_to);
  if (params?.session_id && params.session_id !== 'Semua') query.append('session_id', params.session_id);
  if (params?.sop_id && params.sop_id !== 'Semua') query.append('sop_id', params.sop_id);
  if (params?.overdue_only) query.append('overdue_only', 'true');
  if (params?.search) query.append('search', params.search);
  if (params?.date) query.append('date', params.date);
  if (params?.sort_order) query.append('sort_order', params.sort_order);

  const endpoint = `/api/v1/plan/tasks${query.toString() ? `?${query.toString()}` : ''}`;
  const response = await get<ApiResponse<TaskListResponse>>(endpoint);
  return response.data;
};

export const getTaskById = async (id: string, date?: string): Promise<FarmTask> => {
  const endpoint = `/api/v1/plan/tasks/${id}${date ? `?date=${date}` : ''}`;
  const response = await get<ApiResponse<FarmTask>>(endpoint);
  return response.data;
};

export const createTask = async (payload: CreateTaskPayload): Promise<FarmTask> => {
  const response = await post<ApiResponse<FarmTask>>('/api/v1/plan/tasks', payload);
  return response.data;
};

export const updateTask = async (id: string, payload: UpdateTaskPayload): Promise<FarmTask> => {
  const response = await put<ApiResponse<FarmTask>>(
    `/api/v1/plan/tasks/${id}`,
    payload
  );
  return response.data;
};

export const updateTaskStatus = async (
  id: string,
  payload: UpdateTaskStatusPayload
): Promise<FarmTask> => {
  const response = await patch<ApiResponse<FarmTask>>(`/api/v1/plan/tasks/${id}/status`, payload);
  return response.data;
};

export const deleteTask = async (id: string): Promise<void> => {
  await del<ApiResponse<void>>(`/api/v1/plan/tasks/${id}`);
};
