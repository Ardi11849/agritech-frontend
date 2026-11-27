import { CreateMovementPayload, CreateStockOpnamePayload } from '../types';

export interface MovementFormErrors {
  item_id?: string;
  movement_type?: string;
  quantity?: string;
  unit_cost?: string;
  partner?: string;
  reference_no?: string;
  notes?: string;
}

export interface StockOpnameFormErrors {
  item_id?: string;
  actual_physical_stock?: string;
  notes?: string;
  reference_no?: string;
}

/**
 * Validasi client-side untuk Form Mutasi Pergerakan Stok
 */
export const validateMovementForm = (
  payload: Partial<CreateMovementPayload>,
  availableStock?: number
): MovementFormErrors => {
  const errors: MovementFormErrors = {};

  if (!payload.item_id || !payload.item_id.trim()) {
    errors.item_id = 'Barang yang dimutasi wajib dipilih';
  }

  if (!payload.movement_type) {
    errors.movement_type = 'Tipe pergerakan stok wajib dipilih';
  }

  if (payload.quantity === undefined || payload.quantity === null || isNaN(Number(payload.quantity))) {
    errors.quantity = 'Kuantitas mutasi harus berupa angka valid';
  } else if (Number(payload.quantity) <= 0) {
    errors.quantity = 'Kuantitas mutasi harus lebih besar dari 0.00';
  } else if (
    (payload.movement_type === 'STOCK_OUT' || payload.movement_type === 'RETURN_OUT') &&
    availableStock !== undefined &&
    Number(payload.quantity) > availableStock
  ) {
    errors.quantity = `Kuantitas melebihi stok tersedia (${Number(payload.quantity).toFixed(2)} > ${availableStock.toFixed(2)})`;
  }

  if (payload.movement_type === 'STOCK_IN') {
    if (payload.unit_cost !== undefined && payload.unit_cost !== null) {
      if (isNaN(Number(payload.unit_cost)) || Number(payload.unit_cost) < 0) {
        errors.unit_cost = 'Harga satuan pembelian tidak boleh bernilai negatif';
      }
    }
  }

  if (payload.reference_no && payload.reference_no.trim().length > 100) {
    errors.reference_no = 'Nomor referensi maksimal 100 karakter';
  }

  if (payload.notes && payload.notes.trim().length > 500) {
    errors.notes = 'Catatan mutasi maksimal 500 karakter';
  }

  return errors;
};

/**
 * Validasi client-side untuk Form Stok Opname Fisik
 */
export const validateStockOpnameForm = (
  payload: Partial<CreateStockOpnamePayload>
): StockOpnameFormErrors => {
  const errors: StockOpnameFormErrors = {};

  if (!payload.item_id || !payload.item_id.trim()) {
    errors.item_id = 'Barang yang diopname wajib dipilih';
  }

  if (
    payload.actual_physical_stock === undefined ||
    payload.actual_physical_stock === null ||
    isNaN(Number(payload.actual_physical_stock))
  ) {
    errors.actual_physical_stock = 'Hasil hitung fisik aktual harus berupa angka valid';
  } else if (Number(payload.actual_physical_stock) < 0) {
    errors.actual_physical_stock = 'Hasil hitung fisik tidak boleh bernilai negatif';
  }

  if (!payload.notes || !payload.notes.trim()) {
    errors.notes = 'Alasan / berita acara opname wajib diisi sebagai bukti audit';
  } else if (payload.notes.trim().length < 3) {
    errors.notes = 'Alasan opname minimal 3 karakter';
  } else if (payload.notes.trim().length > 500) {
    errors.notes = 'Catatan opname maksimal 500 karakter';
  }

  if (payload.reference_no && payload.reference_no.trim().length > 100) {
    errors.reference_no = 'Nomor referensi maksimal 100 karakter';
  }

  return errors;
};
