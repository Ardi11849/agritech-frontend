export const CUSTOMER_SEGMENT_PRESETS = [
  'Restoran & Cafe',
  'Supermarket & Retail',
  'Hotel & Catering',
  'Reseller / B2B',
  'End-User',
] as const;

export type CustomerSegmentPreset = typeof CUSTOMER_SEGMENT_PRESETS[number];

export interface CustomerItem extends Record<string, unknown> {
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

export interface CreateCustomerPayload extends Record<string, unknown> {
  name: string;
  category?: string;
  contact_person?: string;
  phone?: string | null;
  address?: string;
  is_active?: boolean;
}

export type UpdateCustomerPayload = CreateCustomerPayload;

export interface CustomerListParams {
  category?: string;
  search?: string;
  is_active?: boolean;
}

export interface CustomerStats {
  totalCustomers: number;
  activeCustomers: number;
  totalCategories: number;
  validContacts: number;
}
