'use client';

import React from 'react';
import { SessionItem, SessionDetail } from '../types';
import { StatusBadge } from '@/modules/core/components/ui/StatusBadge';
import { formatDecimal } from '@/modules/core/utils';
import { FaSeedling, FaCalendarAlt, FaWeightHanging } from 'react-icons/fa';

export interface HstProgressCardProps {
  session: SessionItem | SessionDetail;
  compact?: boolean;
}

export const HstProgressCard = ({ session, compact = false }: HstProgressCardProps) => {
  const { growth_info } = session;

  const getPhaseBadge = () => {
    switch (growth_info.phase) {
      case 'SEMAI':
        return <StatusBadge status="info" label="Fase Semai" dot size="sm" />;
      case 'VEGETATIF':
        return <StatusBadge status="success" label="Fase Vegetatif" dot size="sm" />;
      case 'GENERATIF':
        return <StatusBadge status="warning" label="Fase Generatif" dot size="sm" />;
      default:
        return <StatusBadge status="neutral" label="Selesai" size="sm" />;
    }
  };

  const progressPercent = Math.min(100, Math.max(0, growth_info.progress_percent));

  // Tampilan ringkas untuk tabel baris
  if (compact) {
    return (
      <div className="space-y-1.5 min-w-[140px]">
        <div className="flex items-center justify-between text-xs">
          {getPhaseBadge()}
          <span className="font-mono font-bold text-white text-[11px]">
            HST {growth_info.hst}
          </span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              growth_info.phase === 'VEGETATIF'
                ? 'bg-emerald-400'
                : growth_info.phase === 'GENERATIF'
                ? 'bg-amber-400'
                : 'bg-cyan-400'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[10px] text-slate-400">
          <span>M-{growth_info.active_week}</span>
          <span>{progressPercent.toFixed(1)}%</span>
        </div>
      </div>
    );
  }

  // Tampilan kartu penuh detail
  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#141A28] border border-slate-800/80 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
            <FaSeedling className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-sm sm:text-base text-white tracking-wide">
                {session.session_name}
              </h4>
              {getPhaseBadge()}
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {session.plant_name} ({session.plant_variety}) • 📍 {session.location_name}{' '}
              {session.installation_name ? `• ${session.installation_name}` : ''} •{' '}
              <span className="font-semibold text-slate-300">{session.total_holes} Lubang</span>
            </p>
          </div>
        </div>

        <div className="text-right self-start sm:self-auto">
          <span className="text-[11px] text-slate-400">Status Siklus:</span>
          <div className="text-xs font-semibold text-white">
            {session.is_locked ? 'Sesi Terkunci (Selesai)' : 'Berjalan Aktif'}
          </div>
        </div>
      </div>

      {/* Progress Bar & Timeline */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-300 font-medium">
            Progres Siklus Tanam:{' '}
            <span className="text-emerald-400 font-bold font-mono">
              HST {growth_info.hst}
            </span>{' '}
            ({progressPercent.toFixed(1)}%)
          </span>
          <span className="text-slate-400 text-[11px]">
            {growth_info.is_overdue ? (
              <span className="text-rose-400 font-semibold">Melebihi Estimasi Panen</span>
            ) : (
              <span>
                Target Panen:{' '}
                {session.estimated_harvest_date
                  ? new Date(session.estimated_harvest_date).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })
                  : '-'}
              </span>
            )}
          </span>
        </div>

        <div className="w-full bg-slate-900 border border-slate-800 rounded-full h-2.5 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              growth_info.phase === 'VEGETATIF'
                ? 'bg-emerald-500'
                : growth_info.phase === 'GENERATIF'
                ? 'bg-amber-500'
                : 'bg-cyan-500'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* 3 Mini KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-800/80">
        <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/60 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
            <FaSeedling className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Umur Tanam</span>
            <div className="text-sm font-bold text-white font-mono">
              {growth_info.hst} Hari Setelah Tanam
            </div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/60 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
            <FaCalendarAlt className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Minggu Nutrisi</span>
            <div className="text-sm font-bold text-white">
              Minggu ke-{growth_info.active_week} ({growth_info.phase})
            </div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/60 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
            <FaWeightHanging className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Target Hasil Panen</span>
            <div className="text-sm font-bold text-emerald-400 font-mono">
              {formatDecimal(session.target_yield_kg)} Kg
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
