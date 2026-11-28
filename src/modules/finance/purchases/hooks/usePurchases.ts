import { useState, useEffect, useCallback } from 'react';
import { get } from '@/modules/core/api/axios';
import { extractErrorMessage } from '@/modules/core/utils';
import * as purchaseService from '../services/purchase.service';
import {
  PurchaseHeaderItem,
  PurchaseKpi,
  AllocationType,
  CreatePurchasePayload,
} from '../types';

export interface DropdownLocation {
  id: string;
  name: string;
  is_active?: boolean;
}

export interface DropdownSupplier {
  id: string;
  name: string;
}

export interface DropdownItem {
  id: string;
  name: string;
  category?: string;
  category_name?: string;
  default_unit?: string;
  current_stock?: number;
}

export interface DropdownSession {
  id: string;
  session_name: string;
  status?: string;
  is_locked?: boolean;
}

const INITIAL_KPI: PurchaseKpi = {
  total_purchases_count: 0,
  total_spend_amount: 0,
  direct_cost_total: 0,
  shared_and_asset_cost_total: 0,
};

export const usePurchases = () => {
  const [purchases, setPurchases] = useState<PurchaseHeaderItem[]>([]);
  const [kpi, setKpi] = useState<PurchaseKpi>(INITIAL_KPI);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [locationFilter, setLocationFilter] = useState<string>('Semua');
  const [supplierFilter, setSupplierFilter] = useState<string>('Semua');
  const [allocationFilter, setAllocationFilter] = useState<AllocationType | 'Semua'>('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [detailPurchase, setDetailPurchase] = useState<PurchaseHeaderItem | null>(null);
  const [deletingPurchase, setDeletingPurchase] = useState<PurchaseHeaderItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Dropdown reference options
  const [locations, setLocations] = useState<DropdownLocation[]>([]);
  const [suppliers, setSuppliers] = useState<DropdownSupplier[]>([]);
  const [items, setItems] = useState<DropdownItem[]>([]);
  const [sessions, setSessions] = useState<DropdownSession[]>([]);

  const fetchPurchases = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await purchaseService.getPurchases({
        location_id: locationFilter !== 'Semua' ? locationFilter : undefined,
        supplier_id: supplierFilter !== 'Semua' ? supplierFilter : undefined,
        allocation_type: allocationFilter !== 'Semua' ? allocationFilter : undefined,
        search: searchQuery.trim() || undefined,
      });
      setPurchases(res.items || []);
      setKpi(res.kpi || INITIAL_KPI);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal memuat data pembelian';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, [locationFilter, supplierFilter, allocationFilter, searchQuery]);

  // Main data fetching with isMounted guard
  useEffect(() => {
    let isMounted = true;
    purchaseService
      .getPurchases({
        location_id: locationFilter !== 'Semua' ? locationFilter : undefined,
        supplier_id: supplierFilter !== 'Semua' ? supplierFilter : undefined,
        allocation_type: allocationFilter !== 'Semua' ? allocationFilter : undefined,
        search: searchQuery.trim() || undefined,
      })
      .then((res) => {
        if (!isMounted) return;
        setPurchases(res.items || []);
        setKpi(res.kpi || INITIAL_KPI);
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        const msg = extractErrorMessage(err, 'Gagal memuat data pembelian');
        setError(msg);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [locationFilter, supplierFilter, allocationFilter, searchQuery]);

  // Resilient dropdown loading with Promise.allSettled
  useEffect(() => {
    let isMounted = true;

    Promise.allSettled([
      get<{ data: DropdownLocation[] }>('/api/v1/masters/locations?is_active=true'),
      get<{ data: DropdownSupplier[] }>('/api/v1/masters/suppliers'),
      get<{ data: DropdownItem[] }>('/api/v1/masters/items'),
      get<{ data: { items?: DropdownSession[] } | DropdownSession[] }>('/api/v1/production/sessions'),
    ]).then(([locRes, supRes, itemRes, sessRes]) => {
      if (!isMounted) return;

      if (locRes.status === 'fulfilled') {
        const val = locRes.value.data;
        setLocations(Array.isArray(val) ? val.filter((l) => l.is_active !== false) : []);
      }
      if (supRes.status === 'fulfilled') {
        const val = supRes.value.data;
        setSuppliers(Array.isArray(val) ? val : []);
      }
      if (itemRes.status === 'fulfilled') {
        const val = itemRes.value.data;
        setItems(Array.isArray(val) ? val : []);
      }
      if (sessRes.status === 'fulfilled') {
        const val = sessRes.value.data;
        const sessionList = Array.isArray(val) ? val : val.items || [];
        setSessions(sessionList);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleOpenCreate = () => {
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
  };

  const handleSavePurchase = async (payload: CreatePurchasePayload) => {
    setIsSubmitting(true);
    try {
      await purchaseService.createPurchase(payload);
      handleCloseForm();
      await fetchPurchases();
    } catch (err: unknown) {
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeletePurchase = async () => {
    if (!deletingPurchase) return;
    setIsSubmitting(true);
    try {
      await purchaseService.deletePurchase(deletingPurchase.id);
      setDeletingPurchase(null);
      await fetchPurchases();
    } catch (err: unknown) {
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetFilters = () => {
    setLocationFilter('Semua');
    setSupplierFilter('Semua');
    setAllocationFilter('Semua');
    setSearchQuery('');
  };

  return {
    purchases,
    kpi,
    isLoading,
    error,
    locationFilter,
    setLocationFilter,
    supplierFilter,
    setSupplierFilter,
    allocationFilter,
    setAllocationFilter,
    searchQuery,
    setSearchQuery,
    handleResetFilters,
    locations,
    suppliers,
    items,
    sessions,
    isFormOpen,
    handleOpenCreate,
    handleCloseForm,
    handleSavePurchase,
    detailPurchase,
    setDetailPurchase,
    deletingPurchase,
    setDeletingPurchase,
    handleDeletePurchase,
    isSubmitting,
    refetch: fetchPurchases,
  };
};
