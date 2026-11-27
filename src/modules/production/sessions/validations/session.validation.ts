import { CreateSessionPayload, CompleteHarvestPayload } from '../types';

export interface SessionFormErrors {
  session_name?: string;
  plant_type_id?: string;
  location_id?: string;
  installation_id?: string;
  seeding_date?: string;
  start_date?: string;
  total_holes?: string;
  notes?: string;
}

export interface HarvestFormErrors {
  actual_yield_kg?: string;
  saleable_count?: string;
  mortality_count?: string;
  harvest_notes?: string;
}

/**
 * Validasi client-side untuk Form Buat Sesi Tanam Baru
 */
export const validateCreateSession = (
  payload: Partial<CreateSessionPayload>,
  installationCapacity?: number
): SessionFormErrors => {
  const errors: SessionFormErrors = {};

  if (!payload.session_name || !payload.session_name.trim()) {
    errors.session_name = 'Nama sesi tanam wajib diisi';
  } else if (payload.session_name.trim().length > 150) {
    errors.session_name = 'Nama sesi maksimal 150 karakter';
  }

  if (!payload.plant_type_id || !payload.plant_type_id.trim()) {
    errors.plant_type_id = 'Varietas tanaman wajib dipilih';
  }

  if (!payload.location_id || !payload.location_id.trim()) {
    errors.location_id = 'Lokasi kebun wajib dipilih';
  }

  if (!payload.start_date || !payload.start_date.trim()) {
    errors.start_date = 'Tanggal mulai tanam wajib diisi';
  }

  if (payload.seeding_date && payload.start_date) {
    if (new Date(payload.seeding_date) > new Date(payload.start_date)) {
      errors.seeding_date = 'Tanggal semai tidak boleh melebihi tanggal mulai pindah tanam';
    }
  }

  if (payload.total_holes === undefined || payload.total_holes === null || isNaN(Number(payload.total_holes))) {
    errors.total_holes = 'Jumlah lubang tanam harus berupa angka valid';
  } else if (Number(payload.total_holes) < 1) {
    errors.total_holes = 'Jumlah lubang tanam minimal 1';
  } else if (installationCapacity !== undefined && Number(payload.total_holes) > installationCapacity) {
    errors.total_holes = `Jumlah lubang tanam melebihi kapasitas modul (${payload.total_holes} > ${installationCapacity})`;
  }

  if (payload.notes && payload.notes.trim().length > 500) {
    errors.notes = 'Catatan maksimal 500 karakter';
  }

  return errors;
};

/**
 * Validasi client-side untuk Form Pencatatan Panen Akhir
 */
export const validateCompleteHarvest = (
  payload: Partial<CompleteHarvestPayload>,
  totalHoles?: number
): HarvestFormErrors => {
  const errors: HarvestFormErrors = {};

  if (payload.actual_yield_kg === undefined || payload.actual_yield_kg === null || isNaN(Number(payload.actual_yield_kg))) {
    errors.actual_yield_kg = 'Total hasil panen riil harus berupa angka valid';
  } else if (Number(payload.actual_yield_kg) <= 0) {
    errors.actual_yield_kg = 'Total berat hasil panen (Kg) wajib lebih besar dari 0';
  }

  if (payload.saleable_count === undefined || payload.saleable_count === null || isNaN(Number(payload.saleable_count))) {
    errors.saleable_count = 'Jumlah tanaman layak jual harus berupa angka valid';
  } else if (Number(payload.saleable_count) < 0) {
    errors.saleable_count = 'Jumlah tanaman layak jual tidak boleh bernilai negatif';
  } else if (totalHoles !== undefined && Number(payload.saleable_count) > totalHoles) {
    errors.saleable_count = `Tanaman layak jual tidak boleh melebihi total lubang (${totalHoles})`;
  }

  if (payload.mortality_count === undefined || payload.mortality_count === null || isNaN(Number(payload.mortality_count))) {
    errors.mortality_count = 'Jumlah mortalitas harus berupa angka valid';
  } else if (Number(payload.mortality_count) < 0) {
    errors.mortality_count = 'Jumlah mortalitas tidak boleh bernilai negatif';
  } else if (totalHoles !== undefined && Number(payload.mortality_count) > totalHoles) {
    errors.mortality_count = `Mortalitas tidak boleh melebihi total lubang (${totalHoles})`;
  }

  if (
    totalHoles !== undefined &&
    Number(payload.saleable_count || 0) + Number(payload.mortality_count || 0) > totalHoles
  ) {
    errors.saleable_count = `Total tanaman layak jual dan mortalitas (${Number(payload.saleable_count || 0) + Number(payload.mortality_count || 0)}) tidak boleh melebihi kapasitas lubang sesi (${totalHoles})`;
  }

  if (payload.harvest_notes && payload.harvest_notes.trim().length > 500) {
    errors.harvest_notes = 'Catatan panen maksimal 500 karakter';
  }

  return errors;
};
