'use client';

import React, { useState } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import {
  InstallationItem,
  CreateInstallationPayload,
  InstallationStatus,
} from '../types';
import { LocationItem } from '@/modules/masters/locations/types';
import { validateInstallationForm } from '../validations/installation.validation';
import { extractErrorMessage } from '@/modules/core/utils';

export interface InstallationFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateInstallationPayload) => Promise<void>;
  installationToEdit?: InstallationItem | null;
  locations: LocationItem[];
  defaultLocationId?: string;
  isLoading?: boolean;
}

interface InstallationFormContentProps {
  installationToEdit?: InstallationItem | null;
  locations: LocationItem[];
  defaultLocationId?: string;
  onSubmit: (payload: CreateInstallationPayload) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const InstallationFormContent = ({
  installationToEdit,
  locations,
  defaultLocationId,
  onSubmit,
  onClose,
  isLoading = false,
}: InstallationFormContentProps) => {
  const [locationId, setLocationId] = useState(
    installationToEdit?.location_id || defaultLocationId || (locations[0]?.id || '')
  );
  const [name, setName] = useState(installationToEdit?.name || '');
  const [capacityHoles, setCapacityHoles] = useState<number>(
    installationToEdit?.capacity_holes || 600
  );
  const [status, setStatus] = useState<InstallationStatus>(
    installationToEdit?.status || 'Active'
  );
  const [notes, setNotes] = useState(installationToEdit?.notes || '');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload: CreateInstallationPayload = {
      location_id: locationId,
      name: name.trim(),
      capacity_holes: Number(capacityHoles),
      status,
      notes: notes.trim(),
    };

    const err = validateInstallationForm(payload);
    if (err) {
      setValidationError(err);
      return;
    }

    setValidationError(null);
    try {
      await onSubmit(payload);
    } catch (submitErr) {
      setValidationError(extractErrorMessage(submitErr, 'Gagal menyimpan data unit instalasi.'));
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

      {/* Pilih Lokasi Kebun */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1.5">
          Lokasi Kebun / Greenhouse <span className="text-emerald-400">*</span>
        </label>
        <select
          value={locationId}
          onChange={(e) => setLocationId(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-500 cursor-pointer"
          required
        >
          {locations.length === 0 ? (
            <option value="" disabled>
              Tidak ada lokasi aktif (tambahkan lokasi terlebih dahulu)
            </option>
          ) : (
            locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name} {loc.manager_name ? `(PJ: ${loc.manager_name})` : ''}
              </option>
            ))
          )}
        </select>
      </div>

      {/* Nama Unit Instalasi */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1.5">
          Nama Unit Instalasi <span className="text-emerald-400">*</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Contoh: Modul Aeroponik A1"
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-500"
          required
        />
      </div>

      {/* Kapasitas Lubang & Status */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">
            Kapasitas Lubang Tanam <span className="text-emerald-400">*</span>
          </label>
          <input
            type="number"
            min="1"
            value={capacityHoles}
            onChange={(e) => setCapacityHoles(Number(e.target.value))}
            placeholder="600"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-500"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">
            Status Operasional <span className="text-emerald-400">*</span>
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as InstallationStatus)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-500 cursor-pointer"
          >
            <option value="Active">Active (Siap Tanam)</option>
            <option value="Maintenance">Maintenance (Pemeliharaan)</option>
            <option value="Inactive">Inactive (Tidak Aktif)</option>
          </select>
        </div>
      </div>

      {/* Catatan */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1.5">
          Catatan / Konfigurasi Meja
        </label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Contoh: Modul piramida 3 tingkat dengan 12 nozzle bertekanan tinggi."
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-500 resize-none"
        />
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
          disabled={isLoading || locations.length === 0}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-600/20 transition-all cursor-pointer disabled:opacity-50"
        >
          {isLoading ? 'Menyimpan...' : installationToEdit ? 'Simpan Perubahan' : 'Tambahkan Instalasi'}
        </button>
      </div>
    </form>
  );
};

export const InstallationFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  installationToEdit,
  locations,
  defaultLocationId,
  isLoading = false,
}: InstallationFormModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={installationToEdit ? 'Edit Unit Instalasi' : 'Tambah Unit Instalasi'}
      description="Konfigurasi unit meja tanam hidroponik / aeroponik dan kapasitas lubang aktif."
      size="md"
    >
      <InstallationFormContent
        key={installationToEdit?.id || 'create-installation'}
        installationToEdit={installationToEdit}
        locations={locations}
        defaultLocationId={defaultLocationId}
        onSubmit={onSubmit}
        onClose={onClose}
        isLoading={isLoading}
      />
    </Modal>
  );
};
