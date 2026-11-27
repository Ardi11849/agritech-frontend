import { CreatePlantPayload, PpmWeekRange } from '../types';

export const validatePlantForm = (payload: CreatePlantPayload): string | null => {
  if (!payload.name || !payload.name.trim()) {
    return 'Nama tanaman wajib diisi.';
  }
  if (payload.name.trim().length > 100) {
    return 'Nama tanaman maksimal 100 karakter.';
  }
  if (payload.variety && payload.variety.trim().length > 100) {
    return 'Varietas tanaman maksimal 100 karakter.';
  }

  if (Number(payload.growth_est_days) < 1) {
    return 'Estimasi siklus panen minimal 1 hari.';
  }

  if (Number(payload.target_yield_per_hole) <= 0) {
    return 'Target hasil panen per lubang harus lebih dari 0 gram.';
  }

  // pH Boundaries validation
  const minPh = Number(payload.min_ph);
  const idealMinPh = Number(payload.ideal_min_ph);
  const idealMaxPh = Number(payload.ideal_max_ph);
  const maxPh = Number(payload.max_ph);

  if (isNaN(minPh) || isNaN(idealMinPh) || isNaN(idealMaxPh) || isNaN(maxPh)) {
    return 'Parameter derajat pH harus berupa angka desimal yang valid.';
  }
  if (minPh < 0 || maxPh > 14) {
    return 'Skala derajat pH harus berada di antara 0.00 hingga 14.00.';
  }
  if (minPh > idealMinPh) {
    return 'Batas pH Minimum tidak boleh lebih besar dari pH Ideal Minimum.';
  }
  if (idealMinPh > idealMaxPh) {
    return 'pH Ideal Minimum tidak boleh lebih besar dari pH Ideal Maksimum.';
  }
  if (idealMaxPh > maxPh) {
    return 'pH Ideal Maksimum tidak boleh lebih besar dari pH Maksimum Toleransi.';
  }

  // Weekly PPM Rows validation
  const validateWeeks = (weeks: PpmWeekRange[], phaseName: string): string | null => {
    for (let i = 0; i < weeks.length; i++) {
      const w = weeks[i];
      const minPpm = Number(w.min);
      const maxPpm = Number(w.max);
      if (isNaN(minPpm) || isNaN(maxPpm) || minPpm < 0 || maxPpm < 0) {
        return `Target PPM minggu ke-${i + 1} (${phaseName}) harus berupa angka positif.`;
      }
      if (minPpm > maxPpm) {
        return `Target PPM Minimum minggu ke-${i + 1} (${phaseName}) tidak boleh lebih besar dari PPM Maksimum.`;
      }
    }
    return null;
  };

  const vegError = validateWeeks(payload.ideal_ppm_veg_weeks || [], 'Fase Vegetatif');
  if (vegError) return vegError;

  const genError = validateWeeks(payload.ideal_ppm_gen_weeks || [], 'Fase Generatif');
  if (genError) return genError;

  // Temperature & Humidity validation
  const minTempEnv = Number(payload.ideal_min_temp_env);
  const maxTempEnv = Number(payload.ideal_max_temp_env);
  if (minTempEnv > maxTempEnv) {
    return 'Suhu Lingkungan Minimum tidak boleh lebih besar dari Suhu Maksimum.';
  }

  const minTempWater = Number(payload.ideal_min_temp_water);
  const maxTempWater = Number(payload.ideal_max_temp_water);
  if (minTempWater > maxTempWater) {
    return 'Suhu Air Nutrisi Minimum tidak boleh lebih besar dari Suhu Air Maksimum.';
  }

  const minHum = Number(payload.ideal_min_hum);
  const maxHum = Number(payload.ideal_max_hum);
  if (minHum < 0 || maxHum > 100) {
    return 'Kelembapan udara harus berada di antara 0% hingga 100%.';
  }
  if (minHum > maxHum) {
    return 'Kelembapan Udara Minimum tidak boleh lebih besar dari Kelembapan Maksimum.';
  }

  return null;
};
