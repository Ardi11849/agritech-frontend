// agritech-frontend/src/modules/reports/summary/components/SummaryStatCards.tsx
'use client';

import React from 'react';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { FaArrowDown, FaArrowUp, FaWallet, FaPercentage } from 'react-icons/fa';
import { CashflowSummaryKpi } from '../../types';

interface SummaryStatCardsProps {
  kpi: CashflowSummaryKpi | undefined;
  isLoading?: boolean;
}

export const SummaryStatCards: React.FC<SummaryStatCardsProps> = ({ kpi, isLoading = false }) => {
  const formatRp = (val: number | undefined) => {
    if (val === undefined || isNaN(val)) return 'Rp 0,00';
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 2,
    }).format(val);
  };

  const netCashflow = kpi?.net_cashflow ?? 0;
  const isSurplus = netCashflow >= 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* 1. Total Pemasukan Bersih */}
      <StatCard
        title="Total Pemasukan Bersih"
        value={formatRp(kpi?.total_inflow)}
        icon={<FaArrowDown className="w-5 h-5 text-emerald-400" />}
        subtext={`${kpi?.inflow_count ?? 0} transaksi penjualan panen`}
        loading={isLoading}
      />

      {/* 2. Total Pengeluaran Kas */}
      <StatCard
        title="Total Pengeluaran Kas"
        value={formatRp(kpi?.total_outflow)}
        icon={<FaArrowUp className="w-5 h-5 text-rose-400" />}
        subtext={`${kpi?.outflow_count ?? 0} nota belanja sarana`}
        loading={isLoading}
      />

      {/* 3. Arus Kas Bersih (Net Cashflow) */}
      <StatCard
        title="Arus Kas Bersih (Net)"
        value={isSurplus ? `+${formatRp(netCashflow)}` : formatRp(netCashflow)}
        icon={<FaWallet className={`w-5 h-5 ${isSurplus ? 'text-cyan-400' : 'text-rose-400'}`} />}
        subtext={isSurplus ? 'Surplus Likuiditas Kas' : 'Defisit Likuiditas Kas'}
        status={isSurplus ? 'optimal' : 'danger'}
        loading={isLoading}
      />

      {/* 4. Margin Arus Kas */}
      <StatCard
        title="Margin Arus Kas"
        value={`${(kpi?.profit_margin_percent ?? 0).toFixed(2)}%`}
        icon={<FaPercentage className="w-5 h-5 text-amber-400" />}
        subtext="Rasio Net Cashflow terhadap Inflow"
        loading={isLoading}
      />
    </div>
  );
};
