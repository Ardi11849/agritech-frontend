import React from 'react';
import { FiTarget, FiActivity, FiDroplet, FiThermometer, FiWind } from 'react-icons/fi';
import { ActiveMetricTargets } from '@/modules/production/sessions/types';

interface ActiveTargetBannerProps {
  activeTargets?: ActiveMetricTargets;
  currentHst?: number;
  plantName?: string;
  isLocked?: boolean;
  className?: string;
}

export function ActiveTargetBanner({
  activeTargets,
  currentHst,
  plantName,
  isLocked = false,
  className = '',
}: ActiveTargetBannerProps) {
  if (!activeTargets) {
    return (
      <div className={`p-4 rounded-xl border border-slate-800 bg-[#141A28] text-slate-400 text-xs flex items-center gap-2 ${className}`}>
        <FiTarget className="w-4 h-4 text-slate-400" />
        <span>Target pertumbuhan mingguan belum dikonfigurasi untuk varietas ini.</span>
      </div>
    );
  }

  return (
    <div
      className={`p-4 rounded-xl border ${
        isLocked
          ? 'border-slate-800 bg-slate-900/60 text-slate-200'
          : 'border-emerald-500/20 bg-emerald-500/5 text-slate-100'
      } ${className}`}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div
            className={`p-1.5 rounded-lg text-white ${
              isLocked ? 'bg-slate-700' : 'bg-emerald-600'
            }`}
          >
            <FiTarget className="w-4 h-4" />
          </div>
          <div>
            <h4
              className={`text-sm font-semibold ${
                isLocked ? 'text-slate-200' : 'text-emerald-300'
              }`}
            >
              {isLocked
                ? 'Arsip Parameter Target — Sesi Selesai (Terkunci)'
                : 'Panduan Parameter Target — Sesi Aktif'}
            </h4>
            <p
              className={`text-xs ${
                isLocked ? 'text-slate-400' : 'text-emerald-400/80'
              }`}
            >
              {plantName ? `${plantName} • ` : ''}
              {isLocked
                ? 'Rentang parameter acuan target pada masa pertumbuhan aktif sesi ini.'
                : `Rentang parameter ideal untuk HST ${currentHst ?? '-'}.`}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Nutrisi PPM */}
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 shadow-sm flex flex-col">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
            <FiActivity className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-medium">Nutrisi (PPM)</span>
          </div>
          <div className="text-sm font-bold text-white">
            {activeTargets.ppm_ideal_min} – {activeTargets.ppm_ideal_max}
          </div>
          <span className="text-[10px] text-slate-500">
            Tol: {activeTargets.ppm_tol_min} – {activeTargets.ppm_tol_max}
          </span>
        </div>

        {/* pH Air */}
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 shadow-sm flex flex-col">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
            <FiDroplet className="w-3.5 h-3.5 text-blue-400" />
            <span className="font-medium">Derajat Asam (pH)</span>
          </div>
          <div className="text-sm font-bold text-white">
            {activeTargets.ph_ideal_min} – {activeTargets.ph_ideal_max}
          </div>
          <span className="text-[10px] text-slate-500">
            Tol: {activeTargets.ph_tol_min} – {activeTargets.ph_tol_max}
          </span>
        </div>

        {/* Suhu Lingkungan */}
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 shadow-sm flex flex-col">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
            <FiThermometer className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-medium">Suhu Udara (°C)</span>
          </div>
          <div className="text-sm font-bold text-white">
            {activeTargets.temp_env_ideal_min} – {activeTargets.temp_env_ideal_max} °C
          </div>
          <span className="text-[10px] text-slate-500">Ideal lingkungan</span>
        </div>

        {/* Kelembapan */}
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 shadow-sm flex flex-col">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
            <FiWind className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-medium">Kelembapan (%)</span>
          </div>
          <div className="text-sm font-bold text-white">
            {activeTargets.hum_ideal_min} – {activeTargets.hum_ideal_max} %
          </div>
          <span className="text-[10px] text-slate-500">Ideal kelembapan</span>
        </div>
      </div>
    </div>
  );
}
