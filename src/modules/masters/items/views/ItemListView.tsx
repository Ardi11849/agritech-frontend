'use client';

import React, { useState } from 'react';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { DataTable, ColumnDef } from '@/modules/core/components/ui/DataTable';
import { StatusBadge } from '@/modules/core/components/ui/StatusBadge';
import { StockHealthBadge } from '../components/StockHealthBadge';
import { StockCardDrawer } from '@/modules/production/inventory/components/StockCardDrawer';
import {
  FaBox,
  FaFolder,
  FaFolderPlus,
  FaPlus,
  FaEdit,
  FaTrash,
  FaLock,
  FaCheckCircle,
  FaExclamationTriangle,
  FaSearch,
  FaScroll,
} from 'react-icons/fa';
import { MasterItem, ItemCategoryItem } from '../types';
import { useItems } from '../hooks/useItems';
import { ItemFormModal } from '../components/ItemFormModal';
import { CategoryFormModal } from '../components/CategoryFormModal';
import { DeleteItemModal } from '../components/DeleteItemModal';
import { DeleteCategoryModal } from '../components/DeleteCategoryModal';
import { formatDecimal } from '@/modules/core/utils';

export const ItemListView = () => {
  const {
    activeTab,
    setActiveTab,
    filteredItems,
    isItemsLoading,
    searchQuery,
    setSearchQuery,
    selectedCategoryFilter,
    setSelectedCategoryFilter,
    toastMessage,
    itemsErrorMessage,
    loadItems,
    stats,

    // Item modals & actions
    isItemFormModalOpen,
    setIsItemFormModalOpen,
    itemToEdit,
    isItemDeleteModalOpen,
    setIsItemDeleteModalOpen,
    itemToDelete,
    isSubmittingItem,
    isDeletingItem,
    handleOpenCreateItem,
    handleOpenEditItem,
    handleOpenDeleteItem,
    handleItemSubmit,
    handleItemDelete,

    // Categories hook
    categoriesHook,
    handleCategorySubmitWithToast,
    handleCategoryDeleteWithToast,
  } = useItems();

  // State untuk Kartu Stok Drawer
  const [isStockCardDrawerOpen, setIsStockCardDrawerOpen] = useState(false);
  const [stockCardItemId, setStockCardItemId] = useState<string | null>(null);

  const handleOpenStockCard = (itemId: string) => {
    setStockCardItemId(itemId);
    setIsStockCardDrawerOpen(true);
  };

  // Kolom DataTable Katalog Barang
  const itemColumns: ColumnDef<MasterItem>[] = [
    {
      header: 'Nama Barang',
      accessorKey: 'name',
      cell: (item) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-400">
            <FaBox className="w-4 h-4" />
          </div>
          <div>
            <div className="font-semibold text-white tracking-wide text-xs">
              {item.name}
            </div>
            <div className="text-[11px] text-slate-400">
              ID: <span className="font-mono text-slate-500">{item.id}</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      header: 'Kategori',
      cell: (item) => (
        <StatusBadge
          status="neutral"
          label={item.category_name || '-'}
          size="sm"
        />
      ),
    },
    {
      header: 'Satuan Dasar',
      cell: (item) => (
        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-semibold bg-slate-800 text-slate-300 border border-slate-700">
          {item.default_unit}
        </span>
      ),
    },
    {
      header: 'Ambang Min. Stok',
      cell: (item) => {
        const minStock = Number(item.min_stock_level);
        return (
          <div className="text-xs">
            <span
              className={`font-semibold font-mono ${
                minStock > 0 ? 'text-amber-300' : 'text-slate-400'
              }`}
            >
              {formatDecimal(minStock)}
            </span>{' '}
            <span className="text-[11px] font-mono text-slate-500">{item.default_unit}</span>
          </div>
        );
      },
    },
    {
      header: 'Saldo Stok Riil',
      cell: (item) => {
        const stock = Number(item.current_stock ?? 0);
        return (
          <div className="text-xs">
            <span className="font-bold font-mono text-white text-sm">
              {formatDecimal(stock)}
            </span>{' '}
            <span className="text-[11px] font-mono text-slate-400">{item.default_unit}</span>
          </div>
        );
      },
    },
    {
      header: 'Status Kesehatan',
      cell: (item) => {
        const stock = Number(item.current_stock ?? 0);
        const minStock = Number(item.min_stock_level ?? 0);
        const health =
          item.stock_health || (stock <= 0 ? 'OUT_OF_STOCK' : stock <= minStock ? 'LOW_STOCK' : 'SAFE');
        return (
          <StockHealthBadge
            status={health}
            onClick={() => handleOpenStockCard(item.id)}
            interactive
          />
        );
      },
    },
    {
      header: 'Status Operasional',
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
            onClick={() => handleOpenStockCard(item.id)}
            title="Lihat Kartu Stok"
            className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <FaScroll className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleOpenEditItem(item)}
            title="Edit Barang"
            className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <FaEdit className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleOpenDeleteItem(item)}
            title="Hapus Barang"
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <FaTrash className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  // Kolom DataTable Kategori Barang
  const categoryColumns: ColumnDef<ItemCategoryItem>[] = [
    {
      header: 'Nama Kategori',
      accessorKey: 'name',
      cell: (cat) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 text-cyan-400">
            <FaFolder className="w-4 h-4" />
          </div>
          <div>
            <div className="font-semibold text-white tracking-wide text-xs">
              {cat.name}
            </div>
            <div className="text-[11px] text-slate-500 font-mono">
              {cat.id}
            </div>
          </div>
        </div>
      ),
    },
    {
      header: 'Deskripsi',
      cell: (cat) => (
        <div className="text-xs text-slate-300 max-w-xs truncate" title={cat.description}>
          {cat.description || '-'}
        </div>
      ),
    },
    {
      header: 'Jumlah Barang',
      cell: (cat) => (
        <StatusBadge
          status={(cat.item_count ?? 0) > 0 ? 'info' : 'neutral'}
          label={`${cat.item_count ?? 0} Barang`}
          size="sm"
        />
      ),
    },
    {
      header: 'Status',
      cell: (cat) => (
        <StatusBadge
          status={cat.is_active ? 'success' : 'neutral'}
          label={cat.is_active ? 'Aktif' : 'Nonaktif'}
          size="sm"
        />
      ),
    },
    {
      header: 'Aksi',
      className: 'text-right',
      cell: (cat) => {
        const isLocked = (cat.item_count ?? 0) > 0;
        return (
          <div className="flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={() => categoriesHook.handleOpenEditCategory(cat)}
              title="Edit Kategori"
              className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <FaEdit className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => categoriesHook.handleOpenDeleteCategory(cat)}
              title={
                isLocked
                  ? 'Kategori tidak dapat dihapus karena masih memiliki barang terdaftar'
                  : 'Hapus Kategori'
              }
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                isLocked
                  ? 'text-amber-400/80 hover:text-amber-300 hover:bg-amber-500/10'
                  : 'text-slate-400 hover:text-rose-400 hover:bg-slate-800'
              }`}
            >
              {isLocked ? <FaLock className="w-3.5 h-3.5" /> : <FaTrash className="w-3.5 h-3.5" />}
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
      {(itemsErrorMessage || categoriesHook.errorMessage) && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm flex items-center justify-between">
          <span>{itemsErrorMessage || categoriesHook.errorMessage}</span>
          <button
            onClick={() => {
              loadItems();
              categoriesHook.loadCategories();
            }}
            className="text-xs underline hover:text-white cursor-pointer"
          >
            Muat Ulang
          </button>
        </div>
      )}

      {/* Header Halaman */}
      <PageHeader
        title="Master Barang & Kategori"
        description="Katalog sarana produksi pertanian, benih, nutrisi, media tanam, dan ambang batas minimum inventori."
        breadcrumbItems={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Masters' },
          { label: 'Items' },
        ]}
        actions={
          activeTab === 'items'
            ? [
                {
                  label: 'Kategori Baru',
                  icon: <FaFolderPlus className="w-3.5 h-3.5" />,
                  onClick: categoriesHook.handleOpenCreateCategory,
                  variant: 'secondary',
                },
                {
                  label: 'Tambah Barang',
                  icon: <FaPlus className="w-3.5 h-3.5" />,
                  onClick: handleOpenCreateItem,
                  variant: 'primary',
                },
              ]
            : [
                {
                  label: 'Tambah Kategori Baru',
                  icon: <FaPlus className="w-3.5 h-3.5" />,
                  onClick: categoriesHook.handleOpenCreateCategory,
                  variant: 'primary',
                },
              ]
        }
      />

      {/* 4 StatCard Grid (PRD Section 4.1) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Total Barang"
          value={`${stats.totalItems} Item`}
          subtext="Katalog sarana produksi"
          icon={<FaBox className="w-5 h-5 text-emerald-400" />}
          loading={isItemsLoading}
        />
        <StatCard
          title="Total Kategori"
          value={`${stats.totalCategories} Kategori`}
          subtext="Taksonomi sarana pertanian"
          icon={<FaFolder className="w-5 h-5 text-cyan-400" />}
          loading={categoriesHook.isLoading}
        />
        <StatCard
          title="Dengan Min. Stok"
          value={`${stats.minStockItems} Item`}
          subtext="Ambang alert restock aktif"
          icon={<FaExclamationTriangle className="w-5 h-5 text-amber-400" />}
          loading={isItemsLoading}
        />
        <StatCard
          title="Barang Aktif"
          value={`${stats.activeItems} Item`}
          subtext="Siap digunakan transaksi"
          icon={<FaCheckCircle className="w-5 h-5 text-emerald-400" />}
          loading={isItemsLoading}
        />
      </div>

      {/* Tab Navigation Header */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          type="button"
          onClick={() => setActiveTab('items')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            activeTab === 'items'
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <FaBox className="w-3.5 h-3.5" />
          <span>Katalog Barang ({filteredItems.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('categories')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            activeTab === 'categories'
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <FaFolder className="w-3.5 h-3.5" />
          <span>Kategori Barang ({categoriesHook.filteredCategories.length})</span>
        </button>
      </div>

      {/* Tab 1: Katalog Barang */}
      {activeTab === 'items' && (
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
                <option value="">Semua Kategori ({categoriesHook.categories.length})</option>
                {categoriesHook.categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name} ({cat.item_count ?? 0})
                  </option>
                ))}
              </select>
            </div>

            {/* Search Input */}
            <div className="relative flex-1 max-w-xs">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama barang atau satuan..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          </div>

          <DataTable<MasterItem>
            data={filteredItems}
            columns={itemColumns}
            isLoading={isItemsLoading}
            searchable={false}
            emptyTitle={searchQuery || selectedCategoryFilter ? 'Data Tidak Ditemukan' : 'Belum Ada Barang'}
            emptyDescription={
              searchQuery || selectedCategoryFilter
                ? 'Tidak ada barang yang cocok dengan filter pencarian.'
                : 'Belum ada barang di katalog. Klik Tambah Barang untuk menambahkan data baru.'
            }
          />
        </div>
      )}

      {/* Tab 2: Kategori Barang */}
      {activeTab === 'categories' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
            {/* Search Input Kategori */}
            <div className="relative flex-1 max-w-sm">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
              <input
                type="text"
                value={categoriesHook.searchQuery}
                onChange={(e) => categoriesHook.setSearchQuery(e.target.value)}
                placeholder="Cari nama kategori barang..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          </div>

          <DataTable<ItemCategoryItem>
            data={categoriesHook.filteredCategories}
            columns={categoryColumns}
            isLoading={categoriesHook.isLoading}
            searchable={false}
            emptyTitle={categoriesHook.searchQuery ? 'Data Tidak Ditemukan' : 'Belum Ada Kategori'}
            emptyDescription={
              categoriesHook.searchQuery
                ? 'Tidak ada kategori yang cocok dengan pencarian.'
                : 'Belum ada kategori barang. Klik Tambah Kategori Baru untuk memulai.'
            }
          />
        </div>
      )}

      {/* Modals Container */}
      <ItemFormModal
        isOpen={isItemFormModalOpen}
        onClose={() => {
          setIsItemFormModalOpen(false);
        }}
        onSubmit={handleItemSubmit}
        itemToEdit={itemToEdit}
        categories={categoriesHook.categories}
        onOpenCreateCategory={() => {
          setIsItemFormModalOpen(false);
          categoriesHook.handleOpenCreateCategory();
        }}
        isLoading={isSubmittingItem}
      />

      <CategoryFormModal
        isOpen={categoriesHook.isFormModalOpen}
        onClose={() => {
          categoriesHook.setIsFormModalOpen(false);
        }}
        onSubmit={handleCategorySubmitWithToast}
        categoryToEdit={categoriesHook.categoryToEdit}
        isLoading={categoriesHook.isSubmitting}
      />

      <DeleteItemModal
        isOpen={isItemDeleteModalOpen}
        onClose={() => {
          setIsItemDeleteModalOpen(false);
        }}
        onConfirm={handleItemDelete}
        item={itemToDelete}
        isLoading={isDeletingItem}
      />

      <DeleteCategoryModal
        isOpen={categoriesHook.isDeleteModalOpen}
        onClose={() => {
          categoriesHook.setIsDeleteModalOpen(false);
        }}
        onConfirm={handleCategoryDeleteWithToast}
        category={categoriesHook.categoryToDelete}
        isLoading={categoriesHook.isDeleting}
      />

      <StockCardDrawer
        isOpen={isStockCardDrawerOpen}
        itemId={stockCardItemId}
        onClose={() => {
          setIsStockCardDrawerOpen(false);
          setStockCardItemId(null);
        }}
      />
    </div>
  );
};
