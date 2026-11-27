import { CreateItemCategoryPayload, CreateMasterItemPayload } from '../types';

export interface CategoryFormErrors {
  name?: string;
  description?: string;
}

export interface ItemFormErrors {
  name?: string;
  category_id?: string;
  default_unit?: string;
  min_stock_level?: string;
}

/**
 * Validasi client-side untuk Form Kategori Barang
 */
export const validateCategoryForm = (payload: Partial<CreateItemCategoryPayload>): CategoryFormErrors => {
  const errors: CategoryFormErrors = {};

  if (!payload.name || !payload.name.trim()) {
    errors.name = 'Nama kategori wajib diisi';
  } else if (payload.name.trim().length > 100) {
    errors.name = 'Nama kategori maksimal 100 karakter';
  }

  if (payload.description && payload.description.trim().length > 500) {
    errors.description = 'Deskripsi maksimal 500 karakter';
  }

  return errors;
};

/**
 * Validasi client-side untuk Form Master Barang
 */
export const validateItemForm = (payload: Partial<CreateMasterItemPayload>): ItemFormErrors => {
  const errors: ItemFormErrors = {};

  if (!payload.name || !payload.name.trim()) {
    errors.name = 'Nama barang wajib diisi';
  } else if (payload.name.trim().length > 150) {
    errors.name = 'Nama barang maksimal 150 karakter';
  }

  if (!payload.category_id || !payload.category_id.trim()) {
    errors.category_id = 'Kategori barang wajib dipilih';
  }

  if (payload.default_unit && payload.default_unit.trim().length > 30) {
    errors.default_unit = 'Satuan dasar maksimal 30 karakter';
  }

  if (payload.min_stock_level !== undefined && payload.min_stock_level !== null) {
    if (isNaN(Number(payload.min_stock_level))) {
      errors.min_stock_level = 'Batas stok minimum harus berupa angka valid';
    } else if (Number(payload.min_stock_level) < 0) {
      errors.min_stock_level = 'Batas stok minimum tidak boleh bernilai negatif';
    }
  }

  return errors;
};
