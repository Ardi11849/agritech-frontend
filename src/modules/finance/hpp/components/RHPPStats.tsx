'use client';

import React from 'react';
import {
  FaCalculator,
  FaBalanceScale,
  FaHandHoldingUsd,
  FaPercentage,
  FaWeightHanging,
  FaTag,
} from 'react-icons/fa';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { HppSessionItem } from '../types';

interface RHPPStatsProps {
  summary: HppSessionItem;
  isLoading?: boolean;
}

export const RHPPStats: React.FC<RHPPStatsProps> = ({ summary, isLoading = false }) => {
  const isProfit = summary.net_profit >= 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      <StatCard
        title="Total HPP Sesi"
        value={`Rp ${summary.total_hpp.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        icon={<FaCalculator className="w-5 h-5 text-rose-400" />}
        subtext={`Direct: Rp ${summary.direct_costs.toLocaleString('id-ID')} + Prorata: Rp ${summary.allocated_costs.toLocaleString('id-ID')}`}
        loading={isLoading}
      />

      <StatCard
        title="Biaya Pokok / Kg"
        value={`Rp ${summary.cost_per_kg.toLocaleString('id-ID', { maximumFractionDigits: 0 })}/Kg`}
        icon={<FaTag className="w-5 h-5 text-amber-400" />}
        subtext={`Yield Panen: ${summary.effective_yield_kg.toLocaleString('id-ID')} Kg`}
        loading={isLoading}
      />

      <StatCard
        title="Harga Jual Bersih / Kg"
        value={`Rp ${summary.net_revenue_per_kg.toLocaleString('id-ID', { maximumFractionDigits: 0 })}/Kg`}
        icon={<FaWeightHanging className="w-5 h-5 text-teal-400" />}
        subtext={`Omzet Bersih: Rp ${summary.net_revenue.toLocaleString('id-ID')}`}
        loading={isLoading}
      />

      <StatCard
        title="Margin Laba / Kg"
        value={`${isProfit ? '+' : ''}Rp ${summary.profit_per_kg.toLocaleString('id-ID', { maximumFractionDigits: 0 })}/Kg`}
        icon={<FaBalanceScale className={`w-5 h-5 ${isProfit ? 'text-emerald-400' : 'text-rose-400'}`} />}
        subtext="Selisih Harga Jual vs HPP/Kg"
        loading={isLoading}
      />

      <StatCard
        title="Laba / Rugi Bersih"
        value={`${isProfit ? '+' : ''}Rp ${summary.net_profit.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        icon={<FaHandHoldingUsd className={`w-5 h-5 ${isProfit ? 'text-emerald-400' : 'text-rose-400'}`} />}
        subtext={isProfit ? 'Sesi Tanam Profit' : 'Sesi Tanam Mengalami Rugi'}
        loading={isLoading}
      />

      <StatCard
        title="Margin Profit %"
        value={`${summary.profit_margin_percent}%`}
        icon={<FaPercentage className="w-5 h-5 text-indigo-400" />}
        subtext={`Efisiensi Mortalitas: ${summary.waste_percentage}%`}
        loading={isLoading}
      />
    </div>
  );
};
