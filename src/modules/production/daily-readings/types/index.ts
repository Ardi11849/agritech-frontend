import { GrowthInfo, ActiveMetricTargets } from '@/modules/production/sessions/types';

export type DiagnosticLevel = 'IDEAL' | 'WARNING' | 'CRITICAL';

export interface MetricDiagnostic {
  value: number;
  level: DiagnosticLevel;
  ideal_min: number;
  ideal_max: number;
  tolerance_min: number;
  tolerance_max: number;
  message?: string;
}

export interface DailyReadingDiagnostics {
  ppm?: MetricDiagnostic;
  ph?: MetricDiagnostic;
  temperature?: MetricDiagnostic;
  humidity?: MetricDiagnostic;
}

export interface DailyReadingItem extends Record<string, unknown> {
  id: string;
  session_id: string;
  reading_date: string; // ISO Date YYYY-MM-DD
  reading_time?: string; // HH:mm:ss
  ppm: number;
  ph: number;
  temperature_c: number;
  humidity_percent: number;
  temp_env?: number;
  temp_water?: number;
  humidity?: number;
  water_temp_c?: number;
  water_level?: string; // High, Normal, Low
  plant_height_cm?: number;
  leaf_count?: number;
  mortality_count: number;
  action_taken?: string;
  notes?: string;
  photo_url?: string;
  created_at: string;
  updated_at?: string;
  diagnostics?: DailyReadingDiagnostics;
}

export interface CreateDailyReadingPayload extends Record<string, unknown> {
  session_id: string;
  reading_date: string; // YYYY-MM-DD
  reading_time?: string; // HH:mm
  ppm: number;
  ph: number;
  temperature_c: number;
  humidity_percent: number;
  water_temp_c?: number;
  water_level?: string;
  plant_height_cm?: number;
  leaf_count?: number;
  mortality_count?: number;
  action_taken?: string;
  notes?: string;
  photo_url?: string;
}

export interface SessionOverviewItem {
  id: string;
  session_name: string;
  batch_code?: string;
  status: 'Active' | 'Completed' | 'Cancelled';
  start_date: string;
  estimated_harvest_date?: string;
  plant_name: string;
  plant_variety: string;
  location_name: string;
  installation_name: string | null;
  total_holes: number;
  growth_info: GrowthInfo;
  has_reported_today: boolean;
  latest_reading?: {
    id: string;
    reading_date: string;
    reading_time?: string;
    ppm: number;
    ph: number;
    temperature_c?: number;
    humidity_percent?: number;
  } | null;
}

export interface SessionDailyReadingsResponse {
  session: {
    id: string;
    session_name: string;
    batch_code?: string;
    status: 'Active' | 'Completed' | 'Cancelled';
    start_date: string;
    estimated_harvest_date?: string;
    is_locked: boolean;
    plant_name: string;
    plant_variety: string;
    location_name: string;
    installation_name: string | null;
    total_holes: number;
    target_yield_kg?: number;
    growth_info: GrowthInfo;
    active_targets?: ActiveMetricTargets;
  };
  readings: DailyReadingItem[];
  meta?: {
    total: number;
    last_reading_date?: string;
    unreported_days?: number;
  };
  total_daily_mortality?: number;
  total_readings?: number;
  latest_reading?: DailyReadingItem | null;
}

export interface UnreportedSessionItem {
  session_id: string;
  session_name: string;
  batch_code?: string;
  plant_name: string;
  installation_name: string;
  location_name: string;
  current_hst: number;
  growth_phase?: string;
  last_reading_date?: string;
}
