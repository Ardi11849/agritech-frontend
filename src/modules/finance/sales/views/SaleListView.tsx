'use client';

import React from 'react';
import {
  FaPlus,
  FaSearch,
  FaSyncAlt,
  FaMoneyBillWave,
  FaClock,
  FaWeightHanging,
  FaTruck,
} from 'react-icons/fa';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { useSales } from '../hooks/useSales';
import { SaleTable } from '../components/SaleTable';
import { SaleDetailModal } from '../components/SaleDetailModal';
import { SaleFormModal } from '../components/SaleFormModal';
import { SaleDeleteModal } from '../components/SaleDeleteModal';
import { SALE_STATUSES, PAYMENT_STATUSES, SaleStatus, PaymentStatus } from '../types';

export const SaleListView: React.FC = () => {
  const {
    sales,
    kpi,
    isLoading,
    error,
    statusFilter,
    setStatusFilter,
    paymentFilter,
    setPaymentFilter,
    sessionFilter,
    setSessionFilter,
    searchQuery,
    setSearchQuery,
    handleResetFilters,
    customers,
    sessions,
    locations,
    isFormOpen,
    editingSale,
    handleOpenCreate,
    handleOpenEdit,
    handleCloseForm,
    handleSaveSale,
    detailSale,
    setDetailSale,
    deletingSale,
    setDeletingSale,
    handleDeleteSale,
    handleMarkAsRealized,
    handleMarkAsPaid,
    isSubmitting,
  } = useSales();

  const unpaidCount = sales.filter((s) => s.payment_status === 'Piutang').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title="Penjualan Hasil Panen & Piutang"
        description="Pencatatan transaksi penjualan panen, monitoring piutang dagang, dan subsidi ongkir"
        actions={[
          {
            label: 'Catat Penjualan Panen',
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
          title="Omzet Realized"
          value={`Rp ${kpi.total_realized_revenue?.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          icon={<FaMoneyBillWave className="w-5 h-5 text-emerald-400" />}
          subtext="Total penjualan terealisasi"
          loading={isLoading}
        />
        <StatCard
          title="Total Piutang Dagang"
          value={`Rp ${kpi.total_receivable_amount?.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          icon={<FaClock className="w-5 h-5 text-amber-400" />}
          subtext={`${unpaidCount} faktur belum lunas${kpi.order_pipeline_count > 0 ? ` (${kpi.order_pipeline_count} order)` : ''}`}
          loading={isLoading}
        />
        <StatCard
          title="Total Volume Terjual"
          value={`${kpi.total_sold_kg?.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Kg`}
          icon={<FaWeightHanging className="w-5 h-5 text-teal-400" />}
          subtext={
            kpi.total_sold_kg > 0
              ? `Rerata Rp ${(kpi.total_realized_revenue / kpi.total_sold_kg).toLocaleString('id-ID', { maximumFractionDigits: 0 })}/Kg`
              : 'Belum ada volume'
          }
          loading={isLoading}
        />
        <StatCard
          title="Total Subsidi Ongkir"
          value={`Rp ${kpi.total_shipping_subsidy?.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          icon={<FaTruck className="w-5 h-5 text-rose-400" />}
          subtext="Beban ongkir ditanggung penjual"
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
              placeholder="Cari no SLS-..., pelanggan, atau sesi..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all"
            />
          </div>

          {/* Filter Status */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as SaleStatus | 'Semua')}
            className="px-3 py-2 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
          >
            <option value="Semua">Semua Status Transaksi</option>
            {SALE_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st === 'Realized' ? '✓ Realized' : '⏳ Order'}
              </option>
            ))}
          </select>

          {/* Filter Pembayaran */}
          <select
            value={paymentFilter}
            onChange={(e) => setPaymentFilter(e.target.value as PaymentStatus | 'Semua')}
            className="px-3 py-2 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
          >
            <option value="Semua">Semua Status Bayar</option>
            {PAYMENT_STATUSES.map((ps) => (
              <option key={ps} value={ps}>
                {ps === 'Lunas' ? '✓ Lunas' : '⏳ Piutang'}
              </option>
            ))}
          </select>

          {/* Filter Sesi Tanam */}
          <select
            value={sessionFilter}
            onChange={(e) => setSessionFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer max-w-[200px]"
          >
            <option value="Semua">Semua Sesi Tanam</option>
            {sessions.map((sess) => (
              <option key={sess.id} value={sess.id}>
                {sess.session_name}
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
      <SaleTable
        sales={sales}
        isLoading={isLoading}
        onViewDetail={(item) => setDetailSale(item)}
        onEdit={(item) => handleOpenEdit(item)}
        onDelete={(item) => setDeletingSale(item)}
        onMarkAsRealized={handleMarkAsRealized}
        onMarkAsPaid={handleMarkAsPaid}
      />

      {/* Modals */}
      <SaleDetailModal
        sale={detailSale}
        onClose={() => setDetailSale(null)}
      />

      <SaleFormModal
        isOpen={isFormOpen}
        editingSale={editingSale}
        customers={customers}
        sessions={sessions}
        locations={locations}
        onClose={handleCloseForm}
        onSave={handleSaveSale}
        isSubmitting={isSubmitting}
      />

      <SaleDeleteModal
        sale={deletingSale}
        onClose={() => setDeletingSale(null)}
        onConfirm={handleDeleteSale}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};
