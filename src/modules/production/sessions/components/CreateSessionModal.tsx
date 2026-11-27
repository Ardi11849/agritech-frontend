'use client';

import React, { useState, useMemo } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import { CreateSessionPayload, SessionItem } from '../types';
import { validateCreateSession, SessionFormErrors } from '../validations/session.validation';
import { extractErrorMessage } from '@/modules/core/utils';
import { FaSeedling } from 'react-icons/fa';

export interface CreateSessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateSessionPayload) => Promise<void>;
  plants: Array<{ id: string; name: string; variety?: string; growth_est_days: number }>;
  locations: Array<{ id: string; name: string }>;
  installations: Array<{ id: string; name: string; location_id: string; capacity_holes?: number; status: string }>;
  sessionToEdit?: SessionItem | null;
  isLoading?: boolean;
}

interface CreateSessionContentProps {
  plants: Array<{ id: string; name: string; variety?: string; growth_est_days: number }>;
  locations: Array<{ id: string; name: string }>;
  installations: Array<{ id: string; name: string; location_id: string; capacity_holes?: number; status: string }>;
  sessionToEdit?: SessionItem | null;
  onSubmit: (payload: CreateSessionPayload) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const CreateSessionContent = ({
  plants,
  locations,
  installations,
  sessionToEdit,
  onSubmit,
  onClose,
  isLoading = false,
}: CreateSessionContentProps) => {
  const todayStr = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const [sessionName, setSessionName] = useState(sessionToEdit?.session_name || '');
  const [plantTypeId, setPlantTypeId] = useState(
    sessionToEdit?.plant_type_id || (plants.length > 0 ? plants[0].id : '')
  );
  const [locationId, setLocationId] = useState(
    sessionToEdit?.location_id || (locations.length > 0 ? locations[0].id : '')
  );
  const [installationId, setInstallationId] = useState<string>(
    sessionToEdit?.installation_id || ''
  );
  const [seedingDate, setSeedingDate] = useState<string>(sessionToEdit?.seeding_date || '');
  const [startDate, setStartDate] = useState<string>(sessionToEdit?.start_date || todayStr);
  const [totalHoles, setTotalHoles] = useState<string>(
    sessionToEdit ? String(sessionToEdit.total_holes) : '400'
  );
  const [notes, setNotes] = useState(sessionToEdit?.notes || '');

  const [errors, setErrors] = useState<SessionFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Tanaman terpilih untuk estimasi panen
  const selectedPlant = useMemo(() => {
    return plants.find((p) => p.id === plantTypeId) || null;
  }, [plants, plantTypeId]);

  // Instalasi yang cocok dengan lokasi terpilih dan berstatus Active
  const availableInstallations = useMemo(() => {
    return installations.filter(
      (ins) => ins.location_id === locationId && ins.status === 'Active'
    );
  }, [installations, locationId]);

  // Instalasi terpilih untuk kapasitas lubang
  const selectedInstallation = useMemo(() => {
    return installations.find((ins) => ins.id === installationId) || null;
  }, [installations, installationId]);

  // Otomatis hitung estimasi panen
  const estimatedHarvestDate = useMemo(() => {
    if (!startDate || !selectedPlant) return '';
    try {
      const d = new Date(startDate);
      d.setDate(d.getDate() + (selectedPlant.growth_est_days || 35));
      return d.toISOString().slice(0, 10);
    } catch {
      return '';
    }
  }, [startDate, selectedPlant]);

  const handleLocationChange = (newLocId: string) => {
    setLocationId(newLocId);
    setInstallationId('');
  };

  const handleInstallationChange = (newInstId: string) => {
    setInstallationId(newInstId);
    const found = installations.find((i) => i.id === newInstId);
    if (found && found.capacity_holes) {
      setTotalHoles(String(found.capacity_holes));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const payload: CreateSessionPayload = {
      session_name: sessionName.trim(),
      plant_type_id: plantTypeId,
      location_id: locationId,
      installation_id: installationId || null,
      seeding_date: seedingDate || null,
      start_date: startDate,
      estimated_harvest_date: estimatedHarvestDate || null,
      total_holes: Number(totalHoles),
      notes: notes.trim(),
    };

    const validationErrors = validateCreateSession(
      payload,
      selectedInstallation?.capacity_holes
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await onSubmit(payload);
      onClose();
    } catch (err: unknown) {
      setSubmitError(extractErrorMessage(err));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {submitError && (
        <div className="p-3 text-xs rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300">
          {submitError}
        </div>
      )}

      {/* Nama Sesi Tanam */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Nama Sesi Tanam <span className="text-rose-400">*</span>
        </label>
        <input
          type="text"
          value={sessionName}
          onChange={(e) => {
            setSessionName(e.target.value);
            if (errors.session_name) setErrors((prev) => ({ ...prev, session_name: undefined }));
          }}
          placeholder="Contoh: Batch #12 - Selada Romaine A1"
          className={`w-full px-3 py-2 text-xs bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
            errors.session_name
              ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
              : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
          }`}
          disabled={isLoading}
        />
        {errors.session_name && <p className="text-[11px] text-rose-400 mt-1">{errors.session_name}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Varietas Tanaman */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Varietas Tanaman <span className="text-rose-400">*</span>
          </label>
          <select
            value={plantTypeId}
            onChange={(e) => {
              setPlantTypeId(e.target.value);
              if (errors.plant_type_id) setErrors((prev) => ({ ...prev, plant_type_id: undefined }));
            }}
            className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
            disabled={isLoading || !!sessionToEdit}
          >
            {plants.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} {p.variety ? `(Var. ${p.variety})` : ''} • {p.growth_est_days} Hari
              </option>
            ))}
          </select>
          {sessionToEdit && (
            <p className="text-[10px] text-slate-500 mt-1">
              Varietas tanaman terkunci pada sesi aktif demi menjaga integritas snapshot parameter.
            </p>
          )}
        </div>

        {/* Lokasi Greenhouse */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Lokasi Kebun / Greenhouse <span className="text-rose-400">*</span>
          </label>
          <select
            value={locationId}
            onChange={(e) => handleLocationChange(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
            disabled={isLoading}
          >
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Unit Modul Instalasi */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Unit Modul Instalasi (Opsional)
          </label>
          <select
            value={installationId}
            onChange={(e) => handleInstallationChange(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
            disabled={isLoading}
          >
            <option value="">(Tidak Memilih Modul Tertentu)</option>
            {availableInstallations.map((ins) => (
              <option key={ins.id} value={ins.id}>
                {ins.name} ({ins.capacity_holes ?? 0} Lubang)
              </option>
            ))}
          </select>
        </div>

        {/* Jumlah Lubang Tanam */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Populasi Lubang Tanam <span className="text-rose-400">*</span>
          </label>
          <input
            type="number"
            min="1"
            value={totalHoles}
            onChange={(e) => {
              setTotalHoles(e.target.value);
              if (errors.total_holes) setErrors((prev) => ({ ...prev, total_holes: undefined }));
            }}
            placeholder="Contoh: 400"
            className={`w-full px-3 py-2 text-xs font-mono font-bold bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
              errors.total_holes
                ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
                : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
            }`}
            disabled={isLoading}
          />
          {errors.total_holes && <p className="text-[11px] text-rose-400 mt-1">{errors.total_holes}</p>}
          {selectedInstallation?.capacity_holes && (
            <p className="text-[10px] text-slate-500 mt-1">
              Kapasitas maksimum modul: {selectedInstallation.capacity_holes} lubang.
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Tanggal Semai */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Tanggal Semai (Opsional)
          </label>
          <input
            type="date"
            value={seedingDate}
            onChange={(e) => {
              setSeedingDate(e.target.value);
              if (errors.seeding_date) setErrors((prev) => ({ ...prev, seeding_date: undefined }));
            }}
            className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
            disabled={isLoading}
          />
          {errors.seeding_date && <p className="text-[11px] text-rose-400 mt-1">{errors.seeding_date}</p>}
        </div>

        {/* Tanggal Pindah Tanam */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Tanggal Mulai Tanam <span className="text-rose-400">*</span>
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => {
              setStartDate(e.target.value);
              if (errors.start_date) setErrors((prev) => ({ ...prev, start_date: undefined }));
            }}
            className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
            disabled={isLoading}
          />
          {errors.start_date && <p className="text-[11px] text-rose-400 mt-1">{errors.start_date}</p>}
        </div>

        {/* Estimasi Tanggal Panen (Auto) */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Estimasi Panen (Auto)
          </label>
          <input
            type="date"
            value={estimatedHarvestDate}
            readOnly
            className="w-full px-3 py-2 text-xs bg-slate-900/60 border border-slate-800 text-emerald-400 font-mono font-semibold rounded-lg cursor-not-allowed"
          />
          <p className="text-[10px] text-slate-500 mt-1">
            + {selectedPlant?.growth_est_days || 35} hari siklus tanaman
          </p>
        </div>
      </div>

      {/* Catatan Sesi */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Catatan Operasional Sesi Tanam
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          placeholder="Keterangan batch bibit, perlakuan khusus nursery, atau penanggung jawab..."
          className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
          disabled={isLoading}
        />
      </div>

      {/* Footer Buttons */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800/80">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-xs font-medium rounded-lg text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
          disabled={isLoading}
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-4 py-2 text-xs font-medium rounded-lg text-white bg-emerald-600 hover:bg-emerald-500 focus:ring-2 focus:ring-emerald-500/50 transition-colors disabled:opacity-50 flex items-center gap-2 cursor-pointer"
        >
          {isLoading ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Membuat Sesi...</span>
            </>
          ) : (
            <span>{sessionToEdit ? 'Simpan Perubahan' : 'Buka Sesi Tanam Baru'}</span>
          )}
        </button>
      </div>
    </form>
  );
};

export const CreateSessionModal = ({
  isOpen,
  onClose,
  onSubmit,
  plants,
  locations,
  installations,
  sessionToEdit,
  isLoading = false,
}: CreateSessionModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={sessionToEdit ? 'Edit Sesi Tanam Aktif' : 'Buka Sesi Tanam Baru'}
      size="lg"
    >
      <div className="flex items-center gap-3 p-3 mb-4 rounded-xl bg-slate-800/40 border border-slate-800 text-xs text-slate-400">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-400">
          <FaSeedling className="w-4 h-4" />
        </div>
        <div>
          <span className="font-medium text-slate-200">
            Siklus Produksi Tanam Baru
          </span>
          <p className="text-[11px] text-slate-500">
            Sistem secara otomatis membekukan (snapshot) kurva nutrisi dan standar mikroklimat tanaman ke dalam sesi.
          </p>
        </div>
      </div>

      <CreateSessionContent
        key={`${sessionToEdit?.id || 'new'}-${isOpen}`}
        plants={plants}
        locations={locations}
        installations={installations}
        sessionToEdit={sessionToEdit}
        onSubmit={onSubmit}
        onClose={onClose}
        isLoading={isLoading}
      />
    </Modal>
  );
};
