export interface RoleItem extends Record<string, unknown> {
  id: string;
  name: string;
  is_active: boolean;
  created_at: string;
  created_by?: string;
  modify_at: string;
  modify_by?: string;
  user_count?: number;
}

export interface CreateRolePayload extends Record<string, unknown> {
  name: string;
  is_active?: boolean;
}

export interface UpdateRolePayload extends Record<string, unknown> {
  name: string;
  is_active?: boolean;
}

export interface RolePermissionItem extends Record<string, unknown> {
  id?: string;
  role_id: string;
  module_group_id?: string;
  module_id: string;
  can_create: boolean;
  can_read: boolean;
  can_update: boolean;
  can_delete: boolean;
  created_at?: string;
  modify_at?: string;
}

export interface UpsertRolePermissionPayload extends Record<string, unknown> {
  role_id: string;
  module_id: string;
  module_group_id?: string | null;
  can_create: boolean;
  can_read: boolean;
  can_update: boolean;
  can_delete: boolean;
}
