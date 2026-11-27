export interface PpmWeekRange {
  min: number;
  max: number;
}

export interface PlantItem extends Record<string, unknown> {
  id: string;
  name: string;
  variety: string;
  growth_est_days: number;
  veg_phase_days: number;
  gen_phase_days: number;
  target_yield_per_hole: number;
  min_ph: number;
  ideal_min_ph: number;
  ideal_max_ph: number;
  max_ph: number;
  ideal_ppm_veg_weeks: PpmWeekRange[];
  ideal_ppm_gen_weeks: PpmWeekRange[];
  ideal_min_ppm_veg: number;
  ideal_max_ppm_veg: number;
  tol_min_ppm_veg: number;
  tol_max_ppm_veg: number;
  ideal_min_ppm_gen: number;
  ideal_max_ppm_gen: number;
  tol_min_ppm_gen: number;
  tol_max_ppm_gen: number;
  ideal_min_temp_env: number;
  ideal_max_temp_env: number;
  ideal_min_temp_water: number;
  ideal_max_temp_water: number;
  ideal_min_hum: number;
  ideal_max_hum: number;
  is_active: boolean;
  created_at: string;
  created_by?: string | null;
  modify_at: string;
  modify_by?: string | null;
}

export interface CreatePlantPayload extends Record<string, unknown> {
  name: string;
  variety?: string;
  growth_est_days: number;
  target_yield_per_hole: number;
  min_ph: number;
  ideal_min_ph: number;
  ideal_max_ph: number;
  max_ph: number;
  ideal_ppm_veg_weeks: PpmWeekRange[];
  ideal_ppm_gen_weeks: PpmWeekRange[];
  tol_min_ppm_veg?: number;
  tol_max_ppm_veg?: number;
  tol_min_ppm_gen?: number;
  tol_max_ppm_gen?: number;
  ideal_min_temp_env: number;
  ideal_max_temp_env: number;
  ideal_min_temp_water: number;
  ideal_max_temp_water: number;
  ideal_min_hum: number;
  ideal_max_hum: number;
  is_active?: boolean;
}

export type UpdatePlantPayload = CreatePlantPayload;

export interface PlantListParams {
  search?: string;
  is_active?: boolean;
}

export interface PlantStats {
  totalPlants: number;
  avgGrowthDays: number;
  avgTargetYield: number;
  avgIdealPh: string;
}
