'use client';

import React, { useState } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import { LocationItem, CreateLocationPayload } from '../types';
import { validateLocationForm } from '../validations/location.validation';
import { extractErrorMessage } from '@/modules/core/utils';

export interface LocationFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateLocationPayload) => Promise<void>;
  locationToEdit?: LocationItem | null;
  isLoading?: boolean;
}

interface LocationFormContentProps {
  locationToEdit?: LocationItem | null;
  onSubmit: (payload: CreateLocationPayload) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const LocationFormContent = ({
  locationToEdit,
  onSubmit,
  onClose,
  isLoading = false,
}: LocationFormContentProps) => {
  const [name, setName] = useState(locationToEdit?.name || '');
  const [managerName, setManagerName] = useState(locationToEdit?.manager_name || '');
  const [address, setAddress] = useState(locationToEdit?.address || '');
  const [isActive, setIsActive] = useState<boolean>(locationToEdit?.is_active ?? true);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload: CreateLocationPayload = {
      name: name.trim(),
      manager_name: managerName.trim(),
      address: address.trim(),
      is_active: isActive,
    };

    const err = validateLocationForm(payload);
    if (err) {
      setValidationError(err);
      return;
    }

    setValidationError(null);
    try {
      await onSubmit(payload);
    } catch (submitErr) {
      setValidationError(extractErrorMessage(submitErr, 'Gagal menyimpan data lokasi kebun.'));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {validationError && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center justify-between animate-in fade-in">
          <span>{validationError}</span>
          <button
            type="button"
            onClick={() => setValidationError(null)}
            className="text-rose-400 hover:text-white text-xs underline cursor-pointer"
          >
            Tutup
          </button>
        </div>
      )}

      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1.5">
          Nama Lokasi Kebun / Greenhouse <span className="text-emerald-400">*</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Contoh: Greenhouse Lembang 1"
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-500"
          required
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1.5">
          Penanggung Jawab / Manajer Kebun
        </label>
        <input
          type="text"
          value={managerName}
          onChange={(e) => setManagerName(e.target.value)}
          placeholder="Contoh: Budi Santoso"
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-500"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1.5">
          Alamat Lengkap Operasional
        </label>
        <textarea
          rows={3}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Contoh: Jl. Maribaya No. 12, Lembang, Kab. Bandung Barat"
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-500 resize-none"
        />
      </div>

      <div className="flex items-center gap-3 pt-2">
        <input
          type="checkbox"
          id="locationIsActive"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
          className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-emerald-500 focus:ring-0 cursor-pointer"
        />
        <label htmlFor="locationIsActive" className="text-xs text-slate-300 cursor-pointer">
          Lokasi kebun aktif dan siap menerima unit instalasi tanam
        </label>
      </div>

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
        <button
          type="button"
          onClick={onClose}
          disabled={isLoading}
          className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-50"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-600/20 transition-all cursor-pointer disabled:opacity-50"
        >
          {isLoading ? 'Menyimpan...' : locationToEdit ? 'Simpan Perubahan' : 'Tambahkan Lokasi'}
        </button>
      </div>
    </form>
  );
};

export const LocationFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  locationToEdit,
  isLoading = false,
}: LocationFormModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={locationToEdit ? 'Edit Lokasi Kebun' : 'Tambah Lokasi Kebun'}
      description="Konfigurasi cabang kebun, greenhouse, dan penanggung jawab operasional."
      size="md"
    >
      <LocationFormContent
        key={locationToEdit?.id || 'create-location'}
        locationToEdit={locationToEdit}
        onSubmit={onSubmit}
        onClose={onClose}
        isLoading={isLoading}
      />
    </Modal>
  );
};
