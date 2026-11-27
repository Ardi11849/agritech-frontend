export interface LocationItem extends Record<string, unknown> {
  id: string;
  name: string;
  manager_name: string;
  address: string;
  is_active: boolean;
  installation_count: number;
  active_installation_count: number;
  total_capacity_holes: number;
  active_capacity_holes: number;
  created_at: string;
  created_by?: string | null;
  modify_at: string;
  modify_by?: string | null;
}

export interface CreateLocationPayload extends Record<string, unknown> {
  name: string;
  manager_name?: string;
  address?: string;
  is_active?: boolean;
}

export type UpdateLocationPayload = CreateLocationPayload;

export interface LocationListParams {
  search?: string;
  is_active?: boolean;
}

export interface LocationStats {
  totalLocations: number;
  totalInstallations: number;
  totalCapacityHoles: number;
  activeCapacityHoles: number;
}
