'use client';

import React from 'react';
import {
  FaPlus,
  FaSearch,
  FaSyncAlt,
  FaShoppingBag,
  FaBullseye,
  FaLayerGroup,
  FaFileInvoiceDollar,
} from 'react-icons/fa';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { usePurchases } from '../hooks/usePurchases';
import { PurchaseTable } from '../components/PurchaseTable';
import { PurchaseDetailModal } from '../components/PurchaseDetailModal';
import { PurchaseFormModal } from '../components/PurchaseFormModal';
import { PurchaseDeleteModal } from '../components/PurchaseDeleteModal';
import { ALLOCATION_TYPES, AllocationType } from '../types';

export const PurchaseListView: React.FC = () => {
  const {
    purchases,
    kpi,
    isLoading,
    error,
    locationFilter,
    setLocationFilter,
    supplierFilter,
    setSupplierFilter,
    allocationFilter,
    setAllocationFilter,
    searchQuery,
    setSearchQuery,
    handleResetFilters,
    locations,
    suppliers,
    items,
    sessions,
    isFormOpen,
    handleOpenCreate,
    handleCloseForm,
    handleSavePurchase,
    detailPurchase,
    setDetailPurchase,
    deletingPurchase,
    setDeletingPurchase,
    handleDeletePurchase,
    isSubmitting,
  } = usePurchases();

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title="Pembelian & Pengadaan Sarana"
        description="Pencatatan nota pembelian barang sarana produksi, alokasi biaya HPP ke sesi tanam, dan auto-sync stok gudang"
        actions={[
          {
            label: 'Buat Nota Pembelian',
            icon: <FaPlus className="w-3.5 h-3.5" />,
            onClick: handleOpenCreate,
            variant: 'primary',
          },
        ]}
      />

      {/* Error Alert */}
      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={handleResetFilters}
            className="underline hover:text-white cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      )}

      {/* 4 x StatCard Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Belanja Pengadaan"
          value={`Rp ${kpi.total_spend_amount?.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          icon={<FaShoppingBag className="w-5 h-5 text-rose-400" />}
          subtext="Akumulasi nota pengadaan"
          loading={isLoading}
        />
        <StatCard
          title="Biaya Langsung Sesi"
          value={`Rp ${kpi.direct_cost_total?.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          icon={<FaBullseye className="w-5 h-5 text-emerald-400" />}
          subtext="Alokasi Direct ke sesi tanam"
          loading={isLoading}
        />
        <StatCard
          title="Biaya Bersama & Aset"
          value={`Rp ${kpi.shared_and_asset_cost_total?.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          icon={<FaLayerGroup className="w-5 h-5 text-indigo-400" />}
          subtext="Shared & Asset teramortisasi"
          loading={isLoading}
        />
        <StatCard
          title="Total Transaksi Nota"
          value={`${kpi.total_purchases_count} Nota`}
          icon={<FaFileInvoiceDollar className="w-5 h-5 text-sky-400" />}
          subtext={
            kpi.total_purchases_count > 0
              ? `Rerata Rp ${(kpi.total_spend_amount / kpi.total_purchases_count).toLocaleString('id-ID', { maximumFractionDigits: 0 })}/nota`
              : 'Belum ada transaksi'
          }
          loading={isLoading}
        />
      </div>

      {/* Filter Bar */}
      <div className="bg-[#141A28] border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between shadow-xs">
        <div className="flex-1 flex flex-col md:flex-row gap-3 items-stretch md:items-center flex-wrap">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[220px]">
            <FaSearch className="w-3.5 h-3.5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari no nota PRC-..., pemasok, atau item..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all"
            />
          </div>

          {/* Filter Lokasi */}
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
          >
            <option value="Semua">Semua Lokasi Kebun</option>
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name}
              </option>
            ))}
          </select>

          {/* Filter Pemasok */}
          <select
            value={supplierFilter}
            onChange={(e) => setSupplierFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
          >
            <option value="Semua">Semua Pemasok</option>
            {suppliers.map((sup) => (
              <option key={sup.id} value={sup.id}>
                {sup.name}
              </option>
            ))}
          </select>

          {/* Filter Tipe Alokasi */}
          <select
            value={allocationFilter}
            onChange={(e) => setAllocationFilter(e.target.value as AllocationType | 'Semua')}
            className="px-3 py-2 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
          >
            <option value="Semua">Semua Alokasi HPP</option>
            {ALLOCATION_TYPES.map((t) => (
              <option key={t} value={t}>
                {t === 'Direct' ? '🎯 Direct Sesi' : t === 'Shared' ? '📦 Shared (Bersama)' : '🏛️ Asset Tetap'}
              </option>
            ))}
          </select>
        </div>

        {/* Reset Filter Button */}
        <button
          type="button"
          onClick={handleResetFilters}
          className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-800 bg-[#080D1A] hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs transition-colors cursor-pointer"
          title="Reset seluruh filter"
        >
          <FaSyncAlt className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Main Table */}
      <PurchaseTable
        purchases={purchases}
        isLoading={isLoading}
        onViewDetail={(item) => setDetailPurchase(item)}
        onDelete={(item) => setDeletingPurchase(item)}
      />

      {/* Modals */}
      <PurchaseDetailModal
        purchase={detailPurchase}
        onClose={() => setDetailPurchase(null)}
      />

      <PurchaseFormModal
        isOpen={isFormOpen}
        locations={locations}
        suppliers={suppliers}
        items={items}
        sessions={sessions}
        onClose={handleCloseForm}
        onSave={handleSavePurchase}
        isSubmitting={isSubmitting}
      />

      <PurchaseDeleteModal
        purchase={deletingPurchase}
        onClose={() => setDeletingPurchase(null)}
        onConfirm={handleDeletePurchase}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};
