'use client';

import React from 'react';
import Link from 'next/link';
import { FaArrowLeft, FaLock, FaSync } from 'react-icons/fa';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { useHppDetail } from '../hooks/useHppDetail';
import { RHPPStats } from '../components/RHPPStats';
import { RHPPFormulaCard } from '../components/RHPPFormulaCard';
import { RHPPVisuals } from '../components/RHPPVisuals';
import { RHPPCostBreakdown } from '../components/RHPPCostBreakdown';
import { RHPPSalesBreakdown } from '../components/RHPPSalesBreakdown';
import { RHPPSnapshotModal } from '../components/RHPPSnapshotModal';

interface RHPPDetailViewProps {
  sessionId: string;
}

export const RHPPDetailView: React.FC<RHPPDetailViewProps> = ({ sessionId }) => {
  const {
    report,
    isLoading,
    isSubmitting,
    error,
    isLockModalOpen,
    setIsLockModalOpen,
    handleLockSnapshot,
    refreshDetail,
  } = useHppDetail(sessionId);

  if (isLoading && !report) {
    return (
      <div className="flex flex-col items-center justify-center p-16 space-y-3">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
        <span className="text-xs text-slate-400">Menghitung Realisasi HPP Sesi...</span>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="p-8 text-center space-y-4">
        <div className="text-rose-400 text-sm font-semibold">
          {error || 'Laporan RHPP untuk sesi tanam ini tidak ditemukan.'}
        </div>
        <Link
          href="/finance/hpp"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 hover:text-white"
        >
          <FaArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Daftar Analisa HPP</span>
        </Link>
      </div>
    );
  }

  const { summary, snapshot, direct_purchase_items, allocated_purchase_items, realized_sales } =
    report;

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title={`Analisa RHPP: ${summary.session_name}`}
        description={`Evaluasi unit economics ${summary.plant_name} di ${summary.location_name} (${summary.total_holes} lubang tanam)`}
        actions={[
          {
            label: 'Segarkan',
            icon: <FaSync className="w-3.5 h-3.5" />,
            onClick: refreshDetail,
            variant: 'secondary',
          },
          summary.status === 'Completed' && !summary.is_snapshot_locked
            ? {
                label: 'Kunci Snapshot HPP',
                icon: <FaLock className="w-3.5 h-3.5" />,
                onClick: () => setIsLockModalOpen(true),
                variant: 'primary',
              }
            : undefined,
        ].filter(Boolean) as React.ComponentProps<typeof PageHeader>['actions']}
      />

      {/* Snapshot Lock Notice */}
      {summary.is_snapshot_locked && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FaLock className="w-4 h-4 text-emerald-400" />
            <span>
              Snapshot finansial sesi ini telah dikunci pada{' '}
              <strong className="text-white">
                {snapshot.locked_at ? new Date(snapshot.locked_at).toLocaleString('id-ID') : 'Tutup Buku'}
              </strong>
              {snapshot.locked_by ? ` oleh operator ${snapshot.locked_by}` : ''}. Angka HPP dibekukan untuk audit.
            </span>
          </div>
        </div>
      )}

      {/* Navigation Back */}
      <div>
        <Link
          href="/finance/hpp"
          className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors"
        >
          <FaArrowLeft className="w-3 h-3" />
          <span>Kembali ke Daftar Analisa HPP</span>
        </Link>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {/* RHPP Unit Economics Stats Cards */}
      <RHPPStats summary={summary} isLoading={isLoading} />

      {/* 3 Rumus Unit Economics Cards */}
      <RHPPFormulaCard summary={summary} />

      {/* Multi-segment Cost Composition Bar */}
      <RHPPVisuals summary={summary} />

      {/* Detailed Cost Breakdown Table (Direct vs Allocated) */}
      <RHPPCostBreakdown
        directItems={direct_purchase_items}
        allocatedItems={allocated_purchase_items}
      />

      {/* Detailed Sales Breakdown Table */}
      <RHPPSalesBreakdown sales={realized_sales} />

      {/* Snapshot Modal */}
      <RHPPSnapshotModal
        isOpen={isLockModalOpen}
        summary={summary}
        onClose={() => setIsLockModalOpen(false)}
        onConfirm={handleLockSnapshot}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};
