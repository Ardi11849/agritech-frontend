'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  SopItem,
  SopKpi,
  SopCategory,
  SopStatus,
  CreateSopPayload,
  UpdateSopPayload,
} from '../types';
import * as sopService from '../services/sop.service';

const INITIAL_KPI: SopKpi = {
  total_sops: 0,
  published_sops: 0,
  draft_sops: 0,
  archived_sops: 0,
  total_steps: 0,
};

export function useSOPs() {
  const [sops, setSops] = useState<SopItem[]>([]);
  const [kpi, setKpi] = useState<SopKpi>(INITIAL_KPI);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter States
  const [categoryFilter, setCategoryFilter] = useState<SopCategory | 'Semua'>('Semua');
  const [statusFilter, setStatusFilter] = useState<SopStatus | 'Semua'>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Modal States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSop, setEditingSop] = useState<SopItem | null>(null);
  const [detailSop, setDetailSop] = useState<SopItem | null>(null);
  const [deletingSop, setDeletingSop] = useState<SopItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchSops = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await sopService.getSops({
        category: categoryFilter,
        status: statusFilter,
        search: searchQuery.trim() || undefined,
      });
      setSops(res.items || []);
      setKpi(res.kpi || INITIAL_KPI);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal memuat data SOP';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, [categoryFilter, statusFilter, searchQuery]);

  useEffect(() => {
    let isMounted = true;
    sopService
      .getSops({
        category: categoryFilter,
        status: statusFilter,
        search: searchQuery.trim() || undefined,
      })
      .then((res) => {
        if (!isMounted) return;
        setSops(res.items || []);
        setKpi(res.kpi || INITIAL_KPI);
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        const msg = err instanceof Error ? err.message : 'Gagal memuat data SOP';
        setError(msg);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [categoryFilter, statusFilter, searchQuery]);

  const handleOpenCreate = () => {
    setEditingSop(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (sop: SopItem) => {
    setEditingSop(sop);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingSop(null);
  };

  const handleSaveSop = async (payload: CreateSopPayload | UpdateSopPayload) => {
    setIsSubmitting(true);
    try {
      if (editingSop) {
        await sopService.updateSop(editingSop.id, payload);
      } else {
        await sopService.createSop(payload);
      }
      handleCloseForm();
      await fetchSops();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan SOP';
      throw new Error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingSop) return;
    setIsSubmitting(true);
    try {
      await sopService.deleteSop(deletingSop.id);
      setDeletingSop(null);
      await fetchSops();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menghapus SOP';
      alert(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    sops,
    kpi,
    isLoading,
    error,
    categoryFilter,
    setCategoryFilter,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    viewMode,
    setViewMode,
    isFormOpen,
    editingSop,
    detailSop,
    setDetailSop,
    deletingSop,
    setDeletingSop,
    isSubmitting,
    fetchSops,
    handleOpenCreate,
    handleOpenEdit,
    handleCloseForm,
    handleSaveSop,
    handleConfirmDelete,
  };
}
