'use client';

import React, { useState } from 'react';
import { FaUserEdit, FaLock, FaSave, FaInfoCircle } from 'react-icons/fa';
import { UserProfile, UpdateProfilePayload } from '../types';

interface EditProfileFormProps {
  profile: UserProfile;
  isSubmitting: boolean;
  onSubmit: (payload: UpdateProfilePayload) => Promise<void>;
}

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

export const EditProfileForm: React.FC<EditProfileFormProps> = ({
  profile,
  isSubmitting,
  onSubmit,
}) => {
  const [name, setName] = useState(profile.name || '');
  const [email, setEmail] = useState(profile.email || '');
  const [formError, setFormError] = useState<string | null>(null);

  const isDirty =
    name.trim() !== (profile.name || '').trim() ||
    email.trim().toLowerCase() !== (profile.email || '').trim().toLowerCase();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (trimmedName.length < 1 || trimmedName.length > 100) {
      setFormError('Nama lengkap harus antara 1 hingga 100 karakter.');
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail) || trimmedEmail.length > 100) {
      setFormError('Format alamat email tidak valid (maksimal 100 karakter).');
      return;
    }

    try {
      await onSubmit({
        name: trimmedName,
        email: trimmedEmail,
      });
    } catch (err: unknown) {
      setFormError(
        err instanceof Error ? err.message : 'Gagal memperbarui profil akun.'
      );
    }
  };

  return (
    <div className="bg-[#141A28] border border-slate-800 rounded-2xl shadow-xs overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-slate-800/80 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
          <FaUserEdit className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wide">
            Informasi Pribadi
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Perbarui nama tampilan dan alamat email aktif akun Anda
          </p>
        </div>
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit} className="p-5 space-y-4">
        {formError && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2"
          >
            <span>⚠️</span>
            <span>{formError}</span>
          </div>
        )}

        <div>
          <label
            htmlFor="profile-full-name"
            className="block text-xs font-medium text-slate-300 mb-1.5"
          >
            Nama Lengkap *:
          </label>
          <input
            id="profile-full-name"
            name="name"
            type="text"
            required
            maxLength={100}
            disabled={isSubmitting}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (formError) setFormError(null);
            }}
            placeholder="Masukkan nama lengkap Anda"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor="profile-email"
            className="block text-xs font-medium text-slate-300 mb-1.5"
          >
            Alamat Email *:
          </label>
          <input
            id="profile-email"
            name="email"
            type="email"
            required
            maxLength={100}
            disabled={isSubmitting}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (formError) setFormError(null);
            }}
            placeholder="nama@agritech.id"
            className="notranslate w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
          />
        </div>

        {/* Read-only Fields: Username & Role */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div>
            <label
              htmlFor="profile-username"
              className="block text-xs font-medium text-slate-400 mb-1.5"
            >
              Username (Read-only):
            </label>
            <div className="relative">
              <FaLock className="w-3 h-3 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="profile-username"
                type="text"
                readOnly
                disabled
                value={profile.username}
                className="notranslate w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-800/70 bg-slate-900/60 text-slate-400 text-xs sm:text-sm font-mono cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="profile-role"
              className="block text-xs font-medium text-slate-400 mb-1.5"
            >
              Peran / Role (Read-only):
            </label>
            <div className="relative">
              <FaLock className="w-3 h-3 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="profile-role"
                type="text"
                readOnly
                disabled
                value={profile.role_name || 'OPERATOR'}
                className="notranslate w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-800/70 bg-slate-900/60 text-slate-400 text-xs sm:text-sm uppercase cursor-not-allowed"
              />
            </div>
          </div>
        </div>

        <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
          <FaInfoCircle className="w-3 h-3 text-slate-400 flex-shrink-0" />
          <span>Hubungi Administrator untuk mengubah username atau peran akses.</span>
        </p>

        {/* Submit Action */}
        <div className="pt-3 border-t border-slate-800/80 flex justify-end">
          <button
            type="submit"
            disabled={!isDirty || isSubmitting}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-md shadow-emerald-900/30 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <FaSave className="w-3.5 h-3.5" />
            )}
            <span>{isSubmitting ? 'Menyimpan...' : 'Simpan Perubahan Profil'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
