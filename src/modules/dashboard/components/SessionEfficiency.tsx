'use client';

import React from 'react';
import Link from 'next/link';
import { LuSprout, LuArrowRight, LuCalendar } from 'react-icons/lu';
import { ActiveSessionProgress } from '../types';

interface SessionEfficiencyProps {
  sessions: ActiveSessionProgress[];
  isLoading?: boolean;
}

export const SessionEfficiency: React.FC<SessionEfficiencyProps> = ({
  sessions,
  isLoading = false,
}) => {
  if (isLoading) {
    return (
      <div className="p-6 rounded-2xl border border-slate-800/80 bg-[#141A28] animate-pulse space-y-4">
        <div className="h-6 w-48 rounded bg-slate-800" />
        <div className="space-y-3">
          <div className="h-20 rounded-xl bg-slate-800/60" />
          <div className="h-20 rounded-xl bg-slate-800/60" />
        </div>
      </div>
    );
  }

  const displaySessions = sessions.slice(0, 4);

  return (
    <div className="p-6 rounded-2xl border border-slate-800/80 bg-[#141A28] flex flex-col justify-between shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
            <LuSprout className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Efisiensi Pertumbuhan Sesi
            </h3>
            <p className="text-xs text-slate-400">
              Progres HST & estimasi hari panen
            </p>
          </div>
        </div>

        <Link
          href="/production/sessions"
          className="text-xs font-semibold text-teal-400 hover:text-teal-300 flex items-center gap-1 transition-colors"
        >
          <span>Semua Sesi</span>
          <LuArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Sessions List */}
      <div className="space-y-4 my-2 flex-grow">
        {displaySessions.length === 0 ? (
          <div className="p-6 rounded-xl bg-[#0F1626] border border-slate-800 text-center">
            <p className="text-xs text-slate-400">Tidak ada sesi tanam aktif saat ini.</p>
            <Link
              href="/production/sessions"
              className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-teal-400 hover:underline"
            >
              Mulai Sesi Baru
            </Link>
          </div>
        ) : (
          displaySessions.map((session) => (
            <div
              key={session.id}
              className="p-3.5 rounded-xl bg-[#0F1626] border border-slate-800/80 space-y-2 hover:border-slate-700 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-white notranslate truncate" translate="no">
                    {session.session_name}
                  </h4>
                  <p className="text-[11px] text-slate-400 truncate notranslate" translate="no">
                    {session.plant_name} ({session.plant_variety}) • {session.location_name}
                  </p>
                </div>

                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded-full border flex-shrink-0 notranslate ${
                    session.is_ready_harvest
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 animate-pulse'
                      : 'bg-teal-500/10 text-teal-300 border-teal-500/30'
                  }`}
                  translate="no"
                >
                  {session.phase.toUpperCase()}
                </span>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex justify-between items-center text-[11px] mb-1 font-mono">
                  <span className="text-slate-400 notranslate" translate="no">
                    HST {session.hst} / {session.target_growth_est_days} Hari
                  </span>
                  <span className="font-bold text-teal-400 notranslate" translate="no">
                    {session.progress_percent}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-500"
                    style={{ width: `${Math.min(session.progress_percent, 100)}%` }}
                  />
                </div>
              </div>

              {/* Remaining Days Footer */}
              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800/60">
                <span className="flex items-center gap-1">
                  <LuCalendar className="w-3.5 h-3.5 text-slate-500" />
                  <span className="notranslate" translate="no">
                    {session.is_ready_harvest ? (
                      <strong className="text-emerald-400 font-bold">Siap Panen Hari Ini!</strong>
                    ) : (
                      `Sisa ± ${session.remaining_days} hari panen`
                    )}
                  </span>
                </span>
                <span className="text-slate-500 font-mono notranslate" translate="no">
                  {session.total_holes} Lubang
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="pt-3 border-t border-slate-800/80 text-center">
        <p className="text-[11px] text-slate-500">
          Progres hari setelah tanam (HST) dihitung harian dari modul Sesi Produksi.
        </p>
      </div>
    </div>
  );
};
