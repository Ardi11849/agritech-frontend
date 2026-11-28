'use client';

import React from 'react';
import Link from 'next/link';
import {
  LuShieldCheck,
  LuShieldAlert,
  LuArrowRight,
  LuActivity,
  LuDroplets,
  LuGauge,
} from 'react-icons/lu';
import { FarmHealthStats } from '../types';

interface FarmHealthMeterProps {
  stats: FarmHealthStats;
  isLoading?: boolean;
}

export const FarmHealthMeter: React.FC<FarmHealthMeterProps> = ({
  stats,
  isLoading = false,
}) => {
  if (isLoading) {
    return (
      <div className="p-6 rounded-2xl border border-slate-800/80 bg-[#141A28] animate-pulse space-y-4">
        <div className="h-6 w-48 rounded bg-slate-800" />
        <div className="h-28 rounded-xl bg-slate-800/60" />
        <div className="h-20 rounded-xl bg-slate-800/40" />
      </div>
    );
  }

  const isHealthy = stats.ai_health_score >= 80;
  const isModerate = stats.ai_health_score >= 60 && stats.ai_health_score < 80;

  return (
    <div className="p-6 rounded-2xl border border-slate-800/80 bg-[#141A28] flex flex-col justify-between shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              isHealthy
                ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                : 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
            }`}
          >
            {isHealthy ? (
              <LuShieldCheck className="w-4 h-4" />
            ) : (
              <LuShieldAlert className="w-4 h-4" />
            )}
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Kesehatan Kebun & AI Audit
            </h3>
            <p className="text-xs text-slate-400">
              Integritas data, telemetri, & kepatuhan SOP
            </p>
          </div>
        </div>

        <Link
          href="/reports/ai-audit"
          className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors"
        >
          <span>Pindai AI</span>
          <LuArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Main Score Card */}
      <div className="my-2 space-y-3 flex-grow">
        <div className="p-4 rounded-xl bg-[#0F1626] border border-slate-800/80 flex items-center justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
              Skor Kesehatan Aplikasi
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-extrabold text-white notranslate" translate="no">
                {stats.ai_health_score}%
              </span>
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded-full notranslate ${
                  isHealthy
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : isModerate
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                }`}
                translate="no"
              >
                {isHealthy ? 'SANGAT SEHAT' : isModerate ? 'CUKUP SEHAT' : 'BUTUH EVALUASI'}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {stats.critical_anomalies} Temuan Kritis • {stats.warning_anomalies} Peringatan
            </p>
          </div>

          <div className="w-14 h-14 rounded-full border-4 border-emerald-500/30 flex items-center justify-center bg-emerald-500/10">
            <LuActivity className="w-6 h-6 text-emerald-400" />
          </div>
        </div>

        {/* Telemetry Target Ranges */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-3 rounded-xl bg-[#0F1626] border border-slate-800/80">
            <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-semibold mb-1">
              <LuDroplets className="w-3.5 h-3.5" />
              <span>Target Rerata pH</span>
            </div>
            <p className="text-sm font-bold text-white font-mono notranslate" translate="no">
              {stats.avg_target_min_ph !== undefined
                ? stats.avg_target_min_ph.toFixed(2).replace(/\.00$/, '.0')
                : '5.8'}{' '}
              -{' '}
              {stats.avg_target_max_ph !== undefined
                ? stats.avg_target_max_ph.toFixed(2).replace(/\.00$/, '.0')
                : '6.5'}
            </p>
            <p className="text-[10px] text-slate-500 mt-0.5 truncate">
              {stats.single_active_plant_name
                ? `Rentang ideal ${stats.single_active_plant_name} (HST ${stats.single_active_plant_hst ?? 0})`
                : 'Rentang ideal sesi aktif'}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#0F1626] border border-slate-800/80">
            <div className="flex items-center gap-1.5 text-indigo-400 text-xs font-semibold mb-1">
              <LuGauge className="w-3.5 h-3.5" />
              <span>Target PPM Nutrisi</span>
            </div>
            <p className="text-sm font-bold text-white font-mono notranslate" translate="no">
              {stats.avg_target_min_ppm ?? '800'} - {stats.avg_target_max_ppm ?? '1200'} PPM
            </p>
            <p className="text-[10px] text-slate-500 mt-0.5">Kepekatan larutan tandon</p>
          </div>
        </div>

        {/* Daily Reading Progress */}
        <div className="p-3 rounded-xl bg-[#0F1626] border border-slate-800/80 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block">Kepatuhan Sensor Harian</span>
            <span className="text-xs font-semibold text-slate-200">
              {stats.reported_today_count} dari {stats.active_sessions_count} Sesi Terlapor
            </span>
          </div>
          <span
            className={`text-xs font-bold px-2 py-0.5 rounded-md notranslate ${
              stats.unreported_today_count === 0
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
            }`}
            translate="no"
          >
            {stats.unreported_today_count === 0 ? '100% LENGKAP' : `${stats.unreported_today_count} PENDING`}
          </span>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-800/80 text-center">
        <p className="text-[11px] text-slate-500">
          Analisis otomatis dari mesin AI Audit terintegrasi 5 pilar sistem.
        </p>
      </div>
    </div>
  );
};
