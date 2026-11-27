// agritech-frontend/src/modules/reports/audit/views/AuditTrailView.tsx
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { AuditFilterBar } from '../components/AuditFilterBar';
import { AuditLogTable } from '../components/AuditLogTable';
import { useAuditLogs } from '../hooks/useAuditLogs';
import { AuditAction } from '../../types';
import { FaSync, FaFileInvoiceDollar, FaBrain } from 'react-icons/fa';

interface AuditTrailViewProps {
  initialModule?: string;
  initialAction?: AuditAction;
  initialUsername?: string;
}

export const AuditTrailView: React.FC<AuditTrailViewProps> = ({
  initialModule,
  initialAction,
  initialUsername,
}) => {
  const router = useRouter();
  const { items, isLoading, error, refetch, filters } = useAuditLogs({
    module: initialModule,
    action: initialAction,
    username: initialUsername,
  });
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  };

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <PageHeader
        title="Jejak Audit Aktivitas Sistem"
        description="Pencatatan akuntabilitas perubahan data, mutasi transaksi, dan akses pengguna secara transparan & immutable"
        actions={[
          {
            label: 'Buku Besar Kas',
            icon: <FaFileInvoiceDollar className="w-3.5 h-3.5 text-emerald-400" />,
            onClick: () => router.push('/reports/summary'),
            variant: 'secondary',
          },
          {
            label: 'AI Anomaly Scan',
            icon: <FaBrain className="w-3.5 h-3.5 text-indigo-400" />,
            onClick: () => router.push('/reports/ai-audit'),
            variant: 'secondary',
          },
          {
            label: isRefreshing ? 'Menyegarkan...' : 'Muat Ulang Log',
            icon: <FaSync className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />,
            onClick: handleRefresh,
            variant: 'primary',
            loading: isRefreshing,
          },
        ]}
      />

      {/* ERROR ALERT */}
      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs flex items-center justify-between">
          <span>{error}</span>
          <button
            onClick={handleRefresh}
            className="underline font-semibold hover:text-rose-300"
          >
            Coba lagi
          </button>
        </div>
      )}

      {/* FILTER BAR */}
      <AuditFilterBar
        module={filters.module}
        setModule={filters.setModule}
        action={filters.action}
        setAction={filters.setAction}
        username={filters.username}
        setUsername={filters.setUsername}
        search={filters.search}
        setSearch={filters.setSearch}
        startDate={filters.startDate}
        setStartDate={filters.setStartDate}
        endDate={filters.endDate}
        setEndDate={filters.setEndDate}
        onReset={filters.handleResetFilters}
      />

      {/* TABEL LOG AUDIT */}
      <AuditLogTable items={items} isLoading={isLoading} />
    </div>
  );
};
