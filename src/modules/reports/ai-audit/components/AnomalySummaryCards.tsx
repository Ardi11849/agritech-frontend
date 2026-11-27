// agritech-frontend/src/modules/reports/ai-audit/components/AnomalySummaryCards.tsx
'use client';

import React from 'react';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { FaExclamationCircle, FaExclamationTriangle, FaInfoCircle, FaMoneyBillWave } from 'react-icons/fa';
import { AiAuditStats } from '../../types';

interface AnomalySummaryCardsProps {
  stats: AiAuditStats | null;
  isLoading?: boolean;
}

export const AnomalySummaryCards: React.FC<AnomalySummaryCardsProps> = ({
  stats,
  isLoading = false,
}) => {
  const formatRp = (val: number | undefined) => {
    if (val === undefined || isNaN(val)) return 'Rp 0,00';
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 2,
    }).format(val);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* 1. Temuan Kritis (Critical) */}
      <StatCard
        title="Anomali Kritis"
        value={stats?.critical ?? 0}
        icon={<FaExclamationCircle className="w-5 h-5 text-rose-400" />}
        subtext="Jual rugi, stok habis, lonjakan biaya"
        status="danger"
        loading={isLoading}
      />

      {/* 2. Peringatan (Warning) */}
      <StatCard
        title="Peringatan Operasional"
        value={stats?.warning ?? 0}
        icon={<FaExclamationTriangle className="w-5 h-5 text-amber-400" />}
        subtext="Stok menipis, deviasi harga > 20%"
        status="warning"
        loading={isLoading}
      />

      {/* 3. Optimalisasi / Info */}
      <StatCard
        title="Rekomendasi Info"
        value={stats?.info ?? 0}
        icon={<FaInfoCircle className="w-5 h-5 text-sky-400" />}
        subtext="Stok tidak bergerak & saran efisiensi"
        status="info"
        loading={isLoading}
      />

      {/* 4. Estimasi Nilai Dampak Finansial (Rp) */}
      <StatCard
        title="Potensi Dampak Finansial"
        value={formatRp(stats?.total_impact_rp)}
        icon={<FaMoneyBillWave className="w-5 h-5 text-emerald-400" />}
        subtext="Total akumulasi risiko & efisiensi"
        loading={isLoading}
      />
    </div>
  );
};
