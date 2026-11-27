export const SOP_CATEGORIES = [
  'Nutrisi',
  'Hama',
  'Panen',
  'Maintenance',
  'Pembibitan',
  'Umum',
] as const;
export type SopCategory = (typeof SOP_CATEGORIES)[number];

export const SOP_STATUSES = ['Draft', 'Published', 'Archived'] as const;
export type SopStatus = (typeof SOP_STATUSES)[number];

export interface SopStepItem {
  id: string;
  sop_id: string;
  step_number: number;
  instruction: string;
  notes: string;
  created_at: string;
}

export interface SopStepInput {
  instruction: string;
  notes?: string;
}

export interface SopItem extends Record<string, unknown> {
  id: string;
  title: string;
  category: SopCategory;
  description: string;
  version: number;
  status: SopStatus;
  step_count: number;
  steps: SopStepItem[];
  created_at: string;
  created_by: string;
  modify_at: string;
  modify_by: string;
}

export interface SopKpi {
  total_sops: number;
  published_sops: number;
  draft_sops: number;
  archived_sops: number;
  total_steps: number;
}

export interface SopListResponse {
  kpi: SopKpi;
  items: SopItem[];
}

export interface SopListQuery {
  category?: SopCategory | 'Semua';
  status?: SopStatus | 'Semua';
  search?: string;
  sort_order?: 'asc' | 'desc';
}

export interface CreateSopPayload extends Record<string, unknown> {
  title: string;
  category: SopCategory;
  description?: string;
  status?: SopStatus;
  steps: SopStepInput[];
}

export type UpdateSopPayload = CreateSopPayload;
