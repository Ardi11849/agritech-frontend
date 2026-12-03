'use client';

import React, { useState, useMemo } from 'react';
import { FaKey, FaEye, FaEyeSlash, FaCheck, FaTimes } from 'react-icons/fa';
import { ChangePasswordPayload } from '../types';

interface ChangePasswordFormProps {
  isSubmitting: boolean;
  onSubmit: (payload: ChangePasswordPayload) => Promise<void>;
}

interface StrengthEvaluation {
  score: 1 | 2 | 3;
  label: 'Lemah' | 'Sedang' | 'Kuat';
  colorText: string;
  barColor: string;
  hasMinLength: boolean;
  hasLetterAndNumber: boolean;
  hasUpperAndSymbolOrStrong: boolean;
}

const evaluatePasswordStrength = (password: string): StrengthEvaluation => {
  const trimmed = password.trim();
  const hasMinLength = trimmed.length >= 6;
  const hasLetter = /[a-zA-Z]/.test(trimmed);
  const hasNumber = /\d/.test(trimmed);
  const hasLetterAndNumber = hasLetter && hasNumber;
  const hasUpperAndLower = /[A-Z]/.test(trimmed) && /[a-z]/.test(trimmed);
  const hasSymbol = /[^a-zA-Z0-9]/.test(trimmed);
  const hasUpperAndSymbolOrStrong =
    trimmed.length >= 8 && hasUpperAndLower && (hasNumber || hasSymbol);

  if (hasUpperAndSymbolOrStrong && (hasSymbol || hasNumber)) {
    return {
      score: 3,
      label: 'Kuat',
      colorText: 'text-emerald-400',
      barColor: 'bg-emerald-500',
      hasMinLength,
      hasLetterAndNumber,
      hasUpperAndSymbolOrStrong,
    };
  }

  if (hasMinLength && (hasLetterAndNumber || trimmed.length >= 8)) {
    return {
      score: 2,
      label: 'Sedang',
      colorText: 'text-amber-400',
      barColor: 'bg-amber-500',
      hasMinLength,
      hasLetterAndNumber,
      hasUpperAndSymbolOrStrong,
    };
  }

  return {
    score: 1,
    label: 'Lemah',
    colorText: 'text-rose-400',
    barColor: 'bg-rose-500',
    hasMinLength,
    hasLetterAndNumber,
    hasUpperAndSymbolOrStrong,
  };
};

