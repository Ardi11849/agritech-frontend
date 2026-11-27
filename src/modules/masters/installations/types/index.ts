export type InstallationStatus = 'Active' | 'Maintenance' | 'Inactive';

export interface InstallationItem extends Record<string, unknown> {
  id: string;
  location_id: string;
  location_name: string;
  name: string;
  capacity_holes: number;
  status: InstallationStatus;
  notes: string;
  created_at: string;
  created_by?: string | null;
  modify_at: string;
  modify_by?: string | null;
}

export interface CreateInstallationPayload extends Record<string, unknown> {
  location_id: string;
  name: string;
  capacity_holes: number;
  status?: InstallationStatus;
  notes?: string;
}

export type UpdateInstallationPayload = CreateInstallationPayload;

export interface InstallationListParams {
  location_id?: string;
  status?: InstallationStatus;
  search?: string;
}

export interface InstallationStats {
  totalUnits: number;
  activeUnits: number;
  maintUnits: number;
  activeHoles: number;
}
