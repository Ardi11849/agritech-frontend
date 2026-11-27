'use client';

import React from 'react';
import Link from 'next/link';
import {
  FiArrowLeft,
  FiPlus,
  FiAlertCircle,
  FiTrash2,
  FiLock,
  FiLayers,
  FiMapPin,
} from 'react-icons/fi';
import { useSessionDailyReadings } from '../hooks/useSessionDailyReadings';
import { DataTable, ColumnDef } from '@/modules/core/components/ui/DataTable';
import { HstProgressCard } from '@/modules/production/sessions/components/HstProgressCard';
import { ActiveTargetBanner } from '../components/ActiveTargetBanner';
import { MetricDiagnosticBadge, evaluateDiagnosticLevel } from '../components/MetricDiagnosticBadge';
import { DailyReadingFormModal } from '../components/DailyReadingFormModal';
import { DeleteReadingModal } from '../components/DeleteReadingModal';
import { DailyReadingItem } from '../types';

interface SessionDailyReadingsDetailViewProps {
  sessionId: string;
}

export function SessionDailyReadingsDetailView({ sessionId }: SessionDailyReadingsDetailViewProps) {
  const {
    session,
    readings,
    lastReading,
    isLoading,
    error,
    isFormModalOpen,
    isDeleteModalOpen,
    selectedReading,
    handleOpenFormModal,
    handleCloseFormModal,
    handleCreateReading,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleDeleteReading,
  } = useSessionDailyReadings(sessionId);

  const activeTargets = session?.active_targets;

  const columns: ColumnDef<DailyReadingItem>[] = [
    {
      header: 'Tanggal & Waktu',
      cell: (item: DailyReadingItem) => (
        <div className="flex flex-col text-xs">
          <span className="font-semibold text-white">
            {new Date(item.reading_date).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </span>
          <span className="text-slate-400 font-mono">
            {item.reading_time ? item.reading_time.slice(0, 5) : '-'}
          </span>
        </div>
      ),
    },
    {
      header: 'Nutrisi (PPM)',
      cell: (item: DailyReadingItem) => {
        const level = evaluateDiagnosticLevel(
          item.ppm,
          activeTargets?.ppm_ideal_min,
          activeTargets?.ppm_ideal_max,
          activeTargets?.ppm_tol_min,
          activeTargets?.ppm_tol_max
        );
        return (
          <MetricDiagnosticBadge
            level={level}
            value={item.ppm}
            unit="ppm"
            idealMin={activeTargets?.ppm_ideal_min}
            idealMax={activeTargets?.ppm_ideal_max}
          />
        );
      },
    },
    {
      header: 'pH Air',
      cell: (item: DailyReadingItem) => {
        const level = evaluateDiagnosticLevel(
          item.ph,
          activeTargets?.ph_ideal_min,
          activeTargets?.ph_ideal_max,
          activeTargets?.ph_tol_min,
          activeTargets?.ph_tol_max
        );
        return (
          <MetricDiagnosticBadge
            level={level}
            value={item.ph}
            idealMin={activeTargets?.ph_ideal_min}
            idealMax={activeTargets?.ph_ideal_max}
          />
        );
      },
    },
    {
      header: 'Suhu (°C)',
      cell: (item: DailyReadingItem) => {
        const level = evaluateDiagnosticLevel(
          item.temperature_c,
          activeTargets?.temp_env_ideal_min ?? 20,
          activeTargets?.temp_env_ideal_max ?? 30
        );
        return (
          <MetricDiagnosticBadge
            level={level}
            value={item.temperature_c}
            unit="°C"
            idealMin={activeTargets?.temp_env_ideal_min ?? 20}
            idealMax={activeTargets?.temp_env_ideal_max ?? 30}
          />
        );
      },
    },
    {
      header: 'Kelembapan (%)',
      cell: (item: DailyReadingItem) => {
        const level = evaluateDiagnosticLevel(
          item.humidity_percent,
          activeTargets?.hum_ideal_min ?? 50,
          activeTargets?.hum_ideal_max ?? 80
        );
        return (
          <MetricDiagnosticBadge
            level={level}
            value={item.humidity_percent}
            unit="%"
            idealMin={activeTargets?.hum_ideal_min ?? 50}
            idealMax={activeTargets?.hum_ideal_max ?? 80}
          />
        );
      },
    },
    {
      header: 'Pertumbuhan & Mortalitas',
      cell: (item: DailyReadingItem) => (
        <div className="flex flex-col text-xs text-slate-300 gap-0.5">
          {item.plant_height_cm ? (
            <div>Tinggi: <strong>{item.plant_height_cm} cm</strong></div>
          ) : null}
          {item.leaf_count ? (
            <div>Daun: <strong>{item.leaf_count} helai</strong></div>
          ) : null}
          {item.mortality_count > 0 ? (
            <span className="text-rose-400 font-semibold">
              Mati: +{item.mortality_count} lubang
            </span>
          ) : (
            <span className="text-slate-500 text-[11px]">Mortalitas: 0</span>
          )}
        </div>
      ),
    },
    {
      header: 'Tindakan & Catatan',
      cell: (item: DailyReadingItem) => (
        <div className="flex flex-col text-xs max-w-xs">
          {item.action_taken && (
            <span className="font-semibold text-emerald-400">
              {item.action_taken}
            </span>
          )}
          {item.notes ? (
            <span className="text-slate-400 italic">
              {item.notes}
            </span>
          ) : !item.action_taken ? (
            <span className="text-slate-500">-</span>
          ) : null}
        </div>
      ),
    },
    {
      header: 'Aksi',
      className: 'text-right',
      cell: (item: DailyReadingItem) => (
        <div className="flex items-center justify-end">
          <button
            disabled={session?.is_locked}
            onClick={() => handleOpenDeleteModal(item)}
            className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-950/30 rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            title={session?.is_locked ? 'Sesi Terkunci' : 'Hapus Catatan'}
          >
            <FiTrash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Back button & Title */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/production/daily-readings"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors font-medium"
        >
          <FiArrowLeft className="w-4 h-4" />
          Kembali ke Overview Monitoring
        </Link>

        <button
          onClick={handleOpenFormModal}
          disabled={session?.is_locked}
          className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-semibold transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {session?.is_locked ? <FiLock className="w-4 h-4" /> : <FiPlus className="w-4 h-4" />}
          <span>{session?.is_locked ? 'Sesi Terkunci' : 'Catat Data Harian'}</span>
        </button>
      </div>

      {/* Header Info */}
      {session && (
        <div className="bg-[#141A28] p-5 rounded-xl border border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl font-bold text-white">
                  {session.session_name}
                </h1>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                    session.status === 'Active'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : session.status === 'Completed'
                      ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                  }`}
                >
                  {session.status}
                </span>
                {session.is_locked && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1">
                    <FiLock className="w-3 h-3" />
                    Terkunci
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Mulai: {new Date(session.start_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <div className="flex items-center gap-1.5">
                <FiLayers className="w-4 h-4 text-emerald-400" />
                <span>
                  <strong>{session.plant_name}</strong> ({session.plant_variety})
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <FiMapPin className="w-4 h-4 text-blue-400" />
                <span>
                  {session.installation_name ? `${session.installation_name} • ` : ''}{session.location_name}
                </span>
              </div>
            </div>
          </div>

          {/* HST Progress */}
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
              is_locked: session.is_locked,
              target_yield_kg: Number(session.target_yield_kg) || 0,
              actual_yield_kg: null,
              saleable_count: null,
              mortality_count: 0,
              total_daily_mortality: 0,
              yield_achievement_percent: null,
              survival_rate_percent: 100,
              growth_info: session.growth_info,
              has_reported_today: false,
              latest_reading: null,
              notes: '',
              created_at: '',
              created_by: '',
              modify_at: '',
              modify_by: '',
            }}
          />
        </div>
      )}

      {/* Target Guide Banner */}
      <ActiveTargetBanner
        activeTargets={activeTargets}
        currentHst={session?.growth_info?.hst}
        plantName={session?.plant_name}
        isLocked={session?.is_locked || session?.status === 'Completed'}
      />

      {/* Error state */}
      {error && (
        <div className="p-4 rounded-lg bg-rose-950/30 border border-rose-800 text-rose-300 flex items-center gap-3">
          <FiAlertCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm">{error}</span>
        </div>
      )}

      {/* Readings Table */}
      <div className="bg-[#141A28] rounded-xl border border-slate-800 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h3 className="font-semibold text-white text-sm">
            Riwayat Pembacaan Sensor & Kondisi Tanaman
          </h3>
          <span className="text-xs text-slate-400">
            Total {readings.length} catatan
          </span>
        </div>

        <DataTable
          columns={columns}
          data={readings}
          isLoading={isLoading}
          searchable={false}
          emptyTitle="Belum Ada Catatan Telemetri"
          emptyDescription="Catat pembacaan sensor pertama untuk memantau tren nutrisi PPM dan pH larutan hidroponik."
        />
      </div>

      {/* Form Modal */}
      {session && (
        <DailyReadingFormModal
          isOpen={isFormModalOpen}
          sessionId={session.id}
          sessionName={session.session_name}
          isSessionLocked={session.is_locked}
          activeTargets={activeTargets}
          lastReading={lastReading}
          onClose={handleCloseFormModal}
          onSubmit={handleCreateReading}
        />
      )}

      {/* Delete Modal */}
      <DeleteReadingModal
        isOpen={isDeleteModalOpen}
        reading={selectedReading}
        isSessionLocked={session?.is_locked}
        onClose={handleCloseDeleteModal}
        onConfirm={handleDeleteReading}
      />
    </div>
  );
}
