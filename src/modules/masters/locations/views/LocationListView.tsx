'use client';

import React from 'react';
import Link from 'next/link';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { DataTable, ColumnDef } from '@/modules/core/components/ui/DataTable';
import { StatusBadge } from '@/modules/core/components/ui/StatusBadge';
import {
  FaPlus,
  FaMapMarkerAlt,
  FaBoxes,
  FaLayerGroup,
  FaEdit,
  FaTrash,
  FaLock,
  FaArrowRight,
} from 'react-icons/fa';
import { LocationItem } from '../types';
import { useLocations } from '../hooks/useLocations';
import { LocationFormModal } from '../components/LocationFormModal';
import { DeleteLocationModal } from '../components/DeleteLocationModal';
import { formatNumber } from '@/modules/core/utils';

export const LocationListView = () => {
  const {
    filteredLocations,
    isLoading,
    stats,
    toastMessage,
    errorMessage,
    loadData,
    isFormModalOpen,
    setIsFormModalOpen,
    locationToEdit,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    locationToDelete,
    isSubmitting,
    isDeleting,
    handleOpenCreate,
    handleOpenEdit,
    handleOpenDelete,
    handleFormSubmit,
    handleDeleteConfirm,
  } = useLocations();

  const columns: ColumnDef<LocationItem>[] = [
    {
      header: 'Nama Lokasi Kebun',
      accessorKey: 'name',
      cell: (item) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-400">
            <FaMapMarkerAlt className="w-4 h-4" />
          </div>
          <div>
            <div className="font-semibold text-white tracking-wide text-xs">
              {item.name}
            </div>
            <div className="text-[11px] text-slate-400">
              {item.manager_name ? `PJ: ${item.manager_name}` : 'Tanpa Manajer'}
            </div>
          </div>
        </div>
      ),
    },
    {
      header: 'Alamat Operasional',
      accessorKey: 'address',
      cell: (item) => (
        <div className="text-xs text-slate-300 max-w-xs truncate" title={item.address || '-'}>
          {item.address || '-'}
        </div>
      ),
    },
    {
      header: 'Unit Instalasi',
      cell: (item) => (
        <div className="flex items-center gap-2">
          <StatusBadge
            status={Number(item.installation_count) > 0 ? 'info' : 'neutral'}
            label={`${formatNumber(item.installation_count)} Unit`}
            size="sm"
          />
          <Link
            href={`/masters/installations?location_id=${item.id}`}
            title="Buka unit instalasi di lokasi ini"
            className="text-[11px] text-emerald-400 hover:text-white hover:underline flex items-center gap-1"
          >
            Lihat Unit <FaArrowRight className="w-2 h-2" />
          </Link>
        </div>
      ),
    },
    {
      header: 'Total Lubang Tanam',
      cell: (item) => (
        <div className="text-xs">
          <span className="font-bold text-white">
            {formatNumber(item.total_capacity_holes)}
          </span>{' '}
          <span className="text-slate-400">Lubang</span>
          <div className="text-[10px] text-emerald-400">
            {formatNumber(item.active_capacity_holes)} Lubang Siap Aktif
          </div>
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
      cell: (item) => {
        const hasInstallations = Number(item.installation_count || 0) > 0;
        return (
          <div className="flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={() => handleOpenEdit(item)}
              title="Edit Lokasi Kebun"
              className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <FaEdit className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => handleOpenDelete(item)}
              title={
                hasInstallations
                  ? 'Lokasi terlindungi (memiliki unit instalasi terdaftar)'
                  : 'Hapus Lokasi Kebun'
              }
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                hasInstallations
                  ? 'text-amber-400 hover:text-amber-300 hover:bg-amber-500/10'
                  : 'text-slate-400 hover:text-rose-400 hover:bg-slate-800'
              }`}
            >
              {hasInstallations ? <FaLock className="w-3.5 h-3.5" /> : <FaTrash className="w-3.5 h-3.5" />}
            </button>
          </div>
        );
      },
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
        title="Lokasi Kebun & Greenhouse"
        description="Pusat tata kelola cabang operasional kebun, kompleks greenhouse, dan agregasi kapasitas lubang tanam."
        breadcrumbItems={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Masters' },
          { label: 'Locations' },
        ]}
        actions={[
          {
            label: 'Tambah Lokasi Kebun',
            icon: <FaPlus className="w-3.5 h-3.5" />,
            onClick: handleOpenCreate,
            variant: 'primary',
          },
        ]}
      />

      {/* 3 StatCard Grid (PRD Section 5.1) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <StatCard
          title="Total Lokasi Kebun"
          value={formatNumber(stats.totalLocations)}
          subtext="Cabang & kompleks greenhouse"
          icon={<FaMapMarkerAlt className="w-5 h-5 text-emerald-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Total Unit Instalasi"
          value={formatNumber(stats.totalInstallations)}
          subtext="Tersebar di seluruh lokasi"
          icon={<FaBoxes className="w-5 h-5 text-sky-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Total Kapasitas Lubang"
          value={`${formatNumber(stats.totalCapacityHoles)} Lubang`}
          subtext={`${formatNumber(stats.activeCapacityHoles)} lubang aktif operasional`}
          icon={<FaLayerGroup className="w-5 h-5 text-amber-400" />}
          loading={isLoading}
        />
      </div>

      {/* Data Table Section */}
      <div className="bg-[#141A28] rounded-2xl border border-slate-800/80 p-5 shadow-xl">
        <DataTable<LocationItem>
          columns={columns}
          data={filteredLocations}
          isLoading={isLoading}
          searchPlaceholder="Cari nama lokasi, manajer, atau alamat..."
          emptyTitle="Belum ada lokasi kebun terdaftar"
          emptyDescription="Mulai pencatatan dengan menambahkan kompleks greenhouse atau cabang kebun pertama."
          pageSize={10}
        />
      </div>

      {/* Modals Container */}
      <LocationFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleFormSubmit}
        locationToEdit={locationToEdit}
        isLoading={isSubmitting}
      />

      <DeleteLocationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        location={locationToDelete}
        isLoading={isDeleting}
      />
    </div>
  );
};
