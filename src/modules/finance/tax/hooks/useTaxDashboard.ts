'use client';

import { useState, useEffect, useCallback } from 'react';
import { extractErrorMessage } from '@/modules/core/utils/error';
import { triggerGlobalToast } from '@/modules/core/context/ToastContext';
import { taxService } from '../services/tax.service';
import {
  TaxDashboardData,
  PayTaxPayload,
  UpdateTaxSettingsPayload,
} from '../types';

export function useTaxDashboard() {
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState<number>(now.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState<number>(now.getFullYear());
  const [dashboardData, setDashboardData] = useState<TaxDashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Modals
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);
  const [deletingReportId, setDeletingReportId] = useState<string | null>(null);

  const fetchDashboard = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await taxService.getTaxDashboard({
        month: selectedMonth,
        year: selectedYear,
      });
      if (res.data) {
        setDashboardData(res.data);
      }
    } catch (err: unknown) {
      setError(extractErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, [selectedMonth, selectedYear]);

  useEffect(() => {
    let isMounted = true;
    taxService
      .getTaxDashboard({
        month: selectedMonth,
        year: selectedYear,
      })
      .then((res) => {
        if (!isMounted) return;
        if (res.data) {
          setDashboardData(res.data);
        }
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        setError(extractErrorMessage(err));
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedMonth, selectedYear]);

  const handlePayTax = async (payload: PayTaxPayload) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await taxService.payTax(payload);
      await fetchDashboard();
      setIsPayModalOpen(false);
      triggerGlobalToast({
        type: 'success',
        message: 'Pelunasan pajak bulanan berhasil dicatat.',
      });
    } catch (err: unknown) {
      const msg = extractErrorMessage(err);
      setError(msg);
      throw new Error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateSettings = async (payload: UpdateTaxSettingsPayload) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await taxService.updateTaxSettings(payload);
      await fetchDashboard();
      setIsSettingsModalOpen(false);
      triggerGlobalToast({
        type: 'success',
        message: 'Status Wajib Pajak & tarif berhasil diperbarui.',
      });
    } catch (err: unknown) {
      const msg = extractErrorMessage(err);
      setError(msg);
      throw new Error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteReport = async (reportId: string) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await taxService.deleteTaxReport(reportId);
      await fetchDashboard();
      setDeletingReportId(null);
    } catch (err: unknown) {
      const msg = extractErrorMessage(err);
      setError(msg);
      throw new Error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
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
    deletingReportId,
    setDeletingReportId,
    handlePayTax,
    handleUpdateSettings,
    handleDeleteReport,
    refreshDashboard: fetchDashboard,
  };
}
