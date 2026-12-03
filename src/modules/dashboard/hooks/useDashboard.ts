// agritech-frontend/src/modules/dashboard/hooks/useDashboard.ts
'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { getSessions } from '@/modules/production/sessions/services/session.service';
import { getUnreportedToday } from '@/modules/production/daily-readings/services/daily-reading.service';
import { getLocations } from '@/modules/masters/locations/services/location.service';
import { getInventorySummary } from '@/modules/production/inventory/services/inventory.service';
import { getPurchases } from '@/modules/finance/purchases/services/purchase.service';
import { getSales } from '@/modules/finance/sales/services/sale.service';
import { getTasks, createTask, updateTaskStatus } from '@/modules/plan/tasks/services/task.service';
import { runAiAuditScan } from '@/modules/reports/ai-audit/services/ai-audit.service';
import { taxService } from '@/modules/finance/tax/services/tax.service';
import { triggerGlobalToast } from '@/modules/core/context/ToastContext';
import { extractErrorMessage } from '@/modules/core/utils/error';

import { SessionItem } from '@/modules/production/sessions/types';
import { UnreportedSessionItem } from '@/modules/production/daily-readings/types';
import { LocationItem } from '@/modules/masters/locations/types';
import { InventorySummaryResponse } from '@/modules/production/inventory/types';
import { PurchaseHeaderItem } from '@/modules/finance/purchases/types';
import { SaleItem } from '@/modules/finance/sales/types';
import { FarmTask, TaskKpi, CreateTaskPayload } from '@/modules/plan/tasks/types';
import { AiAuditStats } from '@/modules/reports/types';

import {
  FinanceStats,
  MonthlyChartPoint,
  ExpiringAllocationAlert,
  CriticalStockAlert,
  ActiveSessionProgress,
  FarmHealthStats,
  TaxObligationAlert,
} from '../types';

