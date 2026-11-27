'use client';

import React from 'react';
import { FaMoneyBillWave, FaPercent, FaFileInvoiceDollar, FaHourglassHalf } from 'react-icons/fa';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { TaxCurrentPeriod, TaxSettings } from '../types';

interface TaxSummaryCardsProps {
  currentPeriod: TaxCurrentPeriod;
  settings: TaxSettings;
  isLoading?: boolean;
}

export const TaxSummaryCards: React.FC<TaxSummaryCardsProps> = ({
  currentPeriod,
  settings,
  isLoading = false,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Omzet Bruto Realized"
        value={`Rp ${currentPeriod.total_revenue?.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        icon={<FaMoneyBillWave className="w-5 h-5 text-emerald-400" />}
        subtext={`Dari ${currentPeriod.realized_sales_count} transaksi panen`}
        loading={isLoading}
      />

      <StatCard
        title="Tarif Pajak Aktif"
        value={`${currentPeriod.tax_rate_percent}%`}
        icon={<FaPercent className="w-5 h-5 text-indigo-400" />}
        subtext={settings.scheme_name}
        loading={isLoading}
      />

      <StatCard
        title="Estimasi Tagihan Pajak"
        value={`Rp ${currentPeriod.estimated_tax_amount?.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        icon={<FaFileInvoiceDollar className="w-5 h-5 text-rose-400" />}
        subtext={`Berdasarkan tarif ${currentPeriod.tax_rate_percent}% omzet bruto`}
        loading={isLoading}
      />

      <StatCard
        title="Status Pelunasan"
        value={currentPeriod.status === 'Paid' ? 'Lunas (Paid)' : 'Belum Lunas'}
        icon={<FaHourglassHalf className="w-5 h-5 text-amber-400" />}
        subtext={
          currentPeriod.status === 'Paid'
            ? `Disetor pada ${currentPeriod.payment_date ? new Date(currentPeriod.payment_date).toLocaleDateString('id-ID') : '-'}`
            : `Jatuh tempo: ${currentPeriod.deadline_date}`
        }
        loading={isLoading}
      />
    </div>
  );
};
