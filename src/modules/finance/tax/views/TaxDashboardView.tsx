'use client';

import React, { useState } from 'react';
import { FaSync, FaReceipt, FaBookOpen } from 'react-icons/fa';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { useTaxDashboard } from '../hooks/useTaxDashboard';
import { TaxAlertBanner } from '../components/TaxAlertBanner';
import { TaxThresholdCard } from '../components/TaxThresholdCard';
import { TaxPeriodSelector } from '../components/TaxPeriodSelector';
import { TaxSummaryCards } from '../components/TaxSummaryCards';
import { TaxPaymentModal } from '../components/TaxPaymentModal';
import { TaxSettingsModal } from '../components/TaxSettingsModal';
import { TaxHistoryTable } from '../components/TaxHistoryTable';
import { TaxGuidePanel } from '../components/TaxGuidePanel';
import { TaxAnnualRecapModal } from '../components/TaxAnnualRecapModal';

export const TaxDashboardView: React.FC = () => {
  const {
    selectedMonth,
    setSelectedMonth,
    selectedYear,
    setSelectedYear,
    dashboardData,
    isLoading,
    isSubmitting,
    error,
    isPayModalOpen,
    setIsPayModalOpen,
    isSettingsModalOpen,
    setIsSettingsModalOpen,
    isGuideModalOpen,
    setIsGuideModalOpen,
    handlePayTax,
    handleUpdateSettings,
    handleDeleteReport,
    refreshDashboard,
  } = useTaxDashboard();

  const [isAnnualRecapOpen, setIsAnnualRecapOpen] = useState(false);

  const handleDeleteReportSafe = async (reportId: string) => {
    try {
      await handleDeleteReport(reportId);
    } catch {
      // Error is caught and surfaced via global toast and hook error state
    }
  };

  const currentPeriod = dashboardData?.current_period;
  const canShowPayButton =
    !!currentPeriod &&
    currentPeriod.status !== 'Paid' &&
    currentPeriod.alert_status !== 'EXEMPT' &&
    !currentPeriod.is_tax_exempt;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Manajemen Perpajakan & PPh Final UMKM"
        description="Kalkulasi PPh Final UMKM (UU HPP & PP 55/2022), pelacakan omzet kumulatif YTD, dan panduan setor pajak"
        actions={[
          {
            label: 'Panduan & Dasar Hukum',
            icon: <FaBookOpen className="w-3.5 h-3.5" />,
            onClick: () => setIsGuideModalOpen(true),
            variant: 'secondary',
          },
          {
            label: 'Segarkan Data',
            icon: <FaSync className="w-3.5 h-3.5" />,
            onClick: refreshDashboard,
            variant: 'secondary',
          },
          canShowPayButton
            ? {
                label: 'Catat Pelunasan Pajak',
                icon: <FaReceipt className="w-3.5 h-3.5" />,
                onClick: () => setIsPayModalOpen(true),
                variant: 'primary',
              }
            : undefined,
        ].filter(Boolean) as React.ComponentProps<typeof PageHeader>['actions']}
      />

      {/* Error Alert */}
      {error && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={refreshDashboard}
            className="underline hover:text-white cursor-pointer"
          >
            Coba Lagi
          </button>
        </div>
      )}

      {/* Period Selector & Tax Settings / Guide / SPT Triggers */}
      <TaxPeriodSelector
        selectedMonth={selectedMonth}
        selectedYear={selectedYear}
        taxpayerType={dashboardData?.settings.taxpayer_type}
        onMonthChange={setSelectedMonth}
        onYearChange={setSelectedYear}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
        onOpenGuide={() => setIsGuideModalOpen(true)}
        onOpenAnnualRecap={() => setIsAnnualRecapOpen(true)}
      />

      {/* Loading Skeleton for Banner & Threshold Card */}
      {isLoading && !dashboardData && (
        <div className="space-y-4">
          <div className="h-20 rounded-2xl bg-slate-800/40 animate-pulse" />
          <div className="h-36 rounded-2xl bg-slate-800/40 animate-pulse" />
        </div>
      )}

      {/* Dynamic Tax Alert Banner */}
      {dashboardData && (
        <TaxAlertBanner
          alertStatus={dashboardData.current_period.alert_status}
          deadlineDate={dashboardData.current_period.deadline_date}
          daysRemaining={dashboardData.current_period.days_remaining}
          periodMonth={dashboardData.current_period.period_month}
          periodYear={dashboardData.current_period.period_year}
          estimatedTaxAmount={dashboardData.current_period.estimated_tax_amount}
          ytdCumulativeRevenue={dashboardData.current_period.ytd_cumulative_revenue}
          taxFreeThreshold={dashboardData.current_period.tax_free_threshold}
        />
      )}

      {/* Annual Tax-Free Threshold Progress Card (Individual Only) */}
      {dashboardData && (
        <TaxThresholdCard
          currentPeriod={dashboardData.current_period}
          isLoading={isLoading}
        />
      )}

      {/* 4 Summary StatCards */}
      {dashboardData && (
        <TaxSummaryCards
          currentPeriod={dashboardData.current_period}
          settings={dashboardData.settings}
          isLoading={isLoading}
        />
      )}

      {/* Tax History Table */}
      {dashboardData && (
        <TaxHistoryTable
          reports={dashboardData.tax_history}
          isLoading={isLoading}
          onDeleteReport={handleDeleteReportSafe}
          isSubmitting={isSubmitting}
        />
      )}

      {/* Collapsible Tax Guide & Legal Basis Section */}
      <TaxGuidePanel variant="collapsible" />

      {/* Pay Tax Modal */}
      {dashboardData && (
        <TaxPaymentModal
          key={`${dashboardData.current_period.period_month}-${dashboardData.current_period.period_year}-${isPayModalOpen}`}
          isOpen={isPayModalOpen}
          currentPeriod={dashboardData.current_period}
          onClose={() => setIsPayModalOpen(false)}
          onConfirm={handlePayTax}
          isSubmitting={isSubmitting}
        />
      )}

      {/* Settings Modal */}
      {dashboardData && (
        <TaxSettingsModal
          key={`${dashboardData.settings.modify_at}-${dashboardData.settings.rate}-${dashboardData.settings.taxpayer_type}-${dashboardData.settings.tax_free_threshold}-${isSettingsModalOpen}`}
          isOpen={isSettingsModalOpen}
          settings={dashboardData.settings}
          onClose={() => setIsSettingsModalOpen(false)}
          onSave={handleUpdateSettings}
          isSubmitting={isSubmitting}
        />
      )}

      {/* Tax Guide Modal */}
      <TaxGuidePanel
        variant="modal"
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
      />

      {/* Annual SPT Recap Modal */}
      <TaxAnnualRecapModal
        isOpen={isAnnualRecapOpen}
        initialYear={selectedYear}
        onClose={() => setIsAnnualRecapOpen(false)}
      />
    </div>
  );
};
