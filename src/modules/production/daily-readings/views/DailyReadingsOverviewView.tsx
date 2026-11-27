'use client';

import React from 'react';
import Link from 'next/link';
import {
  FiActivity,
  FiCheckCircle,
  FiClock,
  FiLayers,
  FiSearch,
  FiArrowRight,
  FiAlertCircle,
  FiDroplet,
  FiThermometer,
  FiWind,
} from 'react-icons/fi';
import { useDailyReadings } from '../hooks/useDailyReadings';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { UnreportedAlertBanner } from '../components/UnreportedAlertBanner';
import { HstProgressCard } from '@/modules/production/sessions/components/HstProgressCard';

export function DailyReadingsOverviewView() {
  const {
    sessions,
    unreportedSessions,
    isLoading,
    error,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    stats,
  } = useDailyReadings();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Monitoring Data Harian"
        description="Pantau kepatuhan input telemetri harian (PPM, pH, Suhu, Kelembapan) dan kesehatan seluruh sesi tanam aktif."
      />

      {/* Alert Banner for Unreported Sessions Today */}
      <UnreportedAlertBanner unreportedSessions={unreportedSessions} />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Sesi Tanam Berjalan"
          value={stats.totalActive}
          subtext="Total sesi aktif yang dimonitor"
          icon={<FiLayers className="w-5 h-5 text-blue-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Sudah Diinput Hari Ini"
          value={stats.reportedToday}
          subtext="Sesi dengan log tanggal hari ini"
          icon={<FiCheckCircle className="w-5 h-5 text-emerald-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Menunggu Input"
          value={stats.pendingToday}
          subtext="Sesi belum dicatat hari ini"
          icon={<FiClock className="w-5 h-5 text-amber-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Kepatuhan Input"
          value={stats.totalActive === 0 ? '-' : `${stats.reportingRate}%`}
          subtext={stats.totalActive === 0 ? '0 dari 0 sesi aktif' : `${stats.reportedToday} dari ${stats.totalActive} sesi aktif`}
          icon={<FiActivity className="w-5 h-5 text-purple-400" />}
          loading={isLoading}
        />
      </div>

      {/* Search and Filters */}
      <div className="bg-[#141A28] p-4 rounded-xl border border-slate-800 flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-80">
          <FiSearch className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Cari sesi, varietas, instalasi..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-700 bg-slate-900 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs text-slate-400">Status Hari Ini:</span>
          <div className="inline-flex rounded-lg border border-slate-700 p-1 bg-slate-900">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                statusFilter === 'all'
                  ? 'bg-slate-800 text-white shadow-2xs font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Semua ({sessions.length})
            </button>
            <button
              onClick={() => setStatusFilter('unreported')}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                statusFilter === 'unreported'
                  ? 'bg-amber-500 text-white shadow-2xs font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Belum ({stats.pendingToday})
            </button>
            <button
              onClick={() => setStatusFilter('reported')}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                statusFilter === 'reported'
                  ? 'bg-emerald-600 text-white shadow-2xs font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sudah ({stats.reportedToday})
            </button>
          </div>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="p-4 rounded-lg bg-rose-950/30 border border-rose-800 text-rose-300 flex items-center gap-3">
          <FiAlertCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm">{error}</span>
        </div>
      )}

      {/* Sessions Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-64 rounded-xl bg-slate-800/50 animate-pulse border border-slate-800"
            />
          ))}
        </div>
      ) : sessions.length === 0 ? (
        <div className="bg-[#141A28] rounded-xl border border-slate-800 p-12 text-center space-y-3">
          <p className="text-slate-300 text-sm font-semibold">
            {stats.totalActive === 0
              ? 'Belum ada sesi tanam berstatus Active'
              : 'Tidak ada sesi aktif yang sesuai dengan filter pencarian'}
          </p>
          <p className="text-slate-400 text-xs max-w-md mx-auto">
            {stats.totalActive === 0
              ? 'Silakan daftarkan jadwal penanaman dan varietas tanaman terlebih dahulu pada modul Sesi Tanam.'
              : 'Coba ubah kata kunci pencarian atau sesuaikan opsi filter status harian Anda.'}
          </p>
          {stats.totalActive === 0 && (
            <div className="pt-2">
              <Link
                href="/production/sessions"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs transition-colors cursor-pointer"
              >
                <span>Buka Modul Sesi Tanam</span>
                <FiArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sessions.map((session) => (
            <div
              key={session.id}
              className="bg-[#141A28] rounded-xl border border-slate-800 overflow-hidden shadow-sm hover:border-emerald-500/50 transition-all flex flex-col justify-between"
            >
              {/* Card Header */}
              <div className="p-4 border-b border-slate-800/80">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-white text-sm">
                      {session.session_name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {session.installation_name || session.location_name}
                    </p>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 ${
                      session.has_reported_today
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}
                  >
                    {session.has_reported_today ? (
                      <>
                        <FiCheckCircle className="w-3 h-3 text-emerald-400" />
                        Sudah Diukur
                      </>
                    ) : (
                      <>
                        <FiClock className="w-3 h-3 text-amber-400" />
                        Belum Diukur
                      </>
                    )}
                  </span>
                </div>

                <div className="mt-2 text-xs text-slate-300">
                  <span className="font-semibold">{session.plant_name}</span> ({session.plant_variety})
                  <span className="text-slate-400"> • {session.total_holes} lubang</span>
                </div>
              </div>

              {/* Progress & HST */}
              <div className="p-4 space-y-3 flex-1">
                <HstProgressCard
                  session={{
                    id: session.id,
                    session_name: session.session_name,
                    plant_type_id: '',
                    plant_name: session.plant_name,
                    plant_variety: session.plant_variety,
                    location_id: '',
                    location_name: session.location_name,
                    installation_id: null,
                    installation_name: session.installation_name,
                    seeding_date: null,
                    start_date: session.start_date,
                    estimated_harvest_date: session.estimated_harvest_date || '',
                    harvest_date: null,
                    total_holes: session.total_holes,
                    status: session.status,
                    is_locked: false,
                    target_yield_kg: 0,
                    actual_yield_kg: null,
                    saleable_count: null,
                    mortality_count: 0,
                    total_daily_mortality: 0,
                    yield_achievement_percent: null,
                    survival_rate_percent: 100,
                    growth_info: session.growth_info,
                    has_reported_today: session.has_reported_today,
                    latest_reading: null,
                    notes: '',
                    created_at: '',
                    created_by: '',
                    modify_at: '',
                    modify_by: '',
                  }}
                  compact={true}
                />

                {/* Last Reading Snapshot */}
                {session.latest_reading ? (
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs space-y-1.5">
                    <div className="flex items-center justify-between text-slate-400 text-[11px]">
                      <span>Data Terakhir:</span>
                      <span className="font-medium text-slate-300">
                        {new Date(session.latest_reading.reading_date).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                        })}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-slate-200">
                      <div className="flex items-center gap-1">
                        <FiActivity className="w-3.5 h-3.5 text-emerald-400" />
                        <span>PPM: <strong>{session.latest_reading.ppm}</strong></span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FiDroplet className="w-3.5 h-3.5 text-blue-400" />
                        <span>pH: <strong>{session.latest_reading.ph}</strong></span>
                      </div>
                      {session.latest_reading.temperature_c !== undefined && (
                        <div className="flex items-center gap-1">
                          <FiThermometer className="w-3.5 h-3.5 text-amber-400" />
                          <span>Suhu: <strong>{session.latest_reading.temperature_c}°C</strong></span>
                        </div>
                      )}
                      {session.latest_reading.humidity_percent !== undefined && (
                        <div className="flex items-center gap-1">
                          <FiWind className="w-3.5 h-3.5 text-cyan-400" />
                          <span>RH: <strong>{session.latest_reading.humidity_percent}%</strong></span>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="p-3 rounded-lg bg-slate-900/50 border border-dashed border-slate-800 text-center text-xs text-slate-500">
                    Belum ada riwayat pembacaan sensor
                  </div>
                )}
              </div>

              {/* Card Footer Action */}
              <div className="p-3 bg-slate-900/50 border-t border-slate-800 flex items-center justify-between">
                <Link
                  href={`/production/daily-readings/${session.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                >
                  <span>{session.has_reported_today ? 'Lihat Riwayat & Log' : 'Catat Data Harian'}</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
