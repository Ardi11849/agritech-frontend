import { CreateInstallationPayload } from '../types';

export const validateInstallationForm = (
  payload: CreateInstallationPayload
): string | null => {
  if (!payload.location_id || !payload.location_id.trim()) {
    return 'Lokasi kebun wajib dipilih.';
  }
  if (!payload.name || !payload.name.trim()) {
    return 'Nama unit instalasi wajib diisi.';
  }
  if (payload.name.trim().length > 100) {
    return 'Nama unit instalasi maksimal 100 karakter.';
  }
  const holes = Number(payload.capacity_holes);
  if (isNaN(holes) || holes < 1) {
    return 'Kapasitas lubang tanam minimal 1 lubang.';
  }
  if (payload.notes && payload.notes.trim().length > 500) {
    return 'Catatan unit instalasi maksimal 500 karakter.';
  }
  return null;
};
