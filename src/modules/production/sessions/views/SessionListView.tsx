'use client';

import React from 'react';
import Link from 'next/link';
import {
  FiActivity,
  FiLayers,
  FiCheckCircle,
  FiPackage,
  FiPlus,
  FiSearch,
  FiEye,
  FiTrash2,
  FiAlertCircle,
} from 'react-icons/fi';
import { FaWheatAwn } from 'react-icons/fa6';
import { useSessions } from '../hooks/useSessions';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { DataTable, ColumnDef } from '@/modules/core/components/ui/DataTable';
import { HstProgressCard } from '../components/HstProgressCard';
import { CreateSessionModal } from '../components/CreateSessionModal';
import { HarvestModal } from '../components/HarvestModal';
import { DeleteSessionModal } from '../components/DeleteSessionModal';
import { SessionItem, SessionStatus } from '../types';

export function SessionListView() {
  const {
    sessions,
    isLoading,
    error,
    filters,
    kpi,
    locations,
    plants,
    installations,
    // Modals
    isCreateModalOpen,
    isHarvestModalOpen,
    isDeleteModalOpen,
    selectedSession,
    // Handlers
    handleFilterChange,
    handleOpenCreateModal,
    handleCloseCreateModal,
    handleCreateSession,
    handleOpenHarvestModal,
    handleCloseHarvestModal,
    handleHarvestSession,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleDeleteSession,
  } = useSessions();

  const columns: ColumnDef<SessionItem>[] = [
    {
      header: 'Sesi & Lokasi',
      cell: (item: SessionItem) => (
        <div className="flex flex-col gap-1 min-w-[180px]">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">{item.session_name}</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                item.status === 'Active'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : item.status === 'Completed'
                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                  : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
              }`}
            >
              {item.status}
            </span>
          </div>
          <span className="text-xs text-slate-400">
            📍 {item.location_name} {item.installation_name ? `• ${item.installation_name}` : ''}
          </span>
        </div>
      ),
    },
    {
      header: 'Komoditas',
      cell: (item: SessionItem) => (
        <div className="flex flex-col text-sm">
          <span className="font-medium text-slate-200">
            {item.plant_name || '-'}
          </span>
          <span className="text-xs text-slate-400">
            {item.plant_variety || 'Varietas Reguler'}
          </span>
        </div>
      ),
    },
    {
      header: 'Perkembangan & Fase',
      cell: (item: SessionItem) => (
        <div className="min-w-[160px]">
          <HstProgressCard
            session={item}
            compact={true}
          />
        </div>
      ),
    },
    {
      header: 'Target & Hasil',
      cell: (item: SessionItem) => (
        <div className="flex flex-col text-xs text-slate-300 gap-0.5">
          <div>
            <span className="text-slate-400">Populasi: </span>
            <span className="font-semibold">{item.total_holes?.toLocaleString('id-ID') || 0} lubang</span>
          </div>
          <div>
            <span className="text-slate-400">Target Panen: </span>
            <span>
              {item.estimated_harvest_date
                ? new Date(item.estimated_harvest_date).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })
                : '-'}
            </span>
          </div>
          {item.actual_yield_kg !== undefined && item.actual_yield_kg !== null && (
            <div className="text-emerald-400 font-semibold">
              Hasil: {item.actual_yield_kg.toLocaleString('id-ID')} Kg
            </div>
          )}
        </div>
      ),
    },
    {
      header: 'Aksi',
      className: 'text-right',
      cell: (item: SessionItem) => (
        <div className="flex items-center justify-end gap-1">
          <Link
            href={`/production/daily-readings/${item.id}`}
            className="p-1.5 text-slate-400 hover:text-emerald-400 hover:bg-slate-800 rounded transition-colors"
            title="Monitoring & Log Harian"
          >
            <FiEye className="w-4 h-4" />
          </Link>
          {item.status === 'Active' && (
            <button
              onClick={() => handleOpenHarvestModal(item)}
              className="p-1.5 text-amber-400 hover:text-amber-300 hover:bg-amber-950/30 rounded transition-colors"
              title="Catat Panen"
            >
              <FaWheatAwn className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => handleOpenDeleteModal(item)}
            className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-950/30 rounded transition-colors"
            title={item.is_locked ? 'Sesi Terkunci' : 'Hapus Sesi'}
          >
            <FiTrash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Siklus Sesi Tanam"
        description="Kelola dan pantau batch sesi penanaman hidroponik, fase pertumbuhan (HST), hingga pencatatan panen."
        actions={[
          {
            label: 'Mulai Sesi Baru',
            icon: <FiPlus className="w-4 h-4" />,
            onClick: handleOpenCreateModal,
            variant: 'primary',
          },
        ]}
      />

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Sesi Aktif"
          value={kpi.active_sessions}
          subtext="Siklus tanaman sedang berjalan"
          icon={<FiActivity className="w-5 h-5 text-emerald-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Lubang Tanam Berjalan"
          value={kpi.active_total_holes.toLocaleString('id-ID')}
          subtext="Total populasi lubang aktif"
          icon={<FiLayers className="w-5 h-5 text-blue-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Estimasi Panen Berjalan"
          value={`${kpi.active_estimated_yield_kg.toLocaleString('id-ID')} Kg`}
          subtext="Proyeksi panen dari sesi aktif"
          icon={<FiPackage className="w-5 h-5 text-amber-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Sesi Selesai / Arsip"
          value={kpi.completed_sessions}
          subtext="Total sesi berhasil dipanen"
          icon={<FiCheckCircle className="w-5 h-5 text-purple-400" />}
          loading={isLoading}
        />
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#141A28] p-4 rounded-xl border border-slate-800 flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-80">
          <FiSearch className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Cari nama sesi..."
            value={filters.search || ''}
            onChange={(e) => handleFilterChange({ search: e.target.value })}
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-700 bg-slate-900 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Status Filter */}
          <select
            value={filters.status || ''}
            onChange={(e) =>
              handleFilterChange({
                status: (e.target.value as SessionStatus) || undefined,
              })
            }
            className="px-3 py-2 text-sm rounded-lg border border-slate-700 bg-slate-900 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Semua Status</option>
            <option value="Active">Active (Berjalan)</option>
            <option value="Completed">Completed (Selesai)</option>
            <option value="Cancelled">Cancelled (Dibatalkan)</option>
          </select>

          {/* Location Filter */}
          <select
            value={filters.location_id || ''}
            onChange={(e) =>
              handleFilterChange({
                location_id: e.target.value || undefined,
              })
            }
            className="px-3 py-2 text-sm rounded-lg border border-slate-700 bg-slate-900 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Semua Lokasi</option>
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Error alert */}
      {error && (
        <div className="p-4 rounded-lg bg-rose-950/30 border border-rose-800 text-rose-300 flex items-center gap-3">
          <FiAlertCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm">{error}</span>
        </div>
      )}

      {/* Data Table */}
      <div className="bg-[#141A28] rounded-xl border border-slate-800 overflow-hidden shadow-sm">
        <DataTable
          columns={columns}
          data={sessions}
          isLoading={isLoading}
          searchable={false}
          emptyTitle="Belum Ada Sesi Tanam"
          emptyDescription="Mulai siklus penanaman pertama Anda dengan memilih varietas dan instalasi hidroponik."
        />
      </div>

      {/* Modals */}
      <CreateSessionModal
        isOpen={isCreateModalOpen}
        onClose={handleCloseCreateModal}
        onSubmit={handleCreateSession}
        locations={locations}
        plants={plants}
        installations={installations}
      />

      <HarvestModal
        isOpen={isHarvestModalOpen}
        session={selectedSession}
        onClose={handleCloseHarvestModal}
        onSubmit={handleHarvestSession}
      />

      <DeleteSessionModal
        isOpen={isDeleteModalOpen}
        session={selectedSession}
        onClose={handleCloseDeleteModal}
        onConfirm={handleDeleteSession}
      />
    </div>
  );
}
