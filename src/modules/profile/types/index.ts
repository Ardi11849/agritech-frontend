// ==========================================
// Self-Service User Profile Types (src/modules/profile/types/index.ts)
// ==========================================

export interface UserProfile {
  user_id: string;
  name: string;
  email: string;
  username: string;
  role_id: string;
  role_name: string;
  is_active: boolean;
  created_at: string; // ISO-8601 UTC
  modify_at: string;  // ISO-8601 UTC
}

export interface UpdateProfilePayload {
  name: string;
  email: string;
}

export interface ChangePasswordPayload {
  current_password: string;
  new_password: string;
  confirm_password: string;
}
