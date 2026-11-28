'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { LuPlus, LuSprout, LuRefreshCw, LuShieldAlert } from 'react-icons/lu';
import { PageHeader, PageHeaderAction } from '@/modules/core/components/ui/PageHeader';
import { useDashboard } from '../hooks/useDashboard';
import { ExecutiveStatGrid } from '../components/ExecutiveStatGrid';
import { GrowthChart } from '../components/GrowthChart';
import { OperationalAlerts } from '../components/OperationalAlerts';
import { SessionEfficiency } from '../components/SessionEfficiency';
import { FarmHealthMeter } from '../components/FarmHealthMeter';
import { DashboardTaskList } from '../components/DashboardTaskList';
import { QuickTaskModal } from '../components/QuickTaskModal';
import { ActiveSessionsTable } from '../components/ActiveSessionsTable';

export default function DashboardView() {
  const router = useRouter();
  const {
    sessions,
    unreportedSessions,
    locations,
    taskKpi,
    financeStats,
    monthlyChartData,
    criticalStockItems,
    expiringAllocations,
    activeSessionsProgress,
    farmHealthStats,
    prioritizedTasks,
    totalPlants,
    warehouseValuation,
    taxAlert,
    isLoading,
    isRefreshing,
    errorMessage,
    isQuickTaskModalOpen,
    setIsQuickTaskModalOpen,
    isSubmittingTask,
    refreshDashboard,
    handleMarkTaskComplete,
    handleQuickCreateTask,
  } = useDashboard();

  const headerActions: PageHeaderAction[] = [
    {
      label: '+ Tugas Cepat',
      icon: <LuPlus className="w-4 h-4" />,
      onClick: () => setIsQuickTaskModalOpen(true),
      variant: 'primary',
    },
    {
      label: 'Buka Sesi Baru',
      icon: <LuSprout className="w-4 h-4 text-teal-400" />,
      onClick: () => router.push('/production/sessions'),
      variant: 'secondary',
    },
    {
      label: isRefreshing ? 'Memperbarui...' : 'Refresh',
      icon: <LuRefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-emerald-400' : ''}`} />,
      onClick: refreshDashboard,
      variant: 'secondary',
      disabled: isLoading || isRefreshing,
    },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Page Header with Actions */}
      <PageHeader
        title="Executive Command Center"
        description="Ringkasan performa finansial, operasional 5-pilar kebun, telemetri, dan tata kelola tugas"
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Dashboard' },
        ]}
        actions={headerActions}
      />

      {/* Global Error Banner (jika seluruh fetch gagal) */}
      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-3 text-rose-300 text-sm">
          <LuShieldAlert className="w-5 h-5 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* 2. BARIS 1 & 2: 8 x StatCards (Finansial & Operasional) */}
      <ExecutiveStatGrid
        financeStats={financeStats}
        warehouseValuation={warehouseValuation}
        activeSessionsCount={sessions.length}
        totalPlants={totalPlants}
        activeLocationsCount={locations.length}
        farmHealthStats={farmHealthStats}
        isLoading={isLoading}
      />

      {/* 3. BARIS 3: Split Grid 2 Kolom (Grafik Tren 6 Bulan & Peringatan Operasional) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 xl:col-span-7 flex flex-col">
          <GrowthChart data={monthlyChartData} isLoading={isLoading} />
        </div>
        <div className="lg:col-span-5 xl:col-span-5 flex flex-col">
          <OperationalAlerts
            unreportedSessions={unreportedSessions}
            criticalStockItems={criticalStockItems}
            expiringAllocations={expiringAllocations}
            taxAlert={taxAlert}
            isLoading={isLoading}
          />
        </div>
      </div>

      {/* 4. BARIS 4: Split Grid 3 Kolom (Progres Sesi, Kesehatan Telemetri & AI, Tugas Prioritas) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        <div className="flex flex-col">
          <SessionEfficiency
            sessions={activeSessionsProgress}
            isLoading={isLoading}
          />
        </div>
        <div className="flex flex-col">
          <FarmHealthMeter
            stats={farmHealthStats}
            isLoading={isLoading}
          />
        </div>
        <div className="flex flex-col md:col-span-2 lg:col-span-1">
          <DashboardTaskList
            tasks={prioritizedTasks}
            taskKpi={taskKpi}
            onOpenQuickTask={() => setIsQuickTaskModalOpen(true)}
            onMarkComplete={handleMarkTaskComplete}
            isLoading={isLoading}
          />
        </div>
      </div>

      {/* 5. BARIS 5: Tabel Sesi Tanam Aktif */}
      <div>
        <ActiveSessionsTable
          sessions={sessions}
          isLoading={isLoading}
        />
      </div>

      {/* 6. Quick Task Modal */}
      <QuickTaskModal
        isOpen={isQuickTaskModalOpen}
        onClose={() => setIsQuickTaskModalOpen(false)}
        onSubmit={handleQuickCreateTask}
        sessions={sessions}
        isSubmitting={isSubmittingTask}
      />
    </div>
  );
}
