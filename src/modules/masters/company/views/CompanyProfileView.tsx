'use client';

import React, { useState } from 'react';
import { FaSync } from 'react-icons/fa';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { useCompanyProfile } from '../hooks/useCompanyProfile';
import { CompanyProfileForm } from '../components/CompanyProfileForm';
import { CompanyLetterheadPreview } from '../components/CompanyLetterheadPreview';
import { CompanyProfile, UpdateCompanyProfilePayload } from '../types';

const toDraft = (profile: CompanyProfile): UpdateCompanyProfilePayload => ({
  business_name: profile.business_name || '',
  owner_name: profile.owner_name || '',
  tagline: profile.tagline || '',
  address: profile.address || '',
  phone: profile.phone || '',
  email: profile.email || '',
  nib: profile.nib || '',
  npwp: profile.npwp || '',
  bank_name: profile.bank_name || '',
  bank_account_number: profile.bank_account_number || '',
  bank_account_holder: profile.bank_account_holder || '',
  invoice_footer_note: profile.invoice_footer_note || '',
});

const CompanyProfileEditor: React.FC<{
  profile: CompanyProfile;
  isSubmitting: boolean;
  onSubmit: (payload: UpdateCompanyProfilePayload) => Promise<void>;
}> = ({ profile, isSubmitting, onSubmit }) => {
  const [draft, setDraft] = useState<UpdateCompanyProfilePayload>(() => toDraft(profile));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7">
        <CompanyProfileForm
          draft={draft}
          isSubmitting={isSubmitting}
          onDraftChange={setDraft}
          onSubmit={onSubmit}
        />
      </div>
      <div className="lg:col-span-5">
        <CompanyLetterheadPreview draft={draft} lastUpdated={profile.modify_at} />
      </div>
    </div>
  );
};

export const CompanyProfileView: React.FC = () => {
  const {
    profile,
    isLoading,
    fetchError,
    isSubmitting,
    refetch,
    handleUpdateProfile,
  } = useCompanyProfile();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Identitas & Rekening Usaha"
        description="Data ini otomatis tampil sebagai kop resmi Invoice Penjualan, Surat Jalan, dan Rekap SPT Tahunan"
        breadcrumbItems={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Masters', href: '/masters/plant' },
          { label: 'Identitas Usaha' },
        ]}
      />

      {/* Loading Skeleton 2-Column */}
      {isLoading && !profile && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-pulse">
          <div className="lg:col-span-7 h-[520px] rounded-2xl bg-slate-800/40 border border-slate-800/60" />
          <div className="lg:col-span-5 h-96 rounded-2xl bg-slate-800/40 border border-slate-800/60" />
        </div>
      )}

      {/* Error State */}
      {!isLoading && fetchError && !profile && (
        <div className="p-6 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-center space-y-3 max-w-lg mx-auto my-8">
          <p className="text-sm font-bold text-rose-200">Gagal Memuat Identitas Usaha</p>
          <p className="text-xs text-rose-300/90 leading-relaxed">{fetchError}</p>
          <button
            type="button"
            onClick={refetch}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white transition-colors cursor-pointer"
          >
            <FaSync className="w-3 h-3" />
            <span>Coba Muat Ulang</span>
          </button>
        </div>
      )}

      {/* Loaded Editor + Live WYSIWYG Preview */}
      {profile && (
        <CompanyProfileEditor
          key={`${profile.id}-${profile.modify_at}`}
          profile={profile}
          isSubmitting={isSubmitting}
          onSubmit={handleUpdateProfile}
        />
      )}
    </div>
  );
};
