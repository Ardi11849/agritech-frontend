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

const formatIdr = (amount: number): string =>
  `Rp ${(Number(amount) || 0).toLocaleString('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const TaxSummaryCards: React.FC<TaxSummaryCardsProps> = ({
  currentPeriod,
  settings,
  isLoading = false,
}) => {
  const isIndividual = currentPeriod.taxpayer_type === 'Individual';
  const showDppSubtext =
    isIndividual &&
    (Number(currentPeriod.taxable_revenue) || 0) < (Number(currentPeriod.total_revenue) || 0);

  const estimatedTaxSubtext = showDppSubtext
    ? `Dasar kena pajak (DPP): ${formatIdr(currentPeriod.taxable_revenue)}`
    : isIndividual && currentPeriod.alert_status === 'EXEMPT'
    ? `Dasar kena pajak (DPP): ${formatIdr(currentPeriod.taxable_revenue)}`
    : `Berdasarkan tarif ${currentPeriod.tax_rate_percent}% omzet bruto`;

  const statusValue =
    currentPeriod.status === 'Paid'
      ? 'Lunas (Paid)'
      : currentPeriod.alert_status === 'EXEMPT'
      ? 'Bebas Pajak (Exempt)'
      : (Number(currentPeriod.estimated_tax_amount) || 0) <= 0
      ? 'Nihil (Rp 0)'
      : 'Belum Lunas';

  const statusSubtext =
    currentPeriod.status === 'Paid'
      ? `Disetor pada ${
          currentPeriod.payment_date
            ? new Date(currentPeriod.payment_date).toLocaleDateString('id-ID')
            : '-'
        }`
      : currentPeriod.alert_status === 'EXEMPT'
      ? 'Di bawah batas omzet tahunan WP OP'
      : (Number(currentPeriod.estimated_tax_amount) || 0) <= 0
      ? 'Tidak ada tagihan pajak periode ini'
      : `Jatuh tempo: ${currentPeriod.deadline_date}`;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Omzet Bruto Realized"
        value={formatIdr(currentPeriod.total_revenue)}
        icon={<FaMoneyBillWave className="w-5 h-5 text-emerald-400" />}
        subtext={`Dari ${currentPeriod.realized_sales_count} transaksi panen`}
        loading={isLoading}
      />

      <StatCard
        title="Tarif Pajak Aktif"
        value={`${currentPeriod.tax_rate_percent}%`}
        icon={<FaPercent className="w-5 h-5 text-indigo-400" />}
        subtext={`${isIndividual ? 'WP Orang Pribadi' : 'WP Badan Usaha'} • ${settings.scheme_name}`}
        loading={isLoading}
      />

      <StatCard
        title="Estimasi Tagihan Pajak"
        value={formatIdr(currentPeriod.estimated_tax_amount)}
        icon={
          <FaFileInvoiceDollar
            className={`w-5 h-5 ${
              currentPeriod.alert_status === 'EXEMPT' ? 'text-teal-400' : 'text-rose-400'
            }`}
          />
        }
        subtext={estimatedTaxSubtext}
        loading={isLoading}
      />

      <StatCard
        title="Status Pelunasan"
        value={statusValue}
        icon={
          <FaHourglassHalf
            className={`w-5 h-5 ${
              currentPeriod.alert_status === 'EXEMPT'
                ? 'text-teal-400'
                : currentPeriod.status === 'Paid'
                ? 'text-emerald-400'
                : 'text-amber-400'
            }`}
          />
        }
        subtext={statusSubtext}
        loading={isLoading}
      />
    </div>
  );
};