export function useDashboard() {
  const [sessions, setSessions] = useState<SessionItem[]>([]);
  const [unreportedSessions, setUnreportedSessions] = useState<UnreportedSessionItem[]>([]);
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [inventorySummary, setInventorySummary] = useState<InventorySummaryResponse | null>(null);
  const [purchases, setPurchases] = useState<PurchaseHeaderItem[]>([]);
  const [sales, setSales] = useState<SaleItem[]>([]);
  const [tasks, setTasks] = useState<FarmTask[]>([]);
  const [taskKpi, setTaskKpi] = useState<TaskKpi | null>(null);
  const [aiAuditStats, setAiAuditStats] = useState<AiAuditStats | null>(null);
  const [taxAlert, setTaxAlert] = useState<TaxObligationAlert | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [dataFetchedAt, setDataFetchedAt] = useState<number>(0);

  // Quick Task Modal State
  const [isQuickTaskModalOpen, setIsQuickTaskModalOpen] = useState(false);
  const [isSubmittingTask, setIsSubmittingTask] = useState(false);

  const fetchDashboardData = useCallback(async (isSilent = false) => {
    if (isSilent) setIsRefreshing(true);

    try {
      const [
        sessionsRes,
        unreportedRes,
        locationsRes,
        inventoryRes,
        purchasesRes,
        salesRes,
        tasksRes,
        aiAuditRes,
        taxRes,
      ] = await Promise.allSettled([
        getSessions({ status: 'Active' }),
        getUnreportedToday(),
        getLocations({ is_active: true }),
        getInventorySummary(),
        getPurchases(),
        getSales(),
        getTasks(),
        runAiAuditScan(),
        taxService.getTaxDashboard(),
      ]);

      setDataFetchedAt(Date.now());
      setErrorMessage(null);

      if (sessionsRes.status === 'fulfilled') {
        setSessions(sessionsRes.value.items || []);
      }
      if (unreportedRes.status === 'fulfilled') {
        setUnreportedSessions(unreportedRes.value || []);
      }
      if (locationsRes.status === 'fulfilled') {
        setLocations(locationsRes.value || []);
      }
      if (inventoryRes.status === 'fulfilled') {
        setInventorySummary(inventoryRes.value);
      }
      if (purchasesRes.status === 'fulfilled') {
        setPurchases(purchasesRes.value.items || []);
      }
      if (salesRes.status === 'fulfilled') {
        setSales(salesRes.value.items || []);
      }
      if (tasksRes.status === 'fulfilled') {
        setTasks(tasksRes.value.items || []);
        setTaskKpi(tasksRes.value.kpi || null);
      }
      if (aiAuditRes.status === 'fulfilled') {
        setAiAuditStats(aiAuditRes.value.data?.stats || null);
      }
      if (taxRes.status === 'fulfilled') {
        const currentPeriod = taxRes.value?.data?.current_period;
        if (
          currentPeriod &&
          currentPeriod.status === 'Unpaid' &&
          currentPeriod.alert_status !== 'EXEMPT' &&
          !currentPeriod.is_tax_exempt &&
          Number(currentPeriod.estimated_tax_amount) > 0
        ) {
          setTaxAlert({
            period_month: currentPeriod.period_month,
            period_year: currentPeriod.period_year,
            total_revenue: Number(currentPeriod.total_revenue) || 0,
            taxable_revenue: Number(currentPeriod.taxable_revenue) || 0,
            estimated_tax_amount: Number(currentPeriod.estimated_tax_amount) || 0,
            tax_rate_percent: Number(currentPeriod.tax_rate_percent) || 0.5,
            taxpayer_type: currentPeriod.taxpayer_type || 'Individual',
            deadline_date: currentPeriod.deadline_date,
            days_remaining: Number(currentPeriod.days_remaining) || 0,
            status: currentPeriod.status,
            alert_status: currentPeriod.alert_status,
          });
        } else {
          setTaxAlert(null);
        }
      }
    } catch (err: unknown) {
      setErrorMessage(extractErrorMessage(err, 'Gagal memuat beberapa data dashboard'));
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    const run = async () => {
      try {
        await fetchDashboardData(false);
      } catch {
        // Handled
      }
    };
    if (isMounted) {
      run();
    }
    return () => {
      isMounted = false;
    };
  }, [fetchDashboardData]);

  // 1. Financial Stats Calculation
  const financeStats: FinanceStats = useMemo(() => {
    let totalRealizedRevenue = 0;
    let totalPaidInflow = 0;
    let totalReceivables = 0;
    let receivablesCount = 0;

    sales.forEach((s) => {
      const totalRev = Number(s.total_revenue) || 0;
      const netProc = Number(s.net_proceeds) || totalRev;

      if (s.status === 'Realized') {
        totalRealizedRevenue += totalRev;
        if (s.payment_status === 'Lunas') {
          totalPaidInflow += netProc;
        }
      }

      if (s.payment_status === 'Piutang') {
        totalReceivables += totalRev;
        receivablesCount++;
      }
    });

    const totalOutflow = purchases.reduce(
      (sum, p) => sum + (Number(p.total_amount) || 0),
      0
    );

    const cashBalance = totalPaidInflow - totalOutflow;

    return {
      totalRealizedRevenue,
      totalPaidInflow,
      totalOutflow,
      cashBalance,
      totalReceivables,
      receivablesCount,
    };
  }, [sales, purchases]);

  // 2. 6-Month Growth Trend (M-5 to M)
  const monthlyChartData: MonthlyChartPoint[] = useMemo(() => {
    const MONTH_LABELS = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'Mei',
      'Jun',
      'Jul',
      'Agu',
      'Sep',
      'Okt',
      'Nov',
      'Des',
    ];

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    const points: MonthlyChartPoint[] = [];

    for (let i = 5; i >= 0; i--) {
      const d = new Date(currentYear, currentMonth - i, 1);
      const y = d.getFullYear();
      const m = d.getMonth();
      const label = MONTH_LABELS[m];

      let salesAmount = 0;
      sales.forEach((s) => {
        if (s.status === 'Realized' && s.sale_date) {
          const sd = new Date(s.sale_date);
          if (sd.getFullYear() === y && sd.getMonth() === m) {
            salesAmount += Number(s.net_proceeds) || Number(s.total_revenue) || 0;
          }
        }
      });

      let costsAmount = 0;
      purchases.forEach((p) => {
        if (p.transaction_date) {
          const pd = new Date(p.transaction_date);
          if (pd.getFullYear() === y && pd.getMonth() === m) {
            costsAmount += Number(p.total_amount) || 0;
          }
        }
      });

      points.push({
        year: y,
        month: m + 1,
        label,
        salesAmount,
        costsAmount,
        netAmount: salesAmount - costsAmount,
      });
    }

    return points;
  }, [sales, purchases]);

  // 3. Operational Alerts (3-in-1)
  const criticalStockItems: CriticalStockAlert[] = useMemo(() => {
    if (!inventorySummary?.items) return [];

    return inventorySummary.items
      .filter(
        (item) =>
          item.is_active !== false &&
          (item.stock_health === 'OUT_OF_STOCK' ||
            item.stock_health === 'LOW_STOCK')
      )
      .sort((a, b) => {
        if (a.stock_health === 'OUT_OF_STOCK' && b.stock_health !== 'OUT_OF_STOCK') return -1;
        if (b.stock_health === 'OUT_OF_STOCK' && a.stock_health !== 'OUT_OF_STOCK') return 1;
        return a.current_stock - b.current_stock;
      })
      .slice(0, 3)
      .map((item) => ({
        item_id: item.id,
        item_name: item.name,
        category_name: item.category_name,
        current_stock: Number(item.current_stock) || 0,
        min_stock: Number(item.min_stock_level) || 0,
        default_unit: item.default_unit,
        stock_health: item.stock_health as 'OUT_OF_STOCK' | 'LOW_STOCK',
      }));
  }, [inventorySummary]);

  const expiringAllocations: ExpiringAllocationAlert[] = useMemo(() => {
    const alerts: ExpiringAllocationAlert[] = [];
    const nowMs = dataFetchedAt || 0;

    purchases.forEach((p) => {
      if (!p.items || !p.transaction_date) return;
      const txTime = new Date(p.transaction_date).getTime();
      const daysElapsed = Math.max(0, Math.floor((nowMs - txTime) / (1000 * 60 * 60 * 24)));

      p.items.forEach((item) => {
        if (item.allocation_type === 'Shared' || item.allocation_type === 'Asset') {
          const allocDays = Number(item.allocation_days) || 30;
          const remainingDays = allocDays - daysElapsed;

          if (remainingDays >= 0 && remainingDays <= 30) {
            alerts.push({
              id: item.id || `${p.id}-${item.line_number}`,
              invoice_number: p.invoice_number,
              item_name: item.item_name,
              allocation_type: item.allocation_type,
              allocation_days: allocDays,
              days_elapsed: daysElapsed,
              remaining_days: remainingDays,
              purchase_date: p.transaction_date,
              total_price: Number(item.total_cost) || 0,
            });
          }
        }
      });
    });

    return alerts.sort((a, b) => a.remaining_days - b.remaining_days).slice(0, 3);
  }, [purchases, dataFetchedAt]);

  // 4. Active Sessions Growth & Efficiency (Top 4)
  const activeSessionsProgress: ActiveSessionProgress[] = useMemo(() => {
    return sessions.slice(0, 4).map((s) => {
      const hst = s.growth_info?.hst ?? 0;
      let targetDays = 45;

      if (s.start_date && s.estimated_harvest_date) {
        const start = new Date(s.start_date).getTime();
        const end = new Date(s.estimated_harvest_date).getTime();
        const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
        if (diff > 0) targetDays = diff;
      }

      const progressPercent = Math.min(100, Math.max(0, Math.round((hst / targetDays) * 100)));
      const remainingDays = Math.max(0, targetDays - hst);
      const phase =
        s.growth_info?.phase ||
        (progressPercent >= 90 ? 'GENERATIF' : progressPercent >= 30 ? 'VEGETATIF' : 'SEMAI');

      return {
        id: s.id,
        session_name: s.session_name,
        plant_name: s.plant_name,
        plant_variety: s.plant_variety,
        location_name: s.location_name,
        installation_name: s.installation_name || undefined,
        hst,
        target_growth_est_days: targetDays,
        progress_percent: progressPercent,
        remaining_days: remainingDays,
        phase,
        total_holes: Number(s.total_holes) || 0,
        target_yield_kg: Number(s.target_yield_kg) || 0,
        is_ready_harvest: remainingDays === 0 || progressPercent >= 100,
      };
    });
  }, [sessions]);

  // 5. Farm Health & Telemetry Stats
  const farmHealthStats: FarmHealthStats = useMemo(() => {
    const aiHealthScore = aiAuditStats?.health_score ?? 100;
    const critical = aiAuditStats?.critical ?? 0;
    const warning = aiAuditStats?.warning ?? 0;

    const activeSessions = sessions.filter((s) => s.status === 'Active' || !s.status);
    const reportedTodayCount = activeSessions.filter((s) => s.has_reported_today).length;
    const unreportedTodayCount = unreportedSessions.length;

    // Hitung dinamis dari active_targets sesi aktif
    const sessionsWithTargets = activeSessions.filter((s) => s.active_targets);
    let avgTargetMinPh = 5.8;
    let avgTargetMaxPh = 6.2;
    let avgTargetMinPpm = 800;
    let avgTargetMaxPpm = 1050;

    if (sessionsWithTargets.length > 0) {
      const sumMinPh = sessionsWithTargets.reduce(
        (acc, s) => acc + (Number(s.active_targets?.ph_ideal_min) || 5.8),
        0
      );
      const sumMaxPh = sessionsWithTargets.reduce(
        (acc, s) => acc + (Number(s.active_targets?.ph_ideal_max) || 6.2),
        0
      );
      const sumMinPpm = sessionsWithTargets.reduce(
        (acc, s) => acc + (Number(s.active_targets?.ppm_ideal_min) || 800),
        0
      );
      const sumMaxPpm = sessionsWithTargets.reduce(
        (acc, s) => acc + (Number(s.active_targets?.ppm_ideal_max) || 1050),
        0
      );

      avgTargetMinPh = Number((sumMinPh / sessionsWithTargets.length).toFixed(2));
      avgTargetMaxPh = Number((sumMaxPh / sessionsWithTargets.length).toFixed(2));
      avgTargetMinPpm = Math.round(sumMinPpm / sessionsWithTargets.length);
      avgTargetMaxPpm = Math.round(sumMaxPpm / sessionsWithTargets.length);
    }

    const singlePlantName = activeSessions.length === 1 ? activeSessions[0].plant_name : undefined;
    const singlePlantHst = activeSessions.length === 1 ? activeSessions[0].growth_info?.hst : undefined;

    return {
      ai_health_score: aiHealthScore,
      critical_anomalies: critical,
      warning_anomalies: warning,
      active_sessions_count: activeSessions.length,
      reported_today_count: reportedTodayCount,
      unreported_today_count: unreportedTodayCount,
      avg_target_min_ph: avgTargetMinPh,
      avg_target_max_ph: avgTargetMaxPh,
      avg_target_min_ppm: avgTargetMinPpm,
      avg_target_max_ppm: avgTargetMaxPpm,
      single_active_plant_name: singlePlantName,
      single_active_plant_hst: singlePlantHst,
    };
  }, [aiAuditStats, sessions, unreportedSessions]);

  // 6. Priority Tasks (Top 5 Active Tasks)
  const prioritizedTasks: FarmTask[] = useMemo(() => {
    return tasks
      .filter((t) => t.status !== 'Complete')
      .sort((a, b) => {
        if (a.is_overdue && !b.is_overdue) return -1;
        if (!a.is_overdue && b.is_overdue) return 1;

        if (a.priority === 'High' && b.priority !== 'High') return -1;
        if (a.priority !== 'High' && b.priority === 'High') return 1;

        const dateA = a.due_date ? new Date(a.due_date).getTime() : Infinity;
        const dateB = b.due_date ? new Date(b.due_date).getTime() : Infinity;
        return dateA - dateB;
      })
      .slice(0, 5);
  }, [tasks]);

  // Total Plants & Warehouse Valuation
  const totalPlants = useMemo(
    () => sessions.reduce((sum, s) => sum + (Number(s.total_holes) || 0), 0),
    [sessions]
  );
  const warehouseValuation = inventorySummary?.kpi?.total_valuation_rp || 0;

  // Actions
  const handleMarkTaskComplete = async (taskId: string) => {
    try {
      // Optimistic UI update
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, status: 'Complete' } : t))
      );
      await updateTaskStatus(taskId, { status: 'Complete' });
      triggerGlobalToast({
        type: 'success',
        message: 'Tugas berhasil ditandai selesai!',
      });
      fetchDashboardData(true);
    } catch (err: unknown) {
      triggerGlobalToast({
        type: 'error',
        message: extractErrorMessage(err, 'Gagal memperbarui status tugas'),
      });
      fetchDashboardData(true);
    }
  };

  const handleQuickCreateTask = async (payload: CreateTaskPayload) => {
    setIsSubmittingTask(true);
    try {
      await createTask(payload);
      triggerGlobalToast({
        type: 'success',
        message: 'Tugas cepat berhasil ditambahkan ke kolom Open!',
      });
      setIsQuickTaskModalOpen(false);
      await fetchDashboardData(true);
    } catch (err: unknown) {
      triggerGlobalToast({
        type: 'error',
        message: extractErrorMessage(err, 'Gagal menambahkan tugas baru'),
      });
      throw err;
    } finally {
      setIsSubmittingTask(false);
    }
  };

  return {
    // Raw collections
    sessions,
    unreportedSessions,
    locations,
    inventorySummary,
    tasks,
    taskKpi,
    aiAuditStats,

    // Processed Executive Metrics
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

    // Status & States
    isLoading,
    isRefreshing,
    errorMessage,

    // Quick Task Modal
    isQuickTaskModalOpen,
    setIsQuickTaskModalOpen,
    isSubmittingTask,

    // Operations
    refreshDashboard: () => fetchDashboardData(true),
    handleMarkTaskComplete,
    handleQuickCreateTask,
  };
}
