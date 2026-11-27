'use client';

import React from 'react';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { DataTable, ColumnDef } from '@/modules/core/components/ui/DataTable';
import { StatusBadge } from '@/modules/core/components/ui/StatusBadge';
import {
  FaPlus,
  FaSeedling,
  FaCalendarAlt,
  FaWeightHanging,
  FaFlask,
  FaEye,
  FaEdit,
  FaTrash,
} from 'react-icons/fa';
import { PlantItem } from '../types';
import { usePlants } from '../hooks/usePlants';
import { PlantFormModal } from '../components/PlantFormModal';
import { PlantDetailModal } from '../components/PlantDetailModal';
import { DeletePlantModal } from '../components/DeletePlantModal';
import { formatNumber, formatDecimal } from '@/modules/core/utils';

export const PlantListView = () => {
  const {
    filteredPlants,
    isLoading,
    stats,
    toastMessage,
    errorMessage,
    loadData,
    isFormModalOpen,
    setIsFormModalOpen,
    plantToEdit,
    isDetailModalOpen,
    setIsDetailModalOpen,
    plantDetail,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    plantToDelete,
    isSubmitting,
    isDeleting,
    handleOpenCreate,
    handleOpenEdit,
    handleOpenDetail,
    handleOpenDelete,
    handleFormSubmit,
    handleDeleteConfirm,
  } = usePlants();

  const columns: ColumnDef<PlantItem>[] = [
    {
      header: 'Tanaman & Varietas',
      accessorKey: 'name',
      cell: (item) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-400">
            <FaSeedling className="w-4 h-4" />
          </div>
          <div>
            <div className="font-semibold text-white tracking-wide text-xs">
              {item.name}
            </div>
            <div className="text-[11px] text-slate-400">
              {item.variety ? `Var. ${item.variety}` : 'Varietas Standar'}
            </div>
          </div>
        </div>
      ),
    },
    {
      header: 'Siklus Panen',
      cell: (item) => (
        <div>
          <div className="text-xs font-bold text-slate-200">
            {item.growth_est_days} Hari
          </div>
          <div className="text-[10px] text-slate-400">
            Veg: <span className="text-emerald-400 font-medium">{item.veg_phase_days}h</span> | Gen:{' '}
            <span className="text-amber-400 font-medium">{item.gen_phase_days}h</span>
          </div>
        </div>
      ),
    },
    {
      header: 'Target Yield',
      cell: (item) => (
        <div className="text-xs">
          <span className="font-semibold text-slate-200">
            {formatDecimal(item.target_yield_per_hole)}
          </span>{' '}
          <span className="text-slate-500">gr/lubang</span>
        </div>
      ),
    },
    {
      header: 'Standar pH',
      cell: (item) => (
        <div className="text-xs">
          <span className="font-bold text-cyan-400">
            {formatDecimal(item.ideal_min_ph)} - {formatDecimal(item.ideal_max_ph)}
          </span>
          <span className="block text-[10px] text-slate-500">
            Tol: {formatDecimal(item.min_ph)} - {formatDecimal(item.max_ph)}
          </span>
        </div>
      ),
    },
    {
      header: 'Kurva Nutrisi (PPM)',
      cell: (item) => (
        <div className="text-xs space-y-0.5">
          <div className="text-emerald-400 font-mono text-[11px]">
            Veg: {item.ideal_min_ppm_veg} - {item.ideal_max_ppm_veg} PPM
          </div>
          <div className="text-amber-400 font-mono text-[11px]">
            Gen: {item.ideal_min_ppm_gen} - {item.ideal_max_ppm_gen} PPM
          </div>
        </div>
      ),
    },
    {
      header: 'Mikroklimat',
      cell: (item) => (
        <div className="text-[11px] text-slate-300">
          <div>Env: {formatDecimal(item.ideal_min_temp_env, 1)}-{formatDecimal(item.ideal_max_temp_env, 1)}°C</div>
          <div className="text-slate-500">Hum: {formatDecimal(item.ideal_min_hum, 0)}-{formatDecimal(item.ideal_max_hum, 0)}%</div>
        </div>
      ),
    },
    {
      header: 'Status',
      cell: (item) => (
        <StatusBadge
          status={item.is_active ? 'success' : 'neutral'}
          label={item.is_active ? 'Aktif' : 'Nonaktif'}
          size="sm"
        />
      ),
    },
    {
      header: 'Aksi',
      className: 'text-right',
      cell: (item) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => handleOpenDetail(item)}
            title="Lihat Rincian Parameter"
            className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <FaEye className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleOpenEdit(item)}
            title="Edit Profil Tanaman"
            className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <FaEdit className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleOpenDelete(item)}
            title="Hapus Tanaman"
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <FaTrash className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-emerald-500 text-white font-medium text-sm shadow-xl shadow-emerald-500/20 flex items-center gap-2 animate-in slide-in-from-bottom-2 duration-200">
          <span>✓</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Global Error Banner */}
      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm flex items-center justify-between">
          <span>{errorMessage}</span>
          <button
            onClick={() => loadData()}
            className="text-xs underline hover:text-white cursor-pointer"
          >
            Muat Ulang
          </button>
        </div>
      )}

      {/* Header Halaman */}
      <PageHeader
        title="Master Tanaman & Parameter Nutrisi"
        description="Katalog profil varietas tanaman aeroponik/hidroponik, kurva nutrisi PPM, dan target hasil panen."
        breadcrumbItems={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Masters' },
          { label: 'Plant' },
        ]}
        actions={[
          {
            label: 'Tambah Varietas Tanaman',
            icon: <FaPlus className="w-3.5 h-3.5" />,
            onClick: handleOpenCreate,
            variant: 'primary',
          },
        ]}
      />

      {/* 4 StatCard Grid (PRD Section 4.1) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Total Varietas"
          value={formatNumber(stats.totalPlants)}
          subtext="Katalog tanaman terdaftar"
          icon={<FaSeedling className="w-5 h-5 text-emerald-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Rata-rata Siklus"
          value={`${stats.avgGrowthDays} Hari`}
          subtext="Semai hingga panen"
          icon={<FaCalendarAlt className="w-5 h-5 text-cyan-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Rata-rata Yield"
          value={`${formatDecimal(stats.avgTargetYield)} gr`}
          subtext="Target hasil per lubang"
          icon={<FaWeightHanging className="w-5 h-5 text-amber-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Standar Derajat pH"
          value={stats.avgIdealPh}
          subtext="Rentang ideal air nutrisi"
          icon={<FaFlask className="w-5 h-5 text-rose-400" />}
          loading={isLoading}
        />
      </div>

      {/* Data Table Section */}
      <div className="bg-[#141A28] rounded-2xl border border-slate-800/80 p-5 shadow-xl">
        <DataTable<PlantItem>
          columns={columns}
          data={filteredPlants}
          isLoading={isLoading}
          searchPlaceholder="Cari nama tanaman atau varietas..."
          emptyTitle="Belum ada profil tanaman terdaftar"
          emptyDescription="Mulai pencatatan dengan menambahkan varietas tanaman pertama ke sistem."
          pageSize={10}
        />
      </div>

      {/* Modals Container */}
      <PlantFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleFormSubmit}
        plantToEdit={plantToEdit}
        isLoading={isSubmitting}
      />

      <PlantDetailModal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        plant={plantDetail}
      />

      <DeletePlantModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        plant={plantToDelete}
        isLoading={isDeleting}
      />
    </div>
  );
};
