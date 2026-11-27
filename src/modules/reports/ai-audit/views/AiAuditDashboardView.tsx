// agritech-frontend/src/modules/reports/ai-audit/views/AiAuditDashboardView.tsx
'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { HealthScoreGauge } from '../components/HealthScoreGauge';
import { AnomalySummaryCards } from '../components/AnomalySummaryCards';
import { InsightFilterTabs } from '../components/InsightFilterTabs';
import { AuditInsightCard } from '../components/AuditInsightCard';
import { ScanTriggerHeader } from '../components/ScanTriggerHeader';
import { useAiAuditScan } from '../hooks/useAiAuditScan';
import { AnomalyCategory, AnomalySeverity } from '../../types';
import { FaFileInvoiceDollar, FaShieldAlt, FaSync, FaCheckCircle } from 'react-icons/fa';

export const AiAuditDashboardView: React.FC = () => {
  const router = useRouter();
  const {
    stats,
    insights,
    isLoading,
    isScanning,
    error,
    refetch,
    triggerScan,
  } = useAiAuditScan();

  const [selectedCategory, setSelectedCategory] = useState<AnomalyCategory | undefined>(undefined);
  const [selectedSeverity, setSelectedSeverity] = useState<AnomalySeverity | undefined>(undefined);

  // Hitung jumlah per kategori dari seluruh insights yang tersimpan penuh
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      PURCHASE: 0,
      HPP: 0,
      SALES: 0,
      INVENTORY: 0,
    };
    insights.forEach((item) => {
      if (counts[item.category] !== undefined) {
        counts[item.category]++;
      }
    });
    return counts;
  }, [insights]);

  // Hitung jumlah per severity dari seluruh insights
  const severityCounts = useMemo(() => {
    const counts: Record<string, number> = {
      critical: 0,
      warning: 0,
      info: 0,
    };
    insights.forEach((item) => {
      const sev = (item.type || '').toLowerCase();
      if (counts[sev] !== undefined) {
        counts[sev]++;
      }
    });
    return counts;
  }, [insights]);

  // Filter gabungan di sisi client: category & severity
  const filteredInsights = useMemo(() => {
    return insights.filter((i) => {
      if (selectedCategory && i.category !== selectedCategory) return false;
      if (selectedSeverity && (i.type || '').toLowerCase() !== selectedSeverity) return false;
      return true;
    });
  }, [insights, selectedCategory, selectedSeverity]);

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <PageHeader
        title="AI Audit Intelligence & Deteksi Anomali"
        description="Mesin audit otomatis pintar pendeteksi deviasi harga beli, kebocoran HPP, margin rugi, dan kesehatan stok"
        actions={[
          {
            label: 'Buku Besar Kas',
            icon: <FaFileInvoiceDollar className="w-3.5 h-3.5 text-emerald-400" />,
            onClick: () => router.push('/reports/summary'),
            variant: 'secondary',
          },
          {
            label: 'Audit Trail',
            icon: <FaShieldAlt className="w-3.5 h-3.5 text-cyan-400" />,
            onClick: () => router.push('/reports/audit'),
            variant: 'secondary',
          },
          {
            label: 'Segarkan',
            icon: <FaSync className="w-3.5 h-3.5" />,
            onClick: () => refetch(),
            variant: 'primary',
            loading: isLoading || isScanning,
          },
        ]}
      />

      {/* ERROR ALERT */}
      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs flex items-center justify-between">
          <span>{error}</span>
          <button
            onClick={() => refetch()}
            className="underline font-semibold hover:text-rose-300"
          >
            Coba lagi
          </button>
        </div>
      )}

      {/* SCAN TRIGGER BAR */}
      <ScanTriggerHeader
        onRunScan={triggerScan}
        isScanning={isScanning}
        scannedAt={stats?.scanned_at}
      />

      {/* CIRCULAR HEALTH SCORE GAUGE */}
      <HealthScoreGauge
        score={stats?.health_score ?? 100}
        totalAnomalies={stats?.total_anomalies ?? 0}
      />

      {/* 4 ANOMALY SUMMARY CARDS */}
      <AnomalySummaryCards stats={stats} isLoading={isLoading} />

      {/* FILTER TABS & DAFTAR TEMUAN INSIGHT */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Daftar Peringatan & Temuan Diagnostik</h3>
            <p className="text-xs text-slate-400">
              Evaluasi risiko operasional dan rekomendasi langkah korektif terstruktur
            </p>
          </div>
        </div>

        <InsightFilterTabs
          activeCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          activeSeverity={selectedSeverity}
          onSelectSeverity={setSelectedSeverity}
          categoryCounts={categoryCounts}
          severityCounts={severityCounts}
        />

        {/* GRID KARTU ANOMALI */}
        {filteredInsights.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredInsights.map((insight) => (
              <AuditInsightCard key={insight.id} insight={insight} />
            ))}
          </div>
        ) : (
          <div className="bg-[#141A28] border border-slate-800 rounded-xl p-10 text-center space-y-3">
            <div className="inline-flex p-3 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              <FaCheckCircle className="w-8 h-8" />
            </div>
            <h4 className="text-sm font-semibold text-slate-200">
              Tidak Ada Anomali Terdeteksi pada Filter Ini
            </h4>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Seluruh parameter operasional dan finansial berada dalam ambang batas toleransi normal atau tidak ada item yang cocok dengan kombinasi filter yang dipilih.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
