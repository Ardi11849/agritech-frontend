'use client';

import React from 'react';
import {
  LuWallet,
  LuTrendingUp,
  LuCircleAlert,
  LuBoxes,
  LuSprout,
  LuActivity,
  LuMapPin,
  LuShieldCheck,
} from 'react-icons/lu';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { FinanceStats, FarmHealthStats } from '../types';

interface ExecutiveStatGridProps {
  financeStats: FinanceStats;
  warehouseValuation: number;
  activeSessionsCount: number;
  totalPlants: number;
  activeLocationsCount: number;
  farmHealthStats: FarmHealthStats;
  isLoading: boolean;
}

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const ExecutiveStatGrid: React.FC<ExecutiveStatGridProps> = ({
  financeStats,
  warehouseValuation,
  activeSessionsCount,
  totalPlants,
  activeLocationsCount,
  farmHealthStats,
  isLoading,
}) => {
  return (
    <div className="space-y-4">
      {/* Baris 1: KPI Finansial Utama */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Ringkasan Keuangan & Arus Kas
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Saldo Kas Bersih"
            value={formatCurrency(financeStats.cashBalance)}
            icon={<LuWallet className="w-5 h-5" />}
            subtext="Arus Kas Bersih (Inflow - Outflow)"
            status={financeStats.cashBalance < 0 ? 'danger' : 'optimal'}
            loading={isLoading}
          />
          <StatCard
            title="Omzet Terealisasi"
            value={formatCurrency(financeStats.totalRealizedRevenue)}
            icon={<LuTrendingUp className="w-5 h-5 text-emerald-400" />}
            subtext="Total Penjualan Realized Selesai"
            status="optimal"
            loading={isLoading}
          />
          <StatCard
            title="Piutang Penjualan"
            value={formatCurrency(financeStats.totalReceivables)}
            icon={<LuCircleAlert className="w-5 h-5 text-amber-400" />}
            subtext={`${financeStats.receivablesCount} Invoice Belum Lunas`}
            status={financeStats.totalReceivables > 0 ? 'warning' : 'optimal'}
            loading={isLoading}
          />
          <StatCard
            title="Valuasi Aset Gudang"
            value={formatCurrency(warehouseValuation)}
            icon={<LuBoxes className="w-5 h-5 text-indigo-400" />}
            subtext="Total Nilai Inventaris Stok Aktif"
            status="info"
            loading={isLoading}
          />
        </div>
      </div>

      {/* Baris 2: KPI Operasional & Tata Kelola Kebun */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-teal-400" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Produksi Kebun & AI Health
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Sesi Tanam Aktif"
            value={`${activeSessionsCount} Batch`}
            icon={<LuSprout className="w-5 h-5 text-teal-400" />}
            subtext="Batch Sedang Dalam Fase Tanam"
            status="optimal"
            loading={isLoading}
          />
          <StatCard
            title="Populasi Bibit Tanaman"
            value={`${totalPlants.toLocaleString('id-ID')} Lubang`}
            icon={<LuActivity className="w-5 h-5 text-cyan-400" />}
            subtext="Total Lubang Tanam Terisi"
            status="info"
            loading={isLoading}
          />
          <StatCard
            title="Unit Lahan Aktif"
            value={`${activeLocationsCount} Lokasi`}
            icon={<LuMapPin className="w-5 h-5 text-blue-400" />}
            subtext="Greenhouse & Meja Operasional"
            status="optimal"
            loading={isLoading}
          />
          <StatCard
            title="Skor AI Audit Kebun"
            value={`${farmHealthStats.ai_health_score}%`}
            icon={<LuShieldCheck className="w-5 h-5 text-emerald-400" />}
            subtext={`${farmHealthStats.critical_anomalies} Kritis • ${farmHealthStats.warning_anomalies} Peringatan`}
            status={
              farmHealthStats.ai_health_score >= 80
                ? 'optimal'
                : farmHealthStats.ai_health_score >= 60
                ? 'warning'
                : 'danger'
            }
            loading={isLoading}
          />
        </div>
      </div>
    </div>
  );
};
