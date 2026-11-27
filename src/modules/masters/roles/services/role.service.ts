import { get, post, put, del } from "@/modules/core/api/axios";
import {
  RoleItem,
  CreateRolePayload,
  UpdateRolePayload,
  RolePermissionItem,
  UpsertRolePermissionPayload,
} from "../types";

interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
  error?: string;
}

/**
 * Mengambil daftar seluruh peran (roles) yang terdaftar di sistem.
 */
export const getRoles = async (): Promise<RoleItem[]> => {
  const response = await get<ApiResponse<RoleItem[]>>("/api/v1/roles");
  return response.data || [];
};

/**
 * Mengambil detail peran tunggal beserta relasi modul group & permissions.
 */
export const getRoleById = async (id: string): Promise<RoleItem> => {
  const response = await get<ApiResponse<RoleItem>>(`/api/v1/roles/${id}`);
  return response.data;
};

/**
 * Menambahkan peran baru ke sistem.
 */
export const createRole = async (payload: CreateRolePayload): Promise<RoleItem> => {
  const response = await post<ApiResponse<RoleItem>>("/api/v1/roles", payload);
  return response.data;
};

/**
 * Memperbarui nama dan status peran.
 * Catatan penting: Role ADMINISTRATOR (00000000-0000-0000-0000-000000000001) dilindungi sistem.
 */
export const updateRole = async (id: string, payload: UpdateRolePayload): Promise<RoleItem> => {
  const response = await put<ApiResponse<RoleItem>>(`/api/v1/roles/${id}`, payload);
  return response.data;
};

/**
 * Menghapus peran dari sistem.
 * Catatan integritas: Jika role masih terasosiasi dengan user, backend akan menolak (ON DELETE RESTRICT).
 */
export const deleteRole = async (id: string): Promise<void> => {
  await del<ApiResponse<null>>(`/api/v1/roles/${id}`);
};

/**
 * Mengambil matriks hak akses khusus untuk role_id tertentu.
 */
export const getPermissionsByRole = async (roleId: string): Promise<RolePermissionItem[]> => {
  try {
    const response = await get<ApiResponse<RolePermissionItem[]>>(`/api/v1/roles/rolePermissions/role/${roleId}`);
    return response.data || [];
  } catch (error) {
    console.warn("Failed to fetch permissions by role:", error);
    return [];
  }
};

/**
 * Menyimpan atau memperbarui (Upsert) izin per modul secara real-time.
 * Menggunakan klausa PostgreSQL ON CONFLICT (role_id, module_group_id, module_id) DO UPDATE.
 */
export const upsertRolePermission = async (
  payload: UpsertRolePermissionPayload
): Promise<RolePermissionItem> => {
  const response = await post<ApiResponse<RolePermissionItem>>(
    "/api/v1/roles/rolePermissions",
    payload
  );
  return response.data;
};
