'use client';

import React, { useState } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import { UserItem, CreateUserPayload, UpdateUserPayload } from '../types';
import { RoleItem } from '@/modules/masters/roles/types';
import { validateUserForm } from '../validations/user.validation';
import { extractErrorMessage } from '@/modules/core/utils';

export interface UserFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateUserPayload | UpdateUserPayload) => Promise<void>;
  initialData?: UserItem | null;
  roles: RoleItem[];
  isSubmitting?: boolean;
}

interface UserFormContentProps {
  initialData?: UserItem | null;
  roles: RoleItem[];
  onSubmit: (payload: CreateUserPayload | UpdateUserPayload) => Promise<void>;
  onClose: () => void;
  isSubmitting?: boolean;
}

const UserFormContent = ({
  initialData,
  roles,
  onSubmit,
  onClose,
  isSubmitting = false,
}: UserFormContentProps) => {
  const isEdit = Boolean(initialData);

  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    username: initialData?.username || '',
    email: initialData?.email || '',
    password: '',
    role_id: initialData?.role_id || (roles[0]?.id || ''),
    is_active: initialData?.is_active ?? true,
  });

  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleActiveToggle = (val: boolean) => {
    setFormData((prev) => ({ ...prev, is_active: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const validationError = validateUserForm({
      name: formData.name,
      username: formData.username,
      email: formData.email,
      password: formData.password,
      role_id: formData.role_id,
      isEdit,
    });

    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    try {
      if (isEdit) {
        const payload: UpdateUserPayload = {
          name: formData.name.trim(),
          username: formData.username.trim(),
          email: formData.email.trim(),
          role_id: formData.role_id,
          is_active: formData.is_active,
        };
        if (formData.password.trim()) {
          payload.password = formData.password.trim();
        }
        await onSubmit(payload);
      } else {
        const payload: CreateUserPayload = {
          name: formData.name.trim(),
          username: formData.username.trim(),
          email: formData.email.trim(),
          password: formData.password.trim(),
          role_id: formData.role_id,
          is_active: formData.is_active,
        };
        await onSubmit(payload);
      }
    } catch (err: unknown) {
      setErrorMessage(extractErrorMessage(err, 'Terjadi kesalahan saat memproses data pengguna.'));
    }
  };

  return (
    <>
      <form id="user-form" onSubmit={handleSubmit} className="space-y-4">
        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2">
            <span className="font-bold">Error:</span>
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Nama Lengkap */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Nama Lengkap <span className="text-rose-400">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Masukkan nama lengkap pengguna, contoh: Budi Pratama"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm transition-colors"
            required
          />
        </div>

        {/* 2 Kolom: Username & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label translate="no" className="notranslate block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Username <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              name="username"
              translate="no"
              value={formData.username}
              onChange={handleChange}
              placeholder="budi_kebun"
              className="notranslate w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm font-mono transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Email Perusahaan <span className="text-rose-400">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="budi@agritech.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm transition-colors"
              required
            />
          </div>
        </div>

        {/* Kata Sandi */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Kata Sandi (Password) {!isEdit && <span className="text-rose-400">*</span>}
            </label>
            {isEdit && (
              <span className="text-[11px] text-slate-400 italic">
                Kosongkan jika tidak ingin mengubah
              </span>
            )}
          </div>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder={isEdit ? '••••••••••••' : 'Minimal 6 karakter'}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm transition-colors font-mono"
            required={!isEdit}
          />
        </div>

        {/* 2 Kolom: Peran (Role) & Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Penugasan Peran (Role) <span className="text-rose-400">*</span>
            </label>
            <select
              name="role_id"
              value={formData.role_id}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white focus:outline-none focus:border-emerald-500 text-sm transition-colors cursor-pointer"
              required
            >
              <option value="" disabled>
                -- Pilih Role --
              </option>
              {roles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Status Akses
            </label>
            <div className="flex items-center gap-4 mt-2">
              <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-300">
                <input
                  type="radio"
                  name="is_active_radio"
                  checked={formData.is_active}
                  onChange={() => handleActiveToggle(true)}
                  className="w-4 h-4 text-emerald-500 focus:ring-emerald-500 bg-slate-900 border-slate-700"
                />
                <span>Aktif</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-300">
                <input
                  type="radio"
                  name="is_active_radio"
                  checked={!formData.is_active}
                  onChange={() => handleActiveToggle(false)}
                  className="w-4 h-4 text-emerald-500 focus:ring-emerald-500 bg-slate-900 border-slate-700"
                />
                <span>Nonaktif</span>
              </label>
            </div>
          </div>
        </div>
      </form>

      <div className="flex items-center justify-end gap-3 w-full pt-4 border-t border-slate-800/60 mt-4">
        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors disabled:opacity-50 cursor-pointer"
        >
          Batal
        </button>
        <button
          type="submit"
          form="user-form"
          disabled={isSubmitting}
          className="px-5 py-2 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-600/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2"
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Menyimpan...</span>
            </>
          ) : (
            <span>{isEdit ? 'Simpan Pengguna' : 'Tambah Pengguna'}</span>
          )}
        </button>
      </div>
    </>
  );
};

export const UserFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  roles,
  isSubmitting = false,
}: UserFormModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Ubah Data Pengguna' : 'Tambah Pengguna Baru'}
      description={
        initialData
          ? 'Perbarui informasi profil, peran, atau status aktif pengguna.'
          : 'Daftarkan akun operator baru untuk mengakses sistem AgriTech.'
      }
      size="lg"
    >
      {isOpen && (
        <UserFormContent
          key={initialData ? initialData.id : 'create-user'}
          initialData={initialData}
          roles={roles}
          onSubmit={onSubmit}
          onClose={onClose}
          isSubmitting={isSubmitting}
        />
      )}
    </Modal>
  );
};
