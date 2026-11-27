'use client';

import React from 'react';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { DataTable, ColumnDef } from '@/modules/core/components/ui/DataTable';
import { StockHealthBadge } from '../components/StockHealthBadge';
import { LowStockAlertBanner } from '../components/LowStockAlertBanner';
import { MovementFormModal } from '../components/MovementFormModal';
import { StockOpnameModal } from '../components/StockOpnameModal';
import { StockCardDrawer } from '../components/StockCardDrawer';
import { useInventory } from '../hooks/useInventory';
import { InventoryItem } from '../types';
import { formatDecimal } from '@/modules/core/utils';
import {
  FaBoxes,
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
  FaPlus,
  FaClipboardList,
  FaScroll,
  FaSearch,
  FaExchangeAlt,
} from 'react-icons/fa';

export const InventoryDashboardView = () => {
  const {
    items,
    kpi,
    categories,
    suppliers,
    customers,
    installations,
    isLoading,
    errorMessage,
    toastMessage,
    loadSummaryData,

    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    stockHealthFilter,
    setStockHealthFilter,
    isAlertDismissed,
    setIsAlertDismissed,
    handleFilterCritical,

    isMovementModalOpen,
    setIsMovementModalOpen,
    movementPreselectedItemId,
    isOpnameModalOpen,
    setIsOpnameModalOpen,
    opnameSelectedItem,
    isStockCardDrawerOpen,
    setIsStockCardDrawerOpen,
    stockCardItemId,
    setStockCardItemId,
    isSubmitting,

    handleOpenMovement,
    handleOpenOpname,
    handleOpenStockCard,
    handleMovementSubmit,
    handleStockOpnameSubmit,
  } = useInventory();

  const columns: ColumnDef<InventoryItem>[] = [
    {
      header: 'Barang & Kategori',
      accessorKey: 'name',
      cell: (item) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-400">
            <FaBoxes className="w-4 h-4" />
          </div>
          <div>
            <div className="font-semibold text-white tracking-wide text-xs">
              {item.name}
            </div>
            <div className="text-[11px] text-slate-400">
              {item.category_name}
            </div>
          </div>
        </div>
      ),
    },
    {
      header: 'Saldo Stok Saat Ini',
      cell: (item) => (
        <div className="text-xs">
          <span className="font-bold font-mono text-white text-sm">
            {formatDecimal(item.current_stock)}
          </span>{' '}
          <span className="text-[11px] font-mono text-slate-400">{item.default_unit}</span>
        </div>
      ),
    },
    {
      header: 'Ambang Batas Min',
      cell: (item) => (
        <div className="text-xs font-mono text-slate-300">
          <span>{formatDecimal(item.min_stock_level)}</span>{' '}
          <span className="text-[11px] text-slate-500">{item.default_unit}</span>
        </div>
      ),
    },
    {
      header: 'Status Kesehatan',
      cell: (item) => (
        <StockHealthBadge
          status={item.stock_health}
          onClick={() => handleOpenStockCard(item.id)}
          interactive
        />
      ),
    },
    {
      header: 'Harga Pokok Rata2',
      cell: (item) => (
        <div className="text-xs font-mono text-slate-300">
          Rp {formatDecimal(item.average_unit_cost)}
        </div>
      ),
    },
    {
      header: 'Total Nilai Valuasi',
      cell: (item) => (
        <div className="text-xs font-mono font-semibold text-emerald-400">
          Rp {formatDecimal(item.total_valuation_rp)}
        </div>
      ),
    },
    {
      header: 'Aksi Cepat',
      className: 'text-right',
      cell: (item) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => handleOpenMovement(item.id)}
            title="Catat Mutasi Barang Ini"
            className="p-1.5 rounded-lg text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 transition-colors cursor-pointer"
          >
            <FaExchangeAlt className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleOpenOpname(item)}
            title="Stok Opname Fisik"
            className="p-1.5 rounded-lg text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 transition-colors cursor-pointer"
          >
            <FaClipboardList className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleOpenStockCard(item.id)}
            title="Buka Kartu Stok"
            className="p-1.5 rounded-lg text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 transition-colors cursor-pointer"
          >
            <FaScroll className="w-3.5 h-3.5" />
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
            onClick={() => loadSummaryData()}
            className="text-xs underline hover:text-white cursor-pointer"
          >
            Muat Ulang
          </button>
        </div>
      )}

      {/* Header Halaman */}
      <PageHeader
        title="Inventori & Buku Besar Gudang"
        description="Monitoring posisi saldo stok riil, pencatatan mutasi transaksi, dan valuasi rata-rata moving average."
        breadcrumbItems={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Inventori & Gudang' },
        ]}
        actions={[
          {
            label: 'Stok Opname',
            icon: <FaClipboardList className="w-3.5 h-3.5" />,
            onClick: () => handleOpenOpname(),
            variant: 'secondary',
          },
          {
            label: 'Catat Mutasi Stok',
            icon: <FaPlus className="w-3.5 h-3.5" />,
            onClick: () => handleOpenMovement(),
            variant: 'primary',
          },
        ]}
      />

      {/* Low Stock Alert Banner */}
      {!isAlertDismissed && (
        <LowStockAlertBanner
          lowStockCount={kpi.low_stock_count}
          outOfStockCount={kpi.out_of_stock_count}
          onFilterCritical={handleFilterCritical}
          onDismiss={() => setIsAlertDismissed(true)}
        />
      )}

      {/* 4 StatCard Grid KPI Gudang */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Total SKU Barang"
          value={`${kpi.total_sku} SKU`}
          subtext="Terdaftar di katalog gudang"
          icon={<FaBoxes className="w-5 h-5 text-emerald-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Stok Aman"
          value={`${kpi.safe_count} Item`}
          subtext="Saldo di atas ambang minimum"
          status="optimal"
          icon={<FaCheckCircle className="w-5 h-5 text-emerald-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Stok Menipis"
          value={`${kpi.low_stock_count} Item`}
          subtext="Perlu jadwal pemesanan ulang"
          status="warning"
          icon={<FaExclamationTriangle className="w-5 h-5 text-amber-400" />}
          loading={isLoading}
        />
        <StatCard
          title="Stok Habis"
          value={`${kpi.out_of_stock_count} Item`}
          subtext="Saldo fisik 0 di gudang"
          status={kpi.out_of_stock_count > 0 ? 'danger' : 'optimal'}
          icon={<FaTimesCircle className="w-5 h-5 text-rose-400" />}
          loading={isLoading}
        />
      </div>

      {/* Filter Toolbar & Data Table Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            {/* Filter Dropdown Kategori */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-400">Kategori:</span>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-2.5 py-1.5 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
              >
                <option value="">Semua Kategori</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter Dropdown Status Stok */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-400">Status:</span>
              <select
                value={stockHealthFilter}
                onChange={(e) => setStockHealthFilter(e.target.value as typeof stockHealthFilter)}
                className="px-2.5 py-1.5 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
              >
                <option value="">Semua Status ({items.length})</option>
                <option value="SAFE">Stok Aman ({kpi.safe_count})</option>
                <option value="LOW_STOCK">Stok Menipis ({kpi.low_stock_count})</option>
                <option value="OUT_OF_STOCK">Stok Habis ({kpi.out_of_stock_count})</option>
              </select>
            </div>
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

        <DataTable<InventoryItem>
          data={items}
          columns={columns}
          isLoading={isLoading}
          searchable={false}
          emptyTitle={
            searchQuery || categoryFilter || stockHealthFilter
              ? 'Data Tidak Ditemukan'
              : 'Belum Ada Barang di Gudang'
          }
          emptyDescription={
            searchQuery || categoryFilter || stockHealthFilter
              ? 'Tidak ada barang yang cocok dengan filter pencarian.'
              : 'Mulai dengan mencatat mutasi barang masuk atau periksa katalog master barang.'
          }
        />
      </div>

      {/* Modals & Slide-over Drawer Container */}
      <MovementFormModal
        isOpen={isMovementModalOpen}
        onClose={() => setIsMovementModalOpen(false)}
        onSubmit={handleMovementSubmit}
        items={items}
        preselectedItemId={movementPreselectedItemId}
        suppliers={suppliers}
        installations={installations}
        customers={customers}
        isLoading={isSubmitting}
      />

      <StockOpnameModal
        isOpen={isOpnameModalOpen}
        onClose={() => setIsOpnameModalOpen(false)}
        onSubmit={handleStockOpnameSubmit}
        item={opnameSelectedItem}
        items={items}
        isLoading={isSubmitting}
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
