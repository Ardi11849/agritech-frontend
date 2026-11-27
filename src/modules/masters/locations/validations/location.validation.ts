import { CreateLocationPayload } from '../types';

export const validateLocationForm = (payload: CreateLocationPayload): string | null => {
  if (!payload.name || !payload.name.trim()) {
    return 'Nama lokasi kebun wajib diisi.';
  }
  if (payload.name.trim().length > 100) {
    return 'Nama lokasi kebun maksimal 100 karakter.';
  }
  if (payload.manager_name && payload.manager_name.trim().length > 100) {
    return 'Nama penanggung jawab/manajer maksimal 100 karakter.';
  }
  if (payload.address && payload.address.trim().length > 500) {
    return 'Alamat lokasi maksimal 500 karakter.';
  }
  return null;
};
