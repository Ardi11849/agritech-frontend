'use client';

import React, { useState } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import { PlantItem, CreatePlantPayload, PpmWeekRange } from '../types';
import { WeeklyPpmForm } from './WeeklyPpmForm';
import { validatePlantForm } from '../validations/plant.validation';
import { extractErrorMessage } from '@/modules/core/utils';

export interface PlantFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreatePlantPayload) => Promise<void>;
  plantToEdit?: PlantItem | null;
  isLoading?: boolean;
}

interface PlantFormContentProps {
  plantToEdit?: PlantItem | null;
  onSubmit: (payload: CreatePlantPayload) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const PlantFormContent = ({
  plantToEdit,
  onSubmit,
  onClose,
  isLoading = false,
}: PlantFormContentProps) => {
  // State Seksi 1: Dasar
  const [name, setName] = useState(plantToEdit?.name || '');
  const [variety, setVariety] = useState(plantToEdit?.variety || '');
  const [growthEstDays, setGrowthEstDays] = useState<number>(plantToEdit?.growth_est_days || 35);
  const [targetYield, setTargetYield] = useState<number>(plantToEdit?.target_yield_per_hole || 250);
  const [isActive, setIsActive] = useState<boolean>(plantToEdit?.is_active ?? true);

  // State Seksi 2: pH
  const [minPh, setMinPh] = useState<number>(plantToEdit?.min_ph ?? 5.0);
  const [idealMinPh, setIdealMinPh] = useState<number>(plantToEdit?.ideal_min_ph ?? 5.5);
  const [idealMaxPh, setIdealMaxPh] = useState<number>(plantToEdit?.ideal_max_ph ?? 6.5);
  const [maxPh, setMaxPh] = useState<number>(plantToEdit?.max_ph ?? 7.0);

  // State Seksi 3: Jadwal PPM Mingguan
  const [vegWeeks, setVegWeeks] = useState<PpmWeekRange[]>(() => {
    if (plantToEdit?.ideal_ppm_veg_weeks && plantToEdit.ideal_ppm_veg_weeks.length > 0) {
      return plantToEdit.ideal_ppm_veg_weeks;
    }
    return [
      { min: 560, max: 700 },
      { min: 700, max: 840 },
      { min: 800, max: 900 },
    ];
  });

  const [genWeeks, setGenWeeks] = useState<PpmWeekRange[]>(() => {
    if (plantToEdit?.ideal_ppm_gen_weeks && plantToEdit.ideal_ppm_gen_weeks.length > 0) {
      return plantToEdit.ideal_ppm_gen_weeks;
    }
    return [
      { min: 900, max: 1050 },
      { min: 1000, max: 1150 },
    ];
  });

  // State Seksi 4: Mikroklimat
  const [minTempEnv, setMinTempEnv] = useState<number>(plantToEdit?.ideal_min_temp_env ?? 18.0);
  const [maxTempEnv, setMaxTempEnv] = useState<number>(plantToEdit?.ideal_max_temp_env ?? 26.0);
  const [minTempWater, setMinTempWater] = useState<number>(plantToEdit?.ideal_min_temp_water ?? 18.0);
  const [maxTempWater, setMaxTempWater] = useState<number>(plantToEdit?.ideal_max_temp_water ?? 24.0);
  const [minHum, setMinHum] = useState<number>(plantToEdit?.ideal_min_hum ?? 60.0);
  const [maxHum, setMaxHum] = useState<number>(plantToEdit?.ideal_max_hum ?? 80.0);

  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload: CreatePlantPayload = {
      name: name.trim(),
      variety: variety.trim(),
      growth_est_days: Number(growthEstDays),
      target_yield_per_hole: Number(targetYield),
      min_ph: Number(minPh),
      ideal_min_ph: Number(idealMinPh),
      ideal_max_ph: Number(idealMaxPh),
      max_ph: Number(maxPh),
      ideal_ppm_veg_weeks: vegWeeks,
      ideal_ppm_gen_weeks: genWeeks,
      ideal_min_temp_env: Number(minTempEnv),
      ideal_max_temp_env: Number(maxTempEnv),
      ideal_min_temp_water: Number(minTempWater),
      ideal_max_temp_water: Number(maxTempWater),
      ideal_min_hum: Number(minHum),
      ideal_max_hum: Number(maxHum),
      is_active: isActive,
    };

    const err = validatePlantForm(payload);
    if (err) {
      setValidationError(err);
      return;
    }

    setValidationError(null);
    try {
      await onSubmit(payload);
    } catch (submitErr) {
      setValidationError(extractErrorMessage(submitErr, 'Gagal menyimpan profil tanaman.'));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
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

      {/* SEKSI 1: IDENTITAS & SIKLUS TANAM */}
      <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 space-y-4">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          Seksi 1: Informasi Dasar & Siklus Tanam
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Nama Tanaman <span className="text-emerald-400">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Selada Romaine"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Varietas Tanaman
            </label>
            <input
              type="text"
              value={variety}
              onChange={(e) => setVariety(e.target.value)}
              placeholder="Contoh: Green Towers"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Estimasi Panen (Hari) <span className="text-emerald-400">*</span>
            </label>
            <input
              type="number"
              min="1"
              value={growthEstDays}
              onChange={(e) => setGrowthEstDays(Number(e.target.value))}
              placeholder="35"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Target Yield per Lubang (Gram) <span className="text-emerald-400">*</span>
            </label>
            <input
              type="number"
              min="0.1"
              step="0.01"
              value={targetYield}
              onChange={(e) => setTargetYield(Number(e.target.value))}
              placeholder="250.00"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-500"
              required
            />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <input
            type="checkbox"
            id="plantIsActive"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-emerald-500 focus:ring-0 cursor-pointer"
          />
          <label htmlFor="plantIsActive" className="text-xs text-slate-300 cursor-pointer">
            Profil tanaman aktif dan tersedia dalam pemilihan Sesi Tanam
          </label>
        </div>
      </div>

      {/* SEKSI 2: DERAJAT KEASAMAN AIR (pH) */}
      <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            Seksi 2: Derajat Keasaman Air Nutrisi (pH)
          </h4>
          <span className="text-[11px] text-slate-400">Skala 0.00 - 14.00</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-[10px] text-slate-400 mb-1">Toleransi Min (pH)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="14"
              value={minPh}
              onChange={(e) => setMinPh(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-500"
              required
            />
          </div>

          <div>
            <label className="block text-[10px] text-emerald-400 font-semibold mb-1">Ideal Min (pH)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="14"
              value={idealMinPh}
              onChange={(e) => setIdealMinPh(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-emerald-500/50 text-white text-xs focus:outline-none focus:border-emerald-500"
              required
            />
          </div>

          <div>
            <label className="block text-[10px] text-emerald-400 font-semibold mb-1">Ideal Max (pH)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="14"
              value={idealMaxPh}
              onChange={(e) => setIdealMaxPh(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-emerald-500/50 text-white text-xs focus:outline-none focus:border-emerald-500"
              required
            />
          </div>

          <div>
            <label className="block text-[10px] text-slate-400 mb-1">Toleransi Max (pH)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="14"
              value={maxPh}
              onChange={(e) => setMaxPh(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-500"
              required
            />
          </div>
        </div>
      </div>

      {/* SEKSI 3: KURVA TARGET NUTRISI MINGGUAN */}
      <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/40">
        <WeeklyPpmForm
          growthEstDays={growthEstDays}
          vegWeeks={vegWeeks}
          genWeeks={genWeeks}
          onVegWeeksChange={setVegWeeks}
          onGenWeeksChange={setGenWeeks}
        />
      </div>

      {/* SEKSI 4: MIKROKLIMAT & LINGKUNGAN */}
      <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 space-y-4">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          Seksi 4: Parameter Mikroklimat & Suhu
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Suhu Lingkungan */}
          <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="text-[11px] font-semibold text-slate-300">Suhu Udara (°C)</span>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[9px] text-slate-500 mb-0.5">Min (°C)</label>
                <input
                  type="number"
                  step="0.1"
                  value={minTempEnv}
                  onChange={(e) => setMinTempEnv(Number(e.target.value))}
                  className="w-full px-2 py-1.5 rounded bg-slate-800 border border-slate-700 text-white text-xs"
                  required
                />
              </div>
              <div>
                <label className="block text-[9px] text-slate-500 mb-0.5">Max (°C)</label>
                <input
                  type="number"
                  step="0.1"
                  value={maxTempEnv}
                  onChange={(e) => setMaxTempEnv(Number(e.target.value))}
                  className="w-full px-2 py-1.5 rounded bg-slate-800 border border-slate-700 text-white text-xs"
                  required
                />
              </div>
            </div>
          </div>

          {/* Suhu Air Nutrisi */}
          <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="text-[11px] font-semibold text-slate-300">Suhu Air Toren (°C)</span>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[9px] text-slate-500 mb-0.5">Min (°C)</label>
                <input
                  type="number"
                  step="0.1"
                  value={minTempWater}
                  onChange={(e) => setMinTempWater(Number(e.target.value))}
                  className="w-full px-2 py-1.5 rounded bg-slate-800 border border-slate-700 text-white text-xs"
                  required
                />
              </div>
              <div>
                <label className="block text-[9px] text-slate-500 mb-0.5">Max (°C)</label>
                <input
                  type="number"
                  step="0.1"
                  value={maxTempWater}
                  onChange={(e) => setMaxTempWater(Number(e.target.value))}
                  className="w-full px-2 py-1.5 rounded bg-slate-800 border border-slate-700 text-white text-xs"
                  required
                />
              </div>
            </div>
          </div>

          {/* Kelembapan Udara */}
          <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="text-[11px] font-semibold text-slate-300">Kelembapan Udara (%)</span>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[9px] text-slate-500 mb-0.5">Min (% RH)</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  value={minHum}
                  onChange={(e) => setMinHum(Number(e.target.value))}
                  className="w-full px-2 py-1.5 rounded bg-slate-800 border border-slate-700 text-white text-xs"
                  required
                />
              </div>
              <div>
                <label className="block text-[9px] text-slate-500 mb-0.5">Max (% RH)</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  value={maxHum}
                  onChange={(e) => setMaxHum(Number(e.target.value))}
                  className="w-full px-2 py-1.5 rounded bg-slate-800 border border-slate-700 text-white text-xs"
                  required
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER ACTIONS */}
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
          {isLoading ? 'Menyimpan data...' : plantToEdit ? 'Simpan Perubahan' : 'Tambahkan Tanaman'}
        </button>
      </div>
    </form>
  );
};

export const PlantFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  plantToEdit,
  isLoading = false,
}: PlantFormModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={plantToEdit ? 'Edit Varietas Tanaman' : 'Tambah Varietas Tanaman'}
      description="Konfigurasi parameter biologi, derajat pH, kurva nutrisi PPM, dan mikroklimat."
      size="xl"
    >
      <PlantFormContent
        key={plantToEdit?.id || 'create-plant'}
        plantToEdit={plantToEdit}
        onSubmit={onSubmit}
        onClose={onClose}
        isLoading={isLoading}
      />
    </Modal>
  );
};
