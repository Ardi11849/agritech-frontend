'use client';

import React from 'react';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { DataTable, ColumnDef } from '@/modules/core/components/ui/DataTable';
import { StatusBadge } from '@/modules/core/components/ui/StatusBadge';
import {
  FaTruck,
  FaPlus,
  FaEdit,
  FaTrash,
  FaCheckCircle,
  FaTags,
  FaPhoneAlt,
  FaWhatsapp,
  FaSearch,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { SupplierItem, SUPPLIER_CATEGORY_PRESETS } from '../types';
import { useSuppliers } from '../hooks/useSuppliers';
import { SupplierFormModal } from '../components/SupplierFormModal';
import { DeleteSupplierModal } from '../components/DeleteSupplierModal';
import { getWhatsAppUrl, getTelUrl } from '@/modules/core/utils';

export const SupplierListView = () => {
  const {
    filteredSuppliers,
    isLoading,
    searchQuery,
    setSearchQuery,
    selectedCategoryFilter,
    setSelectedCategoryFilter,
    toastMessage,
    errorMessage,
    loadData,
    stats,

    isFormModalOpen,
    setIsFormModalOpen,
    supplierToEdit,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    supplierToDelete,
    isSubmitting,
    isDeleting,

    handleOpenCreate,
    handleOpenEdit,
    handleOpenDelete,
    handleFormSubmit,
    handleDeleteConfirm,
  } = useSuppliers();

  const columns: ColumnDef<SupplierItem>[] = [
    {
      header: 'Nama Pemasok & Perusahaan',
      accessorKey: 'name',
      cell: (item) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-400">
            <FaTruck className="w-4 h-4" />
          </div>
          <div>
            <div className="font-semibold text-white tracking-wide text-xs">
              {item.name}
            </div>
            <div className="text-[11px] text-slate-400">
              PIC: <span className="text-slate-300 font-medium">{item.contact_person || 'Belum ada PIC'}</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      header: 'Kategori Komoditas',
      cell: (item) => (
        <StatusBadge
          status="info"
          label={item.category}
          size="sm"
        />
      ),
    },
    {
      header: 'Kontak Telepon / WA',
      cell: (item) => {
        if (!item.phone) {
          return <span className="text-xs text-slate-500 italic">-</span>;
        }

        const waUrl = getWhatsAppUrl(item.phone);
        const telUrl = getTelUrl(item.phone);

        return (
          <div className="flex items-center gap-2">
            <a
              href={telUrl || undefined}
              className="text-xs font-mono text-slate-300 hover:text-white transition-colors"
              title="Panggil nomor telepon"
            >
              {item.phone}
            </a>
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 hover:text-emerald-300 transition-colors"
                title="Buka Chat WhatsApp"
              >
                <FaWhatsapp className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        );
      },
    },
    {
      header: 'Alamat Kantor / Gudang',
      cell: (item) => (
        <div className="flex items-center gap-1.5 text-xs text-slate-300 max-w-xs truncate" title={item.address}>
          <FaMapMarkerAlt className="w-3 h-3 text-slate-500 flex-shrink-0" />
          <span className="truncate">{item.address || '-'}</span>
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
        const waUrl = item.phone ? getWhatsAppUrl(item.phone) : null;

        return (
          <div className="flex items-center justify-end gap-1.5">
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Kirim Pesan WhatsApp"
                className="p-1.5 rounded-lg text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 transition-colors cursor-pointer"
              >
                <FaWhatsapp className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={() => handleOpenEdit(item)}
              title="Edit Data Pemasok"
              className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <FaEdit className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => handleOpenDelete(item)}
              title="Hapus Pemasok"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <FaTrash className="w-3.5 h-3.5" />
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
        <div
          className={`fixed bottom-6 right-6 z-[100] px-4 py-3 rounded-xl font-medium text-sm shadow-xl flex items-center gap-2.5 backdrop-blur-md animate-in slide-in-from-bottom-2 duration-200 ${
            toastMessage.startsWith('Gagal') || toastMessage.startsWith('Error')
              ? 'bg-[#2A1219]/95 border border-rose-500/50 text-rose-200 shadow-rose-950/40'
              : 'bg-[#0F2922]/95 border border-emerald-500/40 text-emerald-200 shadow-emerald-950/40'
          }`}
        >
          <span className="font-bold">{toastMessage.startsWith('Gagal') || toastMessage.startsWith('Error') ? '✕' : '✓'}</span>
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
        title="Master Pemasok & Vendor"
        description="Direktori rekanan vendor sarana produksi, produsen benih, dan penyedia perlengkapan kebun."
        breadcrumbItems={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Masters' },
          { label: 'Suppliers' },
        ]}
        actions={[
          {
            label: 'Tambah Supplier Baru',
            icon: <FaPlus className="w-3.5 h-3.5" />,
            onClick: handleOpenCreate,
            variant: 'primary',
          },
        ]}
      />

      {/* 4 StatCard Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Total Pemasok"
          value={`${stats.totalSuppliers} Rekanan`}
          subtext="Mitra pengadaan terdaftar"
          icon={<FaTruck className="w-5 h-5 text-emerald-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Pemasok Aktif"
          value={`${stats.activeSuppliers} Aktif`}
          subtext="Siap pemesanan PO saprotan"
          icon={<FaCheckCircle className="w-5 h-5 text-emerald-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Kategori Komoditas"
          value={`${stats.totalCategories} Kategori`}
          subtext="Spesialisasi pengadaan"
          icon={<FaTags className="w-5 h-5 text-cyan-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Kontak Valid"
          value={`${stats.validContacts} Terdata`}
          subtext="No. telepon / WA terverifikasi"
          icon={<FaPhoneAlt className="w-5 h-5 text-amber-400" />}
          loading={isLoading}
        />
      </div>

      {/* Filter Toolbar & Data Table */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
          {/* Filter Dropdown Kategori */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Filter Kategori:</span>
            <select
              value={selectedCategoryFilter}
              onChange={(e) => setSelectedCategoryFilter(e.target.value)}
              className="px-3 py-1.5 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              <option value="">Semua Kategori Pemasok</option>
              {SUPPLIER_CATEGORY_PRESETS.map((preset) => (
                <option key={preset} value={preset}>
                  {preset}
                </option>
              ))}
            </select>
          </div>

          {/* Search Input */}
          <div className="relative flex-1 max-w-sm">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama toko, PIC, atau no. telepon..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>
        </div>

        <DataTable<SupplierItem>
          data={filteredSuppliers}
          columns={columns}
          isLoading={isLoading}
          searchable={false}
          emptyTitle={searchQuery || selectedCategoryFilter ? 'Data Tidak Ditemukan' : 'Belum Ada Pemasok'}
          emptyDescription={
            searchQuery || selectedCategoryFilter
              ? 'Tidak ada pemasok yang cocok dengan filter pencarian.'
              : 'Belum ada data pemasok. Klik Tambah Supplier Baru untuk mendaftarkan mitra pengadaan.'
          }
        />
      </div>

      {/* Modals Container */}
      <SupplierFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleFormSubmit}
        supplierToEdit={supplierToEdit}
        isLoading={isSubmitting}
      />

      <DeleteSupplierModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        supplier={supplierToDelete}
        isLoading={isDeleting}
      />
    </div>
  );
};
