'use client';

import React, { useState } from 'react';
import { FaBuilding, FaFileContract, FaUniversity, FaSave, FaInfoCircle } from 'react-icons/fa';
import { UpdateCompanyProfilePayload } from '../types';

interface CompanyProfileFormProps {
  draft: UpdateCompanyProfilePayload;
  isSubmitting: boolean;
  onDraftChange: (next: UpdateCompanyProfilePayload) => void;
  onSubmit: (payload: UpdateCompanyProfilePayload) => Promise<void>;
}

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

export const CompanyProfileForm: React.FC<CompanyProfileFormProps> = ({
  draft,
  isSubmitting,
  onDraftChange,
  onSubmit,
}) => {
  const [formError, setFormError] = useState<string | null>(null);

  const updateField = <K extends keyof UpdateCompanyProfilePayload>(
    key: K,
    value: UpdateCompanyProfilePayload[K]
  ) => {
    if (formError) setFormError(null);
    onDraftChange({ ...draft, [key]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = (draft.business_name || '').trim();
    const trimmedEmail = (draft.email || '').trim();

    if (!trimmedName || trimmedName.length > 150) {
      setFormError('Nama usaha wajib diisi (maksimal 150 karakter).');
      return;
    }

    if (trimmedEmail && (!EMAIL_REGEX.test(trimmedEmail) || trimmedEmail.length > 100)) {
      setFormError('Format alamat email usaha tidak valid (maksimal 100 karakter).');
      return;
    }

    try {
      await onSubmit({
        business_name: trimmedName,
        owner_name: (draft.owner_name || '').trim(),
        tagline: (draft.tagline || '').trim(),
        address: (draft.address || '').trim(),
        phone: (draft.phone || '').trim(),
        email: trimmedEmail,
        nib: (draft.nib || '').trim(),
        npwp: (draft.npwp || '').trim(),
        bank_name: (draft.bank_name || '').trim(),
        bank_account_number: (draft.bank_account_number || '').trim(),
        bank_account_holder: (draft.bank_account_holder || '').trim(),
        invoice_footer_note: (draft.invoice_footer_note || '').trim(),
      });
    } catch (err: unknown) {
      setFormError(
        err instanceof Error ? err.message : 'Gagal memperbarui identitas & rekening usaha.'
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#141A28] border border-slate-800 rounded-2xl shadow-xs overflow-hidden divide-y divide-slate-800/80"
    >
      {formError && (
        <div className="p-4 bg-rose-500/10 border-b border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
          <span>⚠️</span>
          <span>{formError}</span>
        </div>
      )}

      {/* Section 1: Identitas & Kontak Usaha */}
      <div className="p-5 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
            <FaBuilding className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wide">
              1. Identitas &amp; Kontak Usaha
            </h3>
            <p className="text-[11px] text-slate-400">
              Nama brand kebun, penanggung jawab, alamat, dan kontak resmi
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="company-business-name" className="block text-xs font-medium text-slate-300 mb-1.5">
              Nama Usaha / Brand Kebun *:
            </label>
            <input
              id="company-business-name"
              type="text"
              required
              maxLength={150}
              disabled={isSubmitting}
              value={draft.business_name}
              onChange={(e) => updateField('business_name', e.target.value)}
              placeholder="AgriTech Smart Farm"
              className="notranslate w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="company-owner-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                Nama Pemilik / Penanggung Jawab:
              </label>
              <input
                id="company-owner-name"
                type="text"
                maxLength={150}
                disabled={isSubmitting}
                value={draft.owner_name || ''}
                onChange={(e) => updateField('owner_name', e.target.value)}
                placeholder="Contoh: Ardi Pratama"
                className="notranslate w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
              />
            </div>

            <div>
              <label htmlFor="company-tagline" className="block text-xs font-medium text-slate-300 mb-1.5">
                Tagline Usaha:
              </label>
              <input
                id="company-tagline"
                type="text"
                maxLength={200}
                disabled={isSubmitting}
                value={draft.tagline || ''}
                onChange={(e) => updateField('tagline', e.target.value)}
                placeholder="Precision Aeroponic & Hydroponic Produce"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
              />
            </div>
          </div>

          <div>
            <label htmlFor="company-address" className="block text-xs font-medium text-slate-300 mb-1.5">
              Alamat Lengkap Kebun / Usaha:
            </label>
            <textarea
              id="company-address"
              rows={2}
              maxLength={500}
              disabled={isSubmitting}
              value={draft.address || ''}
              onChange={(e) => updateField('address', e.target.value)}
              placeholder="Jl. Perkebunan Mandiri No. 12, Lembang, Jawa Barat"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 resize-none disabled:opacity-60"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="company-phone" className="block text-xs font-medium text-slate-300 mb-1.5">
                Telepon / WhatsApp:
              </label>
              <input
                id="company-phone"
                type="text"
                maxLength={50}
                disabled={isSubmitting}
                value={draft.phone || ''}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="0812-3456-7890"
                className="notranslate w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs sm:text-sm font-mono focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
              />
            </div>

            <div>
              <label htmlFor="company-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                Email Usaha:
              </label>
              <input
                id="company-email"
                type="email"
                maxLength={100}
                disabled={isSubmitting}
                value={draft.email || ''}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="hi@agritech.id"
                className="notranslate w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Legalitas & Perpajakan (Opsional) */}
      <div className="p-5 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0">
            <FaFileContract className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wide">
              2. Legalitas &amp; Perpajakan (Opsional)
            </h3>
            <p className="text-[11px] text-slate-400">
              Ditampilkan pada kop Invoice dan lampiran Rekap SPT Tahunan
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="company-nib" className="block text-xs font-medium text-slate-300 mb-1.5">
              Nomor NIB (OSS):
            </label>
            <input
              id="company-nib"
              type="text"
              maxLength={50}
              disabled={isSubmitting}
              value={draft.nib || ''}
              onChange={(e) => updateField('nib', e.target.value)}
              placeholder="Contoh: 1234567890123"
              className="notranslate w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs sm:text-sm font-mono focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
            />
          </div>

          <div>
            <label htmlFor="company-npwp" className="block text-xs font-medium text-slate-300 mb-1.5">
              NPWP / NIK 16 Digit:
            </label>
            <input
              id="company-npwp"
              type="text"
              maxLength={50}
              disabled={isSubmitting}
              value={draft.npwp || ''}
              onChange={(e) => updateField('npwp', e.target.value)}
              placeholder="Contoh: 12.345.678.9-421.000"
              className="notranslate w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs sm:text-sm font-mono focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
            />
          </div>
        </div>

        <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
          <FaInfoCircle className="w-3 h-3 text-indigo-400 flex-shrink-0" />
          <span>Opsional — bisa diisi kapan saja setelah usaha berjalan. Tidak akan tampil di dokumen jika dikosongkan.</span>
        </p>
      </div>

      {/* Section 3: Rekening Pembayaran & Footer Invoice */}
      <div className="p-5 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 flex-shrink-0">
            <FaUniversity className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wide">
              3. Rekening Pembayaran &amp; Footer Invoice
            </h3>
            <p className="text-[11px] text-slate-400">
              Tampil otomatis pada kotak instruksi transfer di Invoice Penjualan
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="company-bank-name" className="block text-xs font-medium text-slate-300 mb-1.5">
              Nama Bank:
            </label>
            <input
              id="company-bank-name"
              type="text"
              maxLength={100}
              disabled={isSubmitting}
              value={draft.bank_name || ''}
              onChange={(e) => updateField('bank_name', e.target.value)}
              placeholder="Contoh: Bank BCA / Bank Mandiri"
              className="notranslate w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
            />
          </div>

          <div>
            <label htmlFor="company-bank-number" className="block text-xs font-medium text-slate-300 mb-1.5">
              Nomor Rekening:
            </label>
            <input
              id="company-bank-number"
              type="text"
              maxLength={50}
              disabled={isSubmitting}
              value={draft.bank_account_number || ''}
              onChange={(e) => updateField('bank_account_number', e.target.value)}
              placeholder="Contoh: 1234567890"
              className="notranslate w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs sm:text-sm font-mono focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
            />
          </div>
        </div>

        <div>
          <label htmlFor="company-bank-holder" className="block text-xs font-medium text-slate-300 mb-1.5">
            Atas Nama Rekening:
          </label>
          <input
            id="company-bank-holder"
            type="text"
            maxLength={150}
            disabled={isSubmitting}
            value={draft.bank_account_holder || ''}
            onChange={(e) => updateField('bank_account_holder', e.target.value)}
            placeholder="Contoh: Ardi Pratama"
            className="notranslate w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
          />
        </div>

        <div>
          <label htmlFor="company-footer-note" className="block text-xs font-medium text-slate-300 mb-1.5">
            Catatan Kaki Invoice (Footer Note):
          </label>
          <textarea
            id="company-footer-note"
            rows={2}
            maxLength={500}
            disabled={isSubmitting}
            value={draft.invoice_footer_note || ''}
            onChange={(e) => updateField('invoice_footer_note', e.target.value)}
            placeholder="Terima kasih atas kepercayaan Anda. Pembayaran dapat ditransfer ke rekening tertera."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 resize-none disabled:opacity-60"
          />
        </div>

        {/* Footer Submit */}
        <div className="pt-3 border-t border-slate-800/80 flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-md shadow-emerald-900/30 cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <FaSave className="w-3.5 h-3.5" />
            )}
            <span>{isSubmitting ? 'Menyimpan...' : 'Simpan Identitas Usaha'}</span>
          </button>
        </div>
      </div>
    </form>
  );
};
