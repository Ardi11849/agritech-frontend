// agritech-frontend/src/modules/reports/summary/views/SummaryReportView.tsx
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { SummaryStatCards } from '../components/SummaryStatCards';
import { SummaryFilterBar } from '../components/SummaryFilterBar';
import { CashflowLedgerTable } from '../components/CashflowLedgerTable';
import { ExportCsvButton } from '../components/ExportCsvButton';
import { PrintLedgerTemplate } from '../components/PrintLedgerTemplate';
import { useCashflowSummary } from '../hooks/useCashflowSummary';
import { FaPrint, FaShieldAlt, FaSync, FaBrain } from 'react-icons/fa';

export const SummaryReportView: React.FC = () => {
  const router = useRouter();
  const { data, isLoading, error, refetch, filters } = useCashflowSummary();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* HEADER UTAMA */}
      <div className="print:hidden">
        <PageHeader
          title="Laporan Arus Kas & Buku Besar Keuangan"
          description="Rekapitulasi terpadu kas masuk penjualan hasil panen dan kas keluar belanja sarana produksi kebun"
          actions={[
            {
              label: 'Audit Transaksi',
              icon: <FaShieldAlt className="w-3.5 h-3.5 text-cyan-400" />,
              onClick: () => router.push('/reports/audit?module=PURCHASES,SALES'),
              variant: 'secondary',
            },
            {
              label: 'AI Health Audit',
              icon: <FaBrain className="w-3.5 h-3.5 text-indigo-400" />,
              onClick: () => router.push('/reports/ai-audit'),
              variant: 'secondary',
            },
            {
              label: 'Cetak Laporan',
              icon: <FaPrint className="w-3.5 h-3.5 text-amber-400" />,
              onClick: handlePrint,
              variant: 'secondary',
            },
            {
              label: isRefreshing ? 'Menyegarkan...' : 'Segarkan Data',
              icon: <FaSync className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />,
              onClick: handleRefresh,
              variant: 'primary',
              loading: isRefreshing,
            },
          ]}
        />
      </div>

      {/* ERROR ALERT */}
      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs flex items-center justify-between print:hidden">
          <span>{error}</span>
          <button
            onClick={handleRefresh}
            className="underline font-semibold hover:text-rose-300"
          >
            Coba lagi
          </button>
        </div>
      )}

      {/* FILTER BAR & EXPORT CSV ROW */}
      <div className="print:hidden space-y-4">
        <div className="flex justify-end">
          <ExportCsvButton
            entries={data?.entries ?? []}
            kpi={data?.kpi}
            startDate={filters.startDate}
            endDate={filters.endDate}
          />
        </div>

        <SummaryFilterBar
          startDate={filters.startDate}
          setStartDate={filters.setStartDate}
          endDate={filters.endDate}
          setEndDate={filters.setEndDate}
          locationId={filters.locationId}
          setLocationId={filters.setLocationId}
          typeFilter={filters.typeFilter}
          setTypeFilter={filters.setTypeFilter}
          realizedOnly={filters.realizedOnly}
          setRealizedOnly={filters.setRealizedOnly}
          onReset={filters.handleResetFilters}
        />
      </div>

      {/* STAT CARDS (4 KARTU) */}
      <div className="print:hidden">
        <SummaryStatCards kpi={data?.kpi} isLoading={isLoading} />
      </div>

      {/* TABEL BUKU BESAR */}
      <div className="print:hidden">
        <CashflowLedgerTable entries={data?.entries ?? []} isLoading={isLoading} />
      </div>

      {/* TEMPLATE PRINT-FRIENDLY (@media print) */}
      <PrintLedgerTemplate
        entries={data?.entries ?? []}
        kpi={data?.kpi}
        startDate={filters.startDate}
        endDate={filters.endDate}
      />
    </div>
  );
};
