'use client';

import React from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import { StatusBadge } from '@/modules/core/components/ui/StatusBadge';
import { PlantItem } from '../types';
import { formatDecimal } from '@/modules/core/utils';
import { FaSeedling, FaFlask, FaTemperatureHigh } from 'react-icons/fa';

export interface PlantDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  plant: PlantItem | null;
}

export const PlantDetailModal = ({
  isOpen,
  onClose,
  plant,
}: PlantDetailModalProps) => {
  if (!plant) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Parameter Detail: ${plant.name}`}
      description={plant.variety ? `Varietas: ${plant.variety}` : 'Parameter Biologis & Nutrisi Aeroponik'}
      size="lg"
      footer={
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
        >
          Tutup Rincian
        </button>
      }
    >
      <div className="space-y-6">
        {/* Ringkasan Header */}
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <FaSeedling className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">{plant.name}</h4>
              <p className="text-xs text-slate-400">Varietas: {plant.variety || '-'}</p>
            </div>
          </div>
          <StatusBadge
            status={plant.is_active ? 'success' : 'neutral'}
            label={plant.is_active ? 'Aktif' : 'Nonaktif'}
          />
        </div>

        {/* Metrik Siklus & Yield */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-3 rounded-xl bg-[#0F1626] border border-slate-800">
            <span className="block text-[10px] text-slate-400">Total Siklus</span>
            <span className="text-sm font-bold text-white">{plant.growth_est_days} Hari</span>
          </div>
          <div className="p-3 rounded-xl bg-[#0F1626] border border-slate-800">
            <span className="block text-[10px] text-slate-400">Fase Vegetatif</span>
            <span className="text-sm font-bold text-emerald-400">{plant.veg_phase_days} Hari</span>
          </div>
          <div className="p-3 rounded-xl bg-[#0F1626] border border-slate-800">
            <span className="block text-[10px] text-slate-400">Fase Generatif</span>
            <span className="text-sm font-bold text-amber-400">{plant.gen_phase_days} Hari</span>
          </div>
          <div className="p-3 rounded-xl bg-[#0F1626] border border-slate-800">
            <span className="block text-[10px] text-slate-400">Target Yield</span>
            <span className="text-sm font-bold text-white">{formatDecimal(plant.target_yield_per_hole)} gr</span>
          </div>
        </div>

        {/* Derajat Keasaman pH */}
        <div className="p-4 rounded-xl border border-slate-800 bg-[#0F1626] space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-400">
            <FaFlask className="w-3.5 h-3.5" />
            <span>STANDAR DERAJAT KEASAMAN (pH AIR NUTRISI)</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 block">Toleransi Min</span>
              <span className="font-semibold text-slate-300">{formatDecimal(plant.min_ph)}</span>
            </div>
            <div>
              <span className="text-[10px] text-emerald-400 block font-bold">Ideal Min</span>
              <span className="font-bold text-emerald-400">{formatDecimal(plant.ideal_min_ph)}</span>
            </div>
            <div>
              <span className="text-[10px] text-emerald-400 block font-bold">Ideal Max</span>
              <span className="font-bold text-emerald-400">{formatDecimal(plant.ideal_max_ph)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Toleransi Max</span>
              <span className="font-semibold text-slate-300">{formatDecimal(plant.max_ph)}</span>
            </div>
          </div>
        </div>

        {/* PPM Mingguan Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Vegetatif */}
          <div className="p-4 rounded-xl border border-slate-800 bg-[#0F1626] space-y-2">
            <span className="text-xs font-bold text-emerald-400 block">
              Kurva Vegetatif ({plant.ideal_ppm_veg_weeks?.length || 0} Minggu)
            </span>
            <div className="text-xs text-slate-300 space-y-1">
              {(plant.ideal_ppm_veg_weeks || []).map((w, idx) => (
                <div key={idx} className="flex justify-between py-1 border-b border-slate-800/60">
                  <span className="text-slate-400">Minggu {idx + 1}:</span>
                  <span className="font-semibold text-white">{w.min} - {w.max} PPM</span>
                </div>
              ))}
            </div>
          </div>

          {/* Generatif */}
          <div className="p-4 rounded-xl border border-slate-800 bg-[#0F1626] space-y-2">
            <span className="text-xs font-bold text-amber-400 block">
              Kurva Generatif ({plant.ideal_ppm_gen_weeks?.length || 0} Minggu)
            </span>
            <div className="text-xs text-slate-300 space-y-1">
              {(plant.ideal_ppm_gen_weeks || []).map((w, idx) => (
                <div key={idx} className="flex justify-between py-1 border-b border-slate-800/60">
                  <span className="text-slate-400">Minggu {idx + 1}:</span>
                  <span className="font-semibold text-white">{w.min} - {w.max} PPM</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mikroklimat */}
        <div className="p-4 rounded-xl border border-slate-800 bg-[#0F1626] space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
            <FaTemperatureHigh className="w-3.5 h-3.5 text-amber-400" />
            <span>PARAMETER MIKROKLIMAT & LINGKUNGAN</span>
          </div>
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 block">Suhu Lingkungan</span>
              <span className="font-semibold text-white">
                {formatDecimal(plant.ideal_min_temp_env, 1)} - {formatDecimal(plant.ideal_max_temp_env, 1)} °C
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Suhu Air Toren</span>
              <span className="font-semibold text-white">
                {formatDecimal(plant.ideal_min_temp_water, 1)} - {formatDecimal(plant.ideal_max_temp_water, 1)} °C
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Kelembapan Udara</span>
              <span className="font-semibold text-white">
                {formatDecimal(plant.ideal_min_hum, 0)} - {formatDecimal(plant.ideal_max_hum, 0)} %
              </span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
