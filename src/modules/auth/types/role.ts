export interface RolePermission {
  id: string;
  role_id: string;
  module_id: string;
  can_create: boolean;
  can_read: boolean;
  can_update: boolean;
  can_delete: boolean;
  created_at: string;
  modify_at: string;
}

export interface Module {
  id: string;
  group_id: string;
  parent_id: string | null;
  name: string;
  path: string;
  icon: string;
  is_active: boolean;
  created_at: string;
  created_by: string;
  modify_at: string;
  modify_by: string;
  sub_modules?: Module[] | null;
  children?: Module[];
  role_permission: RolePermission[];
}

export interface ModuleGroup {
  id: string;
  name: string;
  icon: string;
  is_active: boolean;
  created_at: string;
  modify_at: string;
  module: Module[];
}

export interface Role {
  id: string;
  name: string;
  is_active: boolean;
  created_at: string;
  modify_at: string;
  module_group: ModuleGroup[];
}

export interface RoleResponse {
  status: number;
  message: string;
  data: Role;
}
