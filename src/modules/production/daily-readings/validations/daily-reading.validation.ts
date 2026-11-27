import { CreateDailyReadingPayload } from '../types';

export interface DailyReadingValidationErrors {
  session_id?: string;
  reading_date?: string;
  ppm?: string;
  ph?: string;
  temperature_c?: string;
  humidity_percent?: string;
  mortality_count?: string;
  plant_height_cm?: string;
  leaf_count?: string;
}

export function validateDailyReading(payload: Partial<CreateDailyReadingPayload>): DailyReadingValidationErrors {
  const errors: DailyReadingValidationErrors = {};

  if (!payload.session_id) {
    errors.session_id = 'Sesi tanam wajib dipilih.';
  }

  if (!payload.reading_date) {
    errors.reading_date = 'Tanggal pengukuran wajib diisi.';
  }

  // PPM: non-negatif
  if (payload.ppm === undefined || payload.ppm === null || isNaN(Number(payload.ppm))) {
    errors.ppm = 'Nilai PPM nutrisi wajib diisi.';
  } else if (Number(payload.ppm) < 0) {
    errors.ppm = 'Nilai PPM tidak boleh kurang dari 0.';
  } else if (Number(payload.ppm) > 5000) {
    errors.ppm = 'Nilai PPM tidak masuk akal (> 5000).';
  }

  // pH: 0.0 - 14.0
  if (payload.ph === undefined || payload.ph === null || isNaN(Number(payload.ph))) {
    errors.ph = 'Nilai pH air wajib diisi.';
  } else if (Number(payload.ph) < 0 || Number(payload.ph) > 14) {
    errors.ph = 'Nilai pH harus berada di antara 0.0 dan 14.0.';
  }

  // Suhu Lingkungan (°C): 0 - 60
  if (payload.temperature_c === undefined || payload.temperature_c === null || isNaN(Number(payload.temperature_c))) {
    errors.temperature_c = 'Suhu lingkungan wajib diisi.';
  } else if (Number(payload.temperature_c) < -10 || Number(payload.temperature_c) > 60) {
    errors.temperature_c = 'Suhu lingkungan tidak realistis (-10°C s/d 60°C).';
  }

  // Kelembapan (%): 0 - 100
  if (payload.humidity_percent === undefined || payload.humidity_percent === null || isNaN(Number(payload.humidity_percent))) {
    errors.humidity_percent = 'Kelembapan relatif wajib diisi.';
  } else if (Number(payload.humidity_percent) < 0 || Number(payload.humidity_percent) > 100) {
    errors.humidity_percent = 'Kelembapan harus berada di rentang 0% - 100%.';
  }

  // Mortalitas: non-negatif
  if (payload.mortality_count !== undefined && payload.mortality_count !== null) {
    if (isNaN(Number(payload.mortality_count)) || Number(payload.mortality_count) < 0) {
      errors.mortality_count = 'Jumlah kematian tanaman tidak boleh bernilai negatif.';
    }
  }

  // Tinggi Tanaman: non-negatif
  if (payload.plant_height_cm !== undefined && payload.plant_height_cm !== null && payload.plant_height_cm !== 0) {
    if (isNaN(Number(payload.plant_height_cm)) || Number(payload.plant_height_cm) < 0) {
      errors.plant_height_cm = 'Tinggi tanaman tidak boleh bernilai negatif.';
    }
  }

  return errors;
}

export function isValidDailyReading(payload: Partial<CreateDailyReadingPayload>): boolean {
  return Object.keys(validateDailyReading(payload)).length === 0;
}
