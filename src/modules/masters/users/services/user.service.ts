import { get, post, put, del } from "@/modules/core/api/axios";
import { UserItem, CreateUserPayload, UpdateUserPayload } from "../types";
import { RoleItem } from "@/modules/masters/roles/types";

interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
  error?: string;
}

/**
 * Mengambil seluruh data pengguna yang terdaftar pada sistem AgriTech.
 */
export const getUsers = async (): Promise<UserItem[]> => {
  const response = await get<ApiResponse<UserItem[]>>("/api/v1/users");
  return response.data || [];
};

/**
 * Mengambil detail pengguna tunggal berdasarkan UUID.
 */
export const getUserById = async (id: string): Promise<UserItem> => {
  const response = await get<ApiResponse<UserItem>>(`/api/v1/users/${id}`);
  return response.data;
};

/**
 * Mendaftarkan akun pengguna baru ke sistem oleh Administrator.
 */
export const createUser = async (payload: CreateUserPayload): Promise<UserItem> => {
  const response = await post<ApiResponse<UserItem>>("/api/v1/users", payload);
  return response.data;
};

/**
 * Memperbarui profil, role, status akses, atau kata sandi pengguna.
 * Catatan penting: Jika field password dikosongkan, hash password lama dipertahankan.
 */
export const updateUser = async (id: string, payload: UpdateUserPayload): Promise<UserItem> => {
  const response = await put<ApiResponse<UserItem>>(`/api/v1/users/${id}`, payload);
  return response.data;
};

/**
 * Menghapus akun pengguna.
 * Catatan keamanan penting:
 * 1. Self-deletion guard: Penghapusan akun sendiri ditolak backend.
 * 2. Superadmin guard: Akun Superadmin utama (00000000-0000-0000-0000-000000000002) dilindungi sistem.
 */
export const deleteUser = async (id: string): Promise<void> => {
  await del<ApiResponse<null>>(`/api/v1/users/${id}`);
};

/**
 * Mengambil daftar opsi role untuk dropdown penugasan peran pengguna.
 */
export const getRolesForDropdown = async (): Promise<RoleItem[]> => {
  const response = await get<ApiResponse<RoleItem[]>>("/api/v1/roles");
  return response.data || [];
};
