'use client';

import React from 'react';
import {
  FaCalculator,
  FaMoneyBillWave,
  FaCoins,
  FaPercentage,
  FaSearch,
  FaSync,
} from 'react-icons/fa';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { useHppList } from '../hooks/useHppList';
import { HppSessionTable } from '../components/HppSessionTable';

export const HppListView: React.FC = () => {
  const {
    items,
    kpi,
    locations,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    filterLocation,
    setFilterLocation,
    filterStatus,
    setFilterStatus,
    handleResetFilters,
    refreshHppData,
  } = useHppList();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Analisa HPP & Profitabilitas Sesi"
        description="Evaluasi realisasi harga pokok produksi, alokasi prorata lubang tanam, dan unit economics per kilogram panen"
        actions={[
          {
            label: 'Segarkan Data',
            icon: <FaSync className="w-3.5 h-3.5" />,
            onClick: refreshHppData,
            variant: 'secondary',
          },
        ]}
      />

      {/* Error Alert */}
      {error && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center justify-between">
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
          title="Total Akumulasi HPP"
          value={`Rp ${kpi.total_cumulative_hpp?.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          icon={<FaCalculator className="w-5 h-5 text-rose-400" />}
          subtext="Biaya Langsung & Alokasi Prorata"
          loading={isLoading}
        />
        <StatCard
          title="Total Omzet Realisasi"
          value={`Rp ${kpi.total_cumulative_revenue?.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          icon={<FaMoneyBillWave className="w-5 h-5 text-emerald-400" />}
          subtext="Dari seluruh transaksi Realized"
          loading={isLoading}
        />
        <StatCard
          title="Total Laba Bersih Agregat"
          value={`Rp ${kpi.total_cumulative_net_profit?.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          icon={<FaCoins className="w-5 h-5 text-teal-400" />}
          subtext={`${kpi.profitable_sessions_count} Sesi Untung, ${kpi.loss_sessions_count} Sesi Rugi`}
          loading={isLoading}
        />
        <StatCard
          title="Rata-rata Margin Profit"
          value={`${kpi.average_profit_margin_percent}%`}
          icon={<FaPercentage className="w-5 h-5 text-amber-400" />}
          subtext="Margin operasional sesi panen"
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
              placeholder="Cari sesi, varietas, atau lokasi..."
              className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          {/* Filter Lokasi */}
          <select
            value={filterLocation}
            onChange={(e) => setFilterLocation(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
          >
            <option value="">Semua Lokasi Kebun</option>
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name}
              </option>
            ))}
          </select>

          {/* Filter Status */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as '' | 'Active' | 'Completed')}
            className="px-3.5 py-2 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
          >
            <option value="">Semua Status Sesi</option>
            <option value="Active">Sesi Aktif</option>
            <option value="Completed">Sesi Selesai</option>
          </select>
        </div>

        {(searchQuery || filterLocation || filterStatus) && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="text-xs text-slate-400 hover:text-white px-3 py-2 rounded-xl border border-slate-800 hover:bg-slate-800/50 transition-colors cursor-pointer"
          >
            Reset Filter
          </button>
        )}
      </div>

      {/* Main Table */}
      <HppSessionTable items={items} isLoading={isLoading} />
    </div>
  );
};
