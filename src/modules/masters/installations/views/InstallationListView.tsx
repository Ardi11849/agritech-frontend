'use client';

import React, { Suspense } from 'react';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { DataTable, ColumnDef } from '@/modules/core/components/ui/DataTable';
import { StatusBadge } from '@/modules/core/components/ui/StatusBadge';
import {
  FaPlus,
  FaBoxes,
  FaCheckCircle,
  FaTools,
  FaSeedling,
  FaMapMarkerAlt,
  FaEdit,
  FaTrash,
} from 'react-icons/fa';
import { InstallationItem, InstallationStatus } from '../types';
import { useInstallations } from '../hooks/useInstallations';
import { InstallationFormModal } from '../components/InstallationFormModal';
import { DeleteInstallationModal } from '../components/DeleteInstallationModal';
import { formatNumber, formatDecimal, formatDate } from '@/modules/core/utils';

const InstallationListViewContent = () => {
  const {
    filteredInstallations,
    locations,
    isLoading,
    selectedLocationId,
    setSelectedLocationId,
    selectedStatus,
    setSelectedStatus,
    stats,
    toastMessage,
    errorMessage,
    loadData,
    isFormModalOpen,
    setIsFormModalOpen,
    installationToEdit,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    installationToDelete,
    isSubmitting,
    isDeleting,
    handleOpenCreate,
    handleOpenEdit,
    handleOpenDelete,
    handleFormSubmit,
    handleDeleteConfirm,
  } = useInstallations();

  const getStatusBadge = (status: InstallationStatus) => {
    switch (status) {
      case 'Active':
        return <StatusBadge status="success" label="Active" size="sm" />;
      case 'Maintenance':
        return <StatusBadge status="warning" label="Maintenance" size="sm" />;
      case 'Inactive':
        return <StatusBadge status="danger" label="Inactive" size="sm" />;
      default:
        return <StatusBadge status="neutral" label={status} size="sm" />;
    }
  };

  const columns: ColumnDef<InstallationItem>[] = [
    {
      header: 'Nama Unit Instalasi',
      accessorKey: 'name',
      cell: (item) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center flex-shrink-0 text-sky-400">
            <FaBoxes className="w-4 h-4" />
          </div>
          <div>
            <div className="font-semibold text-white tracking-wide text-xs">
              {item.name}
            </div>
            {item.notes && (
              <div className="text-[11px] text-slate-400 max-w-xs truncate" title={item.notes}>
                {item.notes}
              </div>
            )}
          </div>
        </div>
      ),
    },
    {
      header: 'Lokasi Kebun',
      cell: (item) => (
        <div className="flex items-center gap-2">
          <FaMapMarkerAlt className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
          <span className="text-xs font-semibold text-slate-200">
            {item.location_name || 'Lokasi Terdaftar'}
          </span>
        </div>
      ),
    },
    {
      header: 'Kapasitas Lubang',
      cell: (item) => (
        <div className="text-xs">
          <span className="font-bold text-white">
            {formatNumber(item.capacity_holes)}
          </span>{' '}
          <span className="text-slate-400">Lubang</span>
        </div>
      ),
    },
    {
      header: 'Potensi Panen (Selada 250g)',
      cell: (item) => {
        // Rumus 3.4: EstimatedYieldKg = (capacity_holes * 250gr) / 1000
        const estimatedKg = (Number(item.capacity_holes || 0) * 250) / 1000;
        return (
          <div className="text-xs text-slate-300">
            <span className="font-semibold text-emerald-400 font-mono">
              {formatDecimal(estimatedKg, 1)} kg
            </span>{' '}
            <span className="text-slate-500 text-[10px]">/ siklus</span>
          </div>
        );
      },
    },
    {
      header: 'Status Operasional',
      cell: (item) => getStatusBadge(item.status),
    },
    {
      header: 'Terakhir Diperbarui',
      cell: (item) => (
        <div className="text-[11px] text-slate-400">
          {formatDate(item.modify_at || item.created_at)}
        </div>
      ),
    },
    {
      header: 'Aksi',
      className: 'text-right',
      cell: (item) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => handleOpenEdit(item)}
            title="Edit Unit Instalasi"
            className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <FaEdit className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleOpenDelete(item)}
            title="Hapus Unit Instalasi"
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
        title="Unit Instalasi Tanam"
        description="Manajemen unit meja hidroponik, piramida aeroponik, dan kesiapan kapasitas lubang tanam operasional."
        breadcrumbItems={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Masters' },
          { label: 'Installations' },
        ]}
        actions={[
          {
            label: 'Tambah Unit Instalasi',
            icon: <FaPlus className="w-3.5 h-3.5" />,
            onClick: handleOpenCreate,
            variant: 'primary',
          },
        ]}
      />

      {/* 4 StatCard Grid (PRD Section 6.1) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Total Instalasi"
          value={formatNumber(stats.totalUnits)}
          subtext="Seluruh unit meja terdaftar"
          icon={<FaBoxes className="w-5 h-5 text-sky-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Instalasi Aktif"
          value={formatNumber(stats.activeUnits)}
          subtext={`${stats.totalUnits > 0 ? Math.round((stats.activeUnits / stats.totalUnits) * 100) : 0}% Siap Tanam`}
          icon={<FaCheckCircle className="w-5 h-5 text-emerald-400" />}
          status="optimal"
          loading={isLoading}
        />
        <StatCard
          title="Dalam Pemeliharaan"
          value={formatNumber(stats.maintUnits)}
          subtext="Perbaikan pompa & nozzle"
          icon={<FaTools className="w-5 h-5 text-amber-400" />}
          status="warning"
          loading={isLoading}
        />
        <StatCard
          title="Lubang Siap Aktif"
          value={`${formatNumber(stats.activeHoles)} Lubang`}
          subtext="Kapasitas aktif saat ini"
          icon={<FaSeedling className="w-5 h-5 text-emerald-400" />}
          loading={isLoading}
        />
      </div>

      {/* Data Table Section with Filters */}
      <div className="bg-[#141A28] rounded-2xl border border-slate-800/80 p-5 shadow-xl space-y-4">
        {/* Filter Toolbar (UI/UX Section 6.1) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-800/60">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Filter Lokasi */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 whitespace-nowrap">Lokasi:</span>
              <select
                value={selectedLocationId}
                onChange={(e) => setSelectedLocationId(e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-500 cursor-pointer"
              >
                <option value="all">Semua Lokasi Kebun</option>
                {locations.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter Status */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 whitespace-nowrap">Status:</span>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-500 cursor-pointer"
              >
                <option value="all">Semua Status</option>
                <option value="Active">Active</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {(selectedLocationId !== 'all' || selectedStatus !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSelectedLocationId('all');
                setSelectedStatus('all');
              }}
              className="text-xs text-slate-400 hover:text-emerald-400 underline self-start sm:self-auto cursor-pointer"
            >
              Reset Filter
            </button>
          )}
        </div>

        <DataTable<InstallationItem>
          columns={columns}
          data={filteredInstallations}
          isLoading={isLoading}
          searchPlaceholder="Cari nama unit instalasi atau lokasi..."
          emptyTitle="Belum ada unit instalasi terdaftar"
          emptyDescription="Mulai pencatatan dengan menambahkan modul instalasi meja tanam pertama."
          pageSize={10}
        />
      </div>

      {/* Modals Container */}
      <InstallationFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleFormSubmit}
        installationToEdit={installationToEdit}
        locations={locations}
        defaultLocationId={selectedLocationId !== 'all' ? selectedLocationId : undefined}
        isLoading={isSubmitting}
      />

      <DeleteInstallationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        installation={installationToDelete}
        isLoading={isDeleting}
      />
    </div>
  );
};

export const InstallationListView = () => {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-500">Memuat data unit instalasi...</div>}>
      <InstallationListViewContent />
    </Suspense>
  );
};
