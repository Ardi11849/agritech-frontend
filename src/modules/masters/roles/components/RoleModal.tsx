'use client';

import React, { useState } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import { RoleItem, CreateRolePayload, UpdateRolePayload } from '../types';
import { validateRoleForm } from '../validations/role.validation';
import { extractErrorMessage } from '@/modules/core/utils';

export interface RoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateRolePayload | UpdateRolePayload) => Promise<void>;
  roleToEdit?: RoleItem | null;
  isLoading?: boolean;
}

interface RoleFormContentProps {
  roleToEdit?: RoleItem | null;
  onSubmit: (payload: CreateRolePayload | UpdateRolePayload) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const RoleFormContent = ({
  roleToEdit,
  onSubmit,
  onClose,
  isLoading = false,
}: RoleFormContentProps) => {
  const [name, setName] = useState(roleToEdit?.name || '');
  const [isActive, setIsActive] = useState(roleToEdit?.is_active ?? true);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateRoleForm(name);
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setError('');
      await onSubmit({
        name: name.trim().toUpperCase(),
        is_active: isActive,
      });
      onClose();
    } catch (err: unknown) {
      setError(extractErrorMessage(err, 'Gagal menyimpan role. Pastikan nama role unik.'));
    }
  };

  return (
    <>
      <form id="role-form" onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Nama Peran (Role) *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: OPERATOR_KEBUN, AGRONOMIST"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm font-mono uppercase tracking-wide transition-colors"
          />
          <p className="mt-1 text-[11px] text-slate-500">
            Gunakan huruf kapital atau pemisah garis bawah untuk konsistensi.
          </p>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Status Peran
          </label>
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-300">
              <input
                type="radio"
                name="is_active"
                checked={isActive}
                onChange={() => setIsActive(true)}
                className="w-4 h-4 text-emerald-500 focus:ring-emerald-500 bg-slate-900 border-slate-700"
              />
              <span>Aktif</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-300">
              <input
                type="radio"
                name="is_active"
                checked={!isActive}
                onChange={() => setIsActive(false)}
                className="w-4 h-4 text-emerald-500 focus:ring-emerald-500 bg-slate-900 border-slate-700"
              />
              <span>Nonaktif</span>
            </label>
          </div>
        </div>
      </form>

      <div className="flex items-center justify-end gap-3 w-full pt-4 border-t border-slate-800/60 mt-4">
        <button
          type="button"
          onClick={onClose}
          disabled={isLoading}
          className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors disabled:opacity-50 cursor-pointer"
        >
          Batal
        </button>
        <button
          type="submit"
          form="role-form"
          disabled={isLoading}
          className="px-5 py-2 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-600/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Menyimpan...</span>
            </>
          ) : (
            <span>{roleToEdit ? 'Simpan Perubahan' : 'Tambah Role'}</span>
          )}
        </button>
      </div>
    </>
  );
};

export const RoleModal = ({
  isOpen,
  onClose,
  onSubmit,
  roleToEdit,
  isLoading = false,
}: RoleModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={roleToEdit ? 'Ubah Peran / Role' : 'Tambah Peran / Role Baru'}
      description="Konfigurasi nama peran yang digunakan untuk matriks hak akses pengguna."
      size="md"
    >
      {isOpen && (
        <RoleFormContent
          key={roleToEdit ? roleToEdit.id : 'create-role'}
          roleToEdit={roleToEdit}
          onSubmit={onSubmit}
          onClose={onClose}
          isLoading={isLoading}
        />
      )}
    </Modal>
  );
};
