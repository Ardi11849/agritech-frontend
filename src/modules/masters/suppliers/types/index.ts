export const SUPPLIER_CATEGORY_PRESETS = [
  'Nutrisi & Pupuk',
  'Benih & Bibit',
  'Media Tanam',
  'Peralatan & Aset',
  'Kemasan & Packaging',
  'Lainnya',
] as const;

export type SupplierCategoryPreset = typeof SUPPLIER_CATEGORY_PRESETS[number];

export interface SupplierItem extends Record<string, unknown> {
  id: string;
  name: string;
  category: string;
  contact_person: string;
  phone: string | null;
  address: string;
  is_active: boolean;
  created_at: string;
  created_by?: string | null;
  modify_at: string;
  modify_by?: string | null;
}

export interface CreateSupplierPayload extends Record<string, unknown> {
  name: string;
  category?: string;
  contact_person?: string;
  phone?: string | null;
  address?: string;
  is_active?: boolean;
}

export type UpdateSupplierPayload = CreateSupplierPayload;

export interface SupplierListParams {
  category?: string;
  search?: string;
  is_active?: boolean;
}

export interface SupplierStats {
  totalSuppliers: number;
  activeSuppliers: number;
  totalCategories: number;
  validContacts: number;
}
