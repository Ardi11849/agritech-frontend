'use client';

import React, { useMemo } from 'react';
import { FaPlus, FaTrash, FaFlask } from 'react-icons/fa';
import { PpmWeekRange } from '../types';

export interface WeeklyPpmFormProps {
  growthEstDays: number;
  vegWeeks: PpmWeekRange[];
  genWeeks: PpmWeekRange[];
  onVegWeeksChange: (weeks: PpmWeekRange[]) => void;
  onGenWeeksChange: (weeks: PpmWeekRange[]) => void;
}

export const WeeklyPpmForm = ({
  growthEstDays,
  vegWeeks,
  genWeeks,
  onVegWeeksChange,
  onGenWeeksChange,
}: WeeklyPpmFormProps) => {
  // Reaktif: Durasi Fase Vegetatif & Generatif
  const vegPhaseDays = vegWeeks.length * 7;
  const genPhaseDays = Math.max(0, (growthEstDays || 0) - vegPhaseDays);

  // Reaktif: Derivasi rentang global Vegetatif
  const vegRange = useMemo(() => {
    if (vegWeeks.length === 0) return { min: 0, max: 0, tolMin: 0, tolMax: 0 };
    const mins = vegWeeks.map((w) => Number(w.min) || 0);
    const maxs = vegWeeks.map((w) => Number(w.max) || 0);
    const minVal = Math.min(...mins);
    const maxVal = Math.max(...maxs);
    return {
      min: minVal,
      max: maxVal,
      tolMin: Math.max(0, minVal - 100),
      tolMax: maxVal + 100,
    };
  }, [vegWeeks]);

  // Reaktif: Derivasi rentang global Generatif
  const genRange = useMemo(() => {
    if (genWeeks.length === 0) return { min: 0, max: 0, tolMin: 0, tolMax: 0 };
    const mins = genWeeks.map((w) => Number(w.min) || 0);
    const maxs = genWeeks.map((w) => Number(w.max) || 0);
    const minVal = Math.min(...mins);
    const maxVal = Math.max(...maxs);
    return {
      min: minVal,
      max: maxVal,
      tolMin: Math.max(0, minVal - 100),
      tolMax: maxVal + 100,
    };
  }, [genWeeks]);

  // Handler Vegetatif
  const handleAddVegWeek = () => {
    const last = vegWeeks[vegWeeks.length - 1];
    const nextMin = last ? Number(last.max) : 600;
    const nextMax = nextMin + 150;
    onVegWeeksChange([...vegWeeks, { min: nextMin, max: nextMax }]);
  };

  const handleRemoveVegWeek = (index: number) => {
    if (vegWeeks.length <= 1) return;
    onVegWeeksChange(vegWeeks.filter((_, i) => i !== index));
  };

  const handleVegChange = (index: number, field: 'min' | 'max', value: number) => {
    const updated = [...vegWeeks];
    updated[index] = { ...updated[index], [field]: value };
    onVegWeeksChange(updated);
  };

  // Handler Generatif
  const handleAddGenWeek = () => {
    const last = genWeeks[genWeeks.length - 1];
    const nextMin = last ? Number(last.max) : (vegRange.max || 900);
    const nextMax = nextMin + 150;
    onGenWeeksChange([...genWeeks, { min: nextMin, max: nextMax }]);
  };

  const handleRemoveGenWeek = (index: number) => {
    if (genWeeks.length <= 1) return;
    onGenWeeksChange(genWeeks.filter((_, i) => i !== index));
  };

  const handleGenChange = (index: number, field: 'min' | 'max', value: number) => {
    const updated = [...genWeeks];
    updated[index] = { ...updated[index], [field]: value };
    onGenWeeksChange(updated);
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="flex items-center gap-2.5 pb-2 border-b border-slate-800">
        <FaFlask className="w-4 h-4 text-emerald-400" />
        <div>
          <h4 className="text-sm font-bold text-white tracking-wide">
            Jadwal & Kurva Target Nutrisi Mingguan (PPM)
          </h4>
          <p className="text-xs text-slate-400">
            Atur batas nutrisi larutan per minggu umur tanaman. Sistem menghitung durasi dan rentang toleransi secara otomatis.
          </p>
        </div>
      </div>

      {/* 1. FASE VEGETATIF */}
      <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0F1626] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <h5 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                Fase Vegetatif (Daun & Batang)
              </h5>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Rentang Terderivasi: <span className="font-semibold text-white">{vegRange.min} - {vegRange.max} PPM</span>{' '}
              <span className="text-slate-500">(Toleransi: {vegRange.tolMin} - {vegRange.tolMax} PPM)</span>
            </p>
          </div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            {vegWeeks.length} Minggu ({vegPhaseDays} Hari)
          </span>
        </div>

        {/* Rows */}
        <div className="space-y-2">
          {vegWeeks.map((week, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800"
            >
              <div className="w-24 text-xs font-semibold text-slate-300 flex-shrink-0">
                Minggu {idx + 1}
              </div>
              <div className="flex-1 grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">Min (PPM)</label>
                  <input
                    type="number"
                    min="0"
                    step="10"
                    value={week.min}
                    onChange={(e) => handleVegChange(idx, 'min', Number(e.target.value))}
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">Max (PPM)</label>
                  <input
                    type="number"
                    min="0"
                    step="10"
                    value={week.max}
                    onChange={(e) => handleVegChange(idx, 'max', Number(e.target.value))}
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>
              </div>
              <div className="pt-4 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => handleRemoveVegWeek(idx)}
                  disabled={vegWeeks.length <= 1}
                  title={vegWeeks.length <= 1 ? 'Minimal 1 minggu' : 'Hapus minggu ini'}
                  className="p-2 rounded-lg text-rose-400 hover:text-white hover:bg-rose-500/20 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
                >
                  <FaTrash className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={handleAddVegWeek}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-400 hover:text-white bg-emerald-500/10 hover:bg-emerald-600 border border-emerald-500/30 transition-colors cursor-pointer"
        >
          <FaPlus className="w-3 h-3" /> Tambah Minggu Vegetatif
        </button>
      </div>

      {/* 2. FASE GENERATIF */}
      <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0F1626] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <h5 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                Fase Generatif (Bunga & Buah)
              </h5>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Rentang Terderivasi: <span className="font-semibold text-white">{genRange.min} - {genRange.max} PPM</span>{' '}
              <span className="text-slate-500">(Toleransi: {genRange.tolMin} - {genRange.tolMax} PPM)</span>
            </p>
          </div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30">
            {genWeeks.length} Minggu (Est. Sisa: {genPhaseDays} Hari)
          </span>
        </div>

        {/* Rows */}
        <div className="space-y-2">
          {genWeeks.map((week, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800"
            >
              <div className="w-24 text-xs font-semibold text-slate-300 flex-shrink-0">
                Minggu {idx + 1}
              </div>
              <div className="flex-1 grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">Min (PPM)</label>
                  <input
                    type="number"
                    min="0"
                    step="10"
                    value={week.min}
                    onChange={(e) => handleGenChange(idx, 'min', Number(e.target.value))}
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">Max (PPM)</label>
                  <input
                    type="number"
                    min="0"
                    step="10"
                    value={week.max}
                    onChange={(e) => handleGenChange(idx, 'max', Number(e.target.value))}
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>
              </div>
              <div className="pt-4 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => handleRemoveGenWeek(idx)}
                  disabled={genWeeks.length <= 1}
                  title={genWeeks.length <= 1 ? 'Minimal 1 minggu' : 'Hapus minggu ini'}
                  className="p-2 rounded-lg text-rose-400 hover:text-white hover:bg-rose-500/20 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
                >
                  <FaTrash className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={handleAddGenWeek}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-amber-400 hover:text-white bg-amber-500/10 hover:bg-amber-600 border border-amber-500/30 transition-colors cursor-pointer"
        >
          <FaPlus className="w-3 h-3" /> Tambah Minggu Generatif
        </button>
      </div>
    </div>
  );
};
