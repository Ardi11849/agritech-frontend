import { CreateCustomerPayload } from '../types';
import { validatePhone } from '@/modules/core/utils';

export interface CustomerFormErrors {
  name?: string;
  category?: string;
  contact_person?: string;
  phone?: string;
  address?: string;
}

/**
 * Validasi client-side untuk Form Pelanggan / Customer
 */
export const validateCustomerForm = (
  payload: Partial<CreateCustomerPayload>
): CustomerFormErrors => {
  const errors: CustomerFormErrors = {};

  if (!payload.name || !payload.name.trim()) {
    errors.name = 'Nama pelanggan / institusi wajib diisi';
  } else if (payload.name.trim().length > 150) {
    errors.name = 'Nama pelanggan maksimal 150 karakter';
  }

  if (payload.category && payload.category.trim().length > 100) {
    errors.category = 'Segmen pelanggan maksimal 100 karakter';
  }

  if (payload.contact_person && payload.contact_person.trim().length > 100) {
    errors.contact_person = 'Nama PIC kontak maksimal 100 karakter';
  }

  if (payload.phone && payload.phone.trim()) {
    const phoneErr = validatePhone(payload.phone);
    if (phoneErr) {
      errors.phone = phoneErr;
    }
  }

  if (payload.address && payload.address.trim().length > 500) {
    errors.address = 'Alamat drop-off maksimal 500 karakter';
  }

  return errors;
};