export const ChangePasswordForm: React.FC<ChangePasswordFormProps> = ({
  isSubmitting,
  onSubmit,
}) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [formError, setFormError] = useState<string | null>(null);

  const strength = useMemo(
    () => (newPassword.length > 0 ? evaluatePasswordStrength(newPassword) : null),
    [newPassword]
  );

  const isConfirmMatch =
    confirmPassword.length > 0 && newPassword.trim() === confirmPassword.trim();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedNew = newPassword.trim();
    const trimmedConfirm = confirmPassword.trim();
    const trimmedCurrent = currentPassword.trim();

    if (!currentPassword) {
      setFormError('Password saat ini wajib diisi.');
      return;
    }

    if (trimmedNew.length < 6 || trimmedNew.length > 128) {
      setFormError('Password baru minimal 6 karakter dan maksimal 128 karakter.');
      return;
    }

    if (!trimmedConfirm) {
      setFormError('Konfirmasi password baru wajib diisi.');
      return;
    }

    if (trimmedNew !== trimmedConfirm) {
      setFormError('Konfirmasi password baru tidak cocok.');
      return;
    }

    if (trimmedNew === trimmedCurrent) {
      setFormError('Password baru tidak boleh sama dengan password saat ini.');
      return;
    }

    try {
      await onSubmit({
        current_password: currentPassword,
        new_password: trimmedNew,
        confirm_password: trimmedConfirm,
      });
      // Reset inputs & visibility toggles only on success
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setShowCurrent(false);
      setShowNew(false);
      setShowConfirm(false);
    } catch (err: unknown) {
      setFormError(
        err instanceof Error ? err.message : 'Gagal memperbarui password.'
      );
    }
  };

  return (
    <div className="bg-[#141A28] border border-slate-800 rounded-2xl shadow-xs overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-slate-800/80 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 flex-shrink-0">
          <FaKey className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wide">
            Keamanan &amp; Ganti Password
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Gunakan kombinasi huruf, angka, dan simbol minimal 6 karakter untuk keamanan maksimal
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

        {/* Password Saat Ini */}
        <div>
          <label
            htmlFor="profile-current-password"
            className="block text-xs font-medium text-slate-300 mb-1.5"
          >
            Password Saat Ini *:
          </label>
          <div className="relative">
            <input
              id="profile-current-password"
              name="currentPassword"
              type={showCurrent ? 'text' : 'password'}
              required
              autoComplete="current-password"
              disabled={isSubmitting}
              value={currentPassword}
              onChange={(e) => {
                setCurrentPassword(e.target.value);
                if (formError) setFormError(null);
              }}
              placeholder="Masukkan password Anda saat ini"
              className="w-full px-3.5 py-2.5 pr-11 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => setShowCurrent((prev) => !prev)}
              aria-label={showCurrent ? 'Sembunyikan password saat ini' : 'Tampilkan password saat ini'}
              className="min-w-[36px] min-h-[36px] absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center text-slate-400 hover:text-slate-200 rounded-lg cursor-pointer"
            >
              {showCurrent ? <FaEyeSlash className="w-4 h-4" /> : <FaEye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Password Baru + Strength Meter */}
        <div className="space-y-2">
          <label
            htmlFor="profile-new-password"
            className="block text-xs font-medium text-slate-300"
          >
            Password Baru *:
          </label>
          <div className="relative">
            <input
              id="profile-new-password"
              name="newPassword"
              type={showNew ? 'text' : 'password'}
              required
              minLength={6}
              maxLength={128}
              autoComplete="new-password"
              disabled={isSubmitting}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full px-3.5 py-2.5 pr-11 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => setShowNew((prev) => !prev)}
              aria-label={showNew ? 'Sembunyikan password baru' : 'Tampilkan password baru'}
              className="min-w-[36px] min-h-[36px] absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center text-slate-400 hover:text-slate-200 rounded-lg cursor-pointer"
            >
              {showNew ? <FaEyeSlash className="w-4 h-4" /> : <FaEye className="w-4 h-4" />}
            </button>
          </div>

          {strength && (
            <div className="p-3 rounded-xl bg-[#080D1A] border border-slate-800/80 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Kekuatan Password:</span>
                <span className={`font-semibold ${strength.colorText}`}>
                  {strength.label}
                </span>
              </div>

              {/* 3-Segment Strength Bar */}
              <div className="grid grid-cols-3 gap-1.5 h-1.5">
                {[1, 2, 3].map((segment) => (
                  <div
                    key={segment}
                    className={`rounded-full transition-colors duration-200 ${
                      segment <= strength.score ? strength.barColor : 'bg-slate-800'
                    }`}
                  />
                ))}
              </div>

              {/* Micro Criteria Checklist */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] pt-0.5">
                <span
                  className={`inline-flex items-center gap-1 ${
                    strength.hasMinLength ? 'text-emerald-400' : 'text-slate-500'
                  }`}
                >
                  <FaCheck className="w-2.5 h-2.5" />
                  <span>Min. 6 karakter</span>
                </span>
                <span
                  className={`inline-flex items-center gap-1 ${
                    strength.hasLetterAndNumber ? 'text-emerald-400' : 'text-slate-500'
                  }`}
                >
                  <FaCheck className="w-2.5 h-2.5" />
                  <span>Huruf &amp; Angka</span>
                </span>
                <span
                  className={`inline-flex items-center gap-1 ${
                    strength.hasUpperAndSymbolOrStrong ? 'text-emerald-400' : 'text-slate-500'
                  }`}
                >
                  <FaCheck className="w-2.5 h-2.5" />
                  <span>Huruf Besar / Simbol (≥8)</span>
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Konfirmasi Password Baru */}
        <div className="space-y-1.5">
          <label
            htmlFor="profile-confirm-password"
            className="block text-xs font-medium text-slate-300"
          >
            Konfirmasi Password Baru *:
          </label>
          <div className="relative">
            <input
              id="profile-confirm-password"
              name="confirmPassword"
              type={showConfirm ? 'text' : 'password'}
              required
              autoComplete="new-password"
              disabled={isSubmitting}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Ulangi password baru Anda"
              className="w-full px-3.5 py-2.5 pr-11 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => setShowConfirm((prev) => !prev)}
              aria-label={
                showConfirm ? 'Sembunyikan konfirmasi password' : 'Tampilkan konfirmasi password'
              }
              className="min-w-[36px] min-h-[36px] absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center text-slate-400 hover:text-slate-200 rounded-lg cursor-pointer"
            >
              {showConfirm ? <FaEyeSlash className="w-4 h-4" /> : <FaEye className="w-4 h-4" />}
            </button>
          </div>

          {confirmPassword.length > 0 && (
            <p
              className={`text-[11px] font-medium inline-flex items-center gap-1.5 ${
                isConfirmMatch ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {isConfirmMatch ? (
                <>
                  <FaCheck className="w-3 h-3" />
                  <span>Konfirmasi password cocok</span>
                </>
              ) : (
                <>
                  <FaTimes className="w-3 h-3" />
                  <span>Konfirmasi password belum cocok</span>
                </>
              )}
            </p>
          )}
        </div>

        {/* Submit Action */}
        <div className="pt-3 border-t border-slate-800/80 flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-md shadow-emerald-900/30 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <FaKey className="w-3.5 h-3.5" />
            )}
            <span>{isSubmitting ? 'Menyimpan...' : 'Perbarui Password'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
