'use client';

import React from 'react';
import { FaSync, FaReceipt } from 'react-icons/fa';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { useTaxDashboard } from '../hooks/useTaxDashboard';
import { TaxAlertBanner } from '../components/TaxAlertBanner';
import { TaxPeriodSelector } from '../components/TaxPeriodSelector';
import { TaxSummaryCards } from '../components/TaxSummaryCards';
import { TaxPaymentModal } from '../components/TaxPaymentModal';
import { TaxSettingsModal } from '../components/TaxSettingsModal';
import { TaxHistoryTable } from '../components/TaxHistoryTable';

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
    handlePayTax,
    handleUpdateSettings,
    handleDeleteReport,
    refreshDashboard,
  } = useTaxDashboard();

  const handleDeleteReportSafe = async (reportId: string) => {
    try {
      await handleDeleteReport(reportId);
    } catch {
      // Error is caught and surfaced via global toast and hook error state
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Manajemen Perpajakan & PPh Final UMKM"
        description="Perhitungan otomatis PPh Final UMKM (0,5%) dari omzet realized dan monitoring tenggat setor pajak tanggal 15"
        actions={[
          {
            label: 'Segarkan Data',
            icon: <FaSync className="w-3.5 h-3.5" />,
            onClick: refreshDashboard,
            variant: 'secondary',
          },
          dashboardData?.current_period.status !== 'Paid'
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

      {/* Period Selector & Tax Settings Trigger */}
      <TaxPeriodSelector
        selectedMonth={selectedMonth}
        selectedYear={selectedYear}
        onMonthChange={setSelectedMonth}
        onYearChange={setSelectedYear}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
      />

      {/* Dynamic Tax Alert Banner */}
      {dashboardData && (
        <TaxAlertBanner
          alertStatus={dashboardData.current_period.alert_status}
          deadlineDate={dashboardData.current_period.deadline_date}
          daysRemaining={dashboardData.current_period.days_remaining}
          periodMonth={dashboardData.current_period.period_month}
          periodYear={dashboardData.current_period.period_year}
          estimatedTaxAmount={dashboardData.current_period.estimated_tax_amount}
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
          key={`${dashboardData.settings.modify_at}-${dashboardData.settings.rate}-${isSettingsModalOpen}`}
          isOpen={isSettingsModalOpen}
          settings={dashboardData.settings}
          onClose={() => setIsSettingsModalOpen(false)}
          onSave={handleUpdateSettings}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
};
