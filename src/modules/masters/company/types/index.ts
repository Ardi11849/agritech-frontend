// ==========================================
// Master Data / Company Profile Types (src/modules/masters/company/types/index.ts)
// ==========================================

export interface CompanyProfile {
  id: string;
  business_name: string;
  owner_name: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  nib: string;
  npwp: string;
  bank_name: string;
  bank_account_number: string;
  bank_account_holder: string;
  invoice_footer_note: string;
  created_at: string;
  created_by: string;
  modify_at: string;
  modify_by: string;
}

export interface UpdateCompanyProfilePayload {
  business_name: string;
  owner_name?: string;
  tagline?: string;
  address?: string;
  phone?: string;
  email?: string;
  nib?: string;
  npwp?: string;
  bank_name?: string;
  bank_account_number?: string;
  bank_account_holder?: string;
  invoice_footer_note?: string;
}

export const DEFAULT_COMPANY_PROFILE: CompanyProfile = {
  id: 'company_default',
  business_name: 'AgriTech Smart Farm',
  owner_name: '',
  tagline: 'Precision Aeroponic & Hydroponic Produce',
  address: '',
  phone: '',
  email: '',
  nib: '',
  npwp: '',
  bank_name: '',
  bank_account_number: '',
  bank_account_holder: '',
  invoice_footer_note:
    'Terima kasih atas kepercayaan Anda. Pembayaran dapat ditransfer ke rekening tertera.',
  created_at: '',
  created_by: 'system',
  modify_at: '',
  modify_by: 'system',
};
