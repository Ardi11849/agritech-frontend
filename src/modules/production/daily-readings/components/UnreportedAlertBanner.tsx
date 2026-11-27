import React from 'react';
import Link from 'next/link';
import { FiClock, FiArrowRight } from 'react-icons/fi';
import { UnreportedSessionItem } from '../types';

interface UnreportedAlertBannerProps {
  unreportedSessions: UnreportedSessionItem[];
  className?: string;
}

export function UnreportedAlertBanner({
  unreportedSessions,
  className = '',
}: UnreportedAlertBannerProps) {
  if (!unreportedSessions || unreportedSessions.length === 0) {
    return null;
  }

  return (
    <div
      className={`p-4 rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-200 ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="p-2 bg-amber-500 text-white rounded-lg flex-shrink-0 mt-0.5">
          <FiClock className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-bold text-amber-100">
              Perhatian: {unreportedSessions.length} Sesi Aktif Belum Diinput Hari Ini
            </h4>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/20 text-amber-300">
              Pending
            </span>
          </div>
          <p className="text-xs text-amber-200/90 mt-1">
            Data telemetri harian penting untuk mencegah gagal panen akibat lonjakan pH/PPM. Segera catat parameter untuk sesi berikut:
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {unreportedSessions.map((session) => (
              <Link
                key={session.session_id}
                href={`/production/daily-readings/${session.session_id}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-900 border border-amber-500/30 text-amber-200 hover:bg-slate-800 transition-colors shadow-2xs"
              >
                <span>{session.session_name}</span>
                <span className="text-[10px] text-amber-400 font-mono">
                  (HST {session.current_hst})
                </span>
                <FiArrowRight className="w-3 h-3 text-amber-400" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
