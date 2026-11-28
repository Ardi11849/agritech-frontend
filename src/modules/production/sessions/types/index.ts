import { PpmWeekRange } from '@/modules/masters/plant/types';

export type SessionStatus = 'Active' | 'Completed' | 'Cancelled';
export type GrowthPhase = 'SEMAI' | 'VEGETATIF' | 'GENERATIF';
export type MetricStatus = 'IDEAL' | 'WARNING' | 'CRITICAL';

export interface GrowthInfo {
  phase: GrowthPhase;
  hst: number;
  seeding_days: number;
  active_week: number;
  week_index: number;
  progress_percent: number;
  is_overdue: boolean;
}

export interface ActiveMetricTargets {
  ppm_ideal_min: number;
  ppm_ideal_max: number;
  ppm_tol_min: number;
  ppm_tol_max: number;
  ph_ideal_min: number;
  ph_ideal_max: number;
  ph_tol_min: number;
  ph_tol_max: number;
  temp_env_ideal_min: number;
  temp_env_ideal_max: number;
  temp_water_ideal_min: number;
  temp_water_ideal_max: number;
  hum_ideal_min: number;
  hum_ideal_max: number;
}

export interface LatestReadingSummary {
  id: string;
  reading_date: string;
  reading_time: string;
  ppm: number;
  ph: number;
  overall_status: MetricStatus;
}

export interface SessionKpi {
  active_sessions: number;
  active_total_holes: number;
  active_estimated_yield_kg: number;
  completed_sessions: number;
  unreported_today_count: number;
}

export interface SessionItem extends Record<string, unknown> {
  id: string;
  session_name: string;
  plant_type_id: string;
  plant_name: string;
  plant_variety: string;
  location_id: string;
  location_name: string;
  installation_id: string | null;
  installation_name: string | null;
  seeding_date: string | null;
  start_date: string;
  estimated_harvest_date: string;
  harvest_date: string | null;
  total_holes: number;
  status: SessionStatus;
  is_locked: boolean;
  target_yield_kg: number;
  actual_yield_kg: number | null;
  saleable_count: number | null;
  mortality_count: number;
  total_daily_mortality: number;
  yield_achievement_percent: number | null;
  survival_rate_percent: number;
  growth_info: GrowthInfo;
  has_reported_today: boolean;
  latest_reading: LatestReadingSummary | null;
  active_targets?: ActiveMetricTargets;
  notes: string;
  created_at: string;
  created_by: string;
  modify_at: string;
  modify_by: string;
}

export interface SessionTargetSnapshot {
  target_growth_est_days: number;
  target_veg_phase_days: number;
  target_yield_per_hole: number;
  target_min_ph: number;
  target_ideal_min_ph: number;
  target_ideal_max_ph: number;
  target_max_ph: number;
  target_ppm_veg_weeks: PpmWeekRange[];
  target_ppm_gen_weeks: PpmWeekRange[];
  target_ideal_min_ppm_veg: number;
  target_ideal_max_ppm_veg: number;
  target_tol_min_ppm_veg: number;
  target_tol_max_ppm_veg: number;
  target_ideal_min_ppm_gen: number;
  target_ideal_max_ppm_gen: number;
  target_tol_min_ppm_gen: number;
  target_tol_max_ppm_gen: number;
  target_ideal_min_temp_env: number;
  target_ideal_max_temp_env: number;
  target_ideal_min_temp_water: number;
  target_ideal_max_temp_water: number;
  target_ideal_min_hum: number;
  target_ideal_max_hum: number;
}

export interface SessionDetail extends SessionItem {
  target_snapshot: SessionTargetSnapshot;
  active_targets: ActiveMetricTargets;
  harvest_notes: string;
}

export interface SessionListResponse {
  kpi: SessionKpi;
  items: SessionItem[];
}

export interface SessionListQuery {
  location_id?: string;
  installation_id?: string;
  plant_type_id?: string;
  status?: SessionStatus;
  search?: string;
  date?: string;
  sort_order?: 'asc' | 'desc';
}

export interface CreateSessionPayload extends Record<string, unknown> {
  session_name: string;
  plant_type_id: string;
  location_id: string;
  installation_id?: string | null;
  seeding_date?: string | null;
  start_date: string;
  estimated_harvest_date?: string | null;
  total_holes: number;
  notes?: string;
}

export interface UpdateSessionPayload extends Record<string, unknown> {
  session_name: string;
  location_id: string;
  installation_id?: string | null;
  seeding_date?: string | null;
  start_date: string;
  estimated_harvest_date?: string | null;
  total_holes: number;
  status?: 'Active' | 'Cancelled';
  notes?: string;
}

export interface CompleteHarvestPayload extends Record<string, unknown> {
  harvest_date?: string;
  actual_yield_kg: number;
  saleable_count: number;
  mortality_count: number;
  harvest_notes?: string;
}
