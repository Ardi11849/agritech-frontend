export interface SystemModuleItem extends Record<string, unknown> {
  id: string;
  group_id: string;
  group_name?: string;
  parent_id: string | null;
  parent_name?: string;
  name: string;
  path: string;
  icon: string;
  is_active: boolean;
  created_at: string;
  created_by?: string;
  modify_at: string;
  modify_by?: string;
  sub_modules?: SystemModuleItem[] | null;
}

export interface CreateModulePayload extends Record<string, unknown> {
  group_id: string;
  parent_id?: string | null;
  name: string;
  path: string;
  icon: string;
  is_active?: boolean;
}

export interface UpdateModulePayload extends Record<string, unknown> {
  group_id?: string;
  parent_id?: string | null;
  name?: string;
  path?: string;
  icon?: string;
  is_active?: boolean;
}

export interface SystemGroupItem extends Record<string, unknown> {
  id: string;
  name: string;
  icon: string;
  is_active: boolean;
  created_at: string;
  modify_at: string;
  modules?: SystemModuleItem[];
  module_count?: number;
}

export interface CreateGroupPayload extends Record<string, unknown> {
  name: string;
  icon: string;
  is_active?: boolean;
}

export interface UpdateGroupPayload extends Record<string, unknown> {
  name?: string;
  icon?: string;
  is_active?: boolean;
}
