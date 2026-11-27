import { get, post, put, del } from "@/modules/core/api/axios";
import {
  SystemGroupItem,
  CreateGroupPayload,
  UpdateGroupPayload,
  SystemModuleItem,
  CreateModulePayload,
  UpdateModulePayload,
} from "../types";

interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
  error?: string;
}

/**
 * Mengambil daftar seluruh grup navigasi beserta modul & sub-modul berjenjang.
 */
export const getModuleGroups = async (): Promise<SystemGroupItem[]> => {
  const response = await get<ApiResponse<SystemGroupItem[]>>("/api/v1/system-modules/groups");
  return response.data || [];
};

/**
 * Menambahkan grup navigasi baru pada menu Sidebar.
 */
export const createGroup = async (payload: CreateGroupPayload): Promise<SystemGroupItem> => {
  const response = await post<ApiResponse<SystemGroupItem>>("/api/v1/system-modules/groups", payload);
  return response.data;
};

/**
 * Memperbarui nama, icon, atau status aktif grup navigasi.
 */
export const updateGroup = async (id: string, payload: UpdateGroupPayload): Promise<SystemGroupItem> => {
  const response = await put<ApiResponse<SystemGroupItem>>(`/api/v1/system-modules/groups/${id}`, payload);
  return response.data;
};

/**
 * Menghapus grup navigasi.
 * Peringatan integritas: Aksi ini memicu Cascade Delete pada modul dan hak akses di bawahnya.
 */
export const deleteGroup = async (id: string): Promise<void> => {
  await del<ApiResponse<null>>(`/api/v1/system-modules/groups/${id}`);
};

/**
 * Menambahkan modul atau sub-modul sistem baru ke rute navigasi aplikasi.
 */
export const createModule = async (payload: CreateModulePayload): Promise<SystemModuleItem> => {
  const response = await post<ApiResponse<SystemModuleItem>>("/api/v1/system-modules/modules", payload);
  return response.data;
};

/**
 * Memperbarui data modul sistem.
 * Validasi penting: Mencegah circular dependency (parent_id tidak boleh sama dengan id modul).
 */
export const updateModule = async (id: string, payload: UpdateModulePayload): Promise<SystemModuleItem> => {
  const response = await put<ApiResponse<SystemModuleItem>>(`/api/v1/system-modules/modules/${id}`, payload);
  return response.data;
};

/**
 * Menghapus modul sistem beserta seluruh sub-modul dan matriks perizinan terkait.
 */
export const deleteModule = async (id: string): Promise<void> => {
  await del<ApiResponse<null>>(`/api/v1/system-modules/modules/${id}`);
};
