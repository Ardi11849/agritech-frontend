export interface UserItem extends Record<string, unknown> {
  id: string;
  name: string;
  email: string;
  username: string;
  role_id: string;
  role_name?: string;
  is_active: boolean;
  created_at: string;
  created_by?: string;
  modify_at: string;
  modify_by?: string;
}

export interface CreateUserPayload extends Record<string, unknown> {
  name: string;
  email: string;
  username: string;
  password: string;
  role_id: string;
  is_active?: boolean;
}

export interface UpdateUserPayload extends Record<string, unknown> {
  name: string;
  email: string;
  username: string;
  password?: string;
  role_id: string;
  is_active?: boolean;
}

export interface UserStats {
  total: number;
  active: number;
  inactive: number;
  totalRoles: number;
}
