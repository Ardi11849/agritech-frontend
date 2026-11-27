'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  InventoryItem,
  InventoryKpi,
  StockHealthStatus,
  CreateMovementPayload,
  CreateStockOpnamePayload,
} from '../types';
import {
  getInventorySummary,
  recordMovement,
  recordStockOpname,
} from '../services/inventory.service';
import { getItemCategories } from '@/modules/masters/items/services/category.service';
import { getSuppliers } from '@/modules/masters/suppliers/services/supplier.service';
import { getCustomers } from '@/modules/masters/customers/services/customer.service';
import { getInstallations } from '@/modules/masters/installations/services/installation.service';
import { ItemCategoryItem } from '@/modules/masters/items/types';
import { extractErrorMessage } from '@/modules/core/utils';

export const useInventory = () => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [kpi, setKpi] = useState<InventoryKpi>({
    total_sku: 0,
    safe_count: 0,
    low_stock_count: 0,
    out_of_stock_count: 0,
    total_valuation_rp: 0,
  });

  const [categories, setCategories] = useState<ItemCategoryItem[]>([]);
  const [suppliers, setSuppliers] = useState<Array<{ id: string; name: string }>>([]);
  const [customers, setCustomers] = useState<Array<{ id: string; name: string }>>([]);
  const [installations, setInstallations] = useState<Array<{ id: string; name: string }>>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [stockHealthFilter, setStockHealthFilter] = useState<StockHealthStatus | ''>('');
  const [isAlertDismissed, setIsAlertDismissed] = useState(false);

  // Modals and Drawers state
  const [isMovementModalOpen, setIsMovementModalOpen] = useState(false);
  const [movementPreselectedItemId, setMovementPreselectedItemId] = useState<string | null>(null);
  const [isOpnameModalOpen, setIsOpnameModalOpen] = useState(false);
  const [opnameSelectedItem, setOpnameSelectedItem] = useState<InventoryItem | null>(null);
  const [isStockCardDrawerOpen, setIsStockCardDrawerOpen] = useState(false);
  const [stockCardItemId, setStockCardItemId] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3500);
  };

  const loadSummaryData = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorMessage('');
      const res = await getInventorySummary({
        category_id: categoryFilter || undefined,
        stock_health: stockHealthFilter || undefined,
        search: searchQuery.trim() || undefined,
      });

      setKpi(res.kpi);
      setItems(res.items);
    } catch (err: unknown) {
      console.error('Failed to load inventory summary:', err);
      setErrorMessage(extractErrorMessage(err) || 'Gagal memuat ringkasan data inventori gudang.');
    } finally {
      setIsLoading(false);
    }
  }, [categoryFilter, stockHealthFilter, searchQuery]);

  useEffect(() => {
    let isMounted = true;

    Promise.allSettled([
      getItemCategories(),
      getSuppliers({ is_active: true }),
      getCustomers({ is_active: true }),
      getInstallations({ status: 'Active' }),
    ]).then(([cats, sups, custs, insts]) => {
      if (!isMounted) return;
      if (cats.status === 'fulfilled') setCategories(cats.value);
      if (sups.status === 'fulfilled') {
        setSuppliers(sups.value.map((s) => ({ id: s.id, name: s.name })));
      }
      if (custs.status === 'fulfilled') {
        setCustomers(custs.value.map((c) => ({ id: c.id, name: c.name })));
      }
      if (insts.status === 'fulfilled') {
        setInstallations(insts.value.map((i) => ({ id: i.id, name: i.name })));
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    getInventorySummary({
      category_id: categoryFilter || undefined,
      stock_health: stockHealthFilter || undefined,
      search: searchQuery.trim() || undefined,
    })
      .then((res) => {
        if (!isMounted) return;
        setKpi(res.kpi);
        setItems(res.items);
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        console.error('Failed to load inventory summary on change:', err);
        setErrorMessage(extractErrorMessage(err) || 'Gagal memuat ringkasan data inventori gudang.');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [categoryFilter, stockHealthFilter, searchQuery]);

  // Handlers Modals & Drawers
  const handleOpenMovement = (itemId?: string) => {
    setMovementPreselectedItemId(itemId || null);
    setIsMovementModalOpen(true);
  };

  const handleOpenOpname = (item?: InventoryItem) => {
    setOpnameSelectedItem(item || null);
    setIsOpnameModalOpen(true);
  };

  const handleOpenStockCard = (itemId: string) => {
    setStockCardItemId(itemId);
    setIsStockCardDrawerOpen(true);
  };

  const handleFilterCritical = () => {
    setStockHealthFilter('LOW_STOCK');
  };

  const handleMovementSubmit = async (payload: CreateMovementPayload): Promise<void> => {
    try {
      setIsSubmitting(true);
      await recordMovement(payload);
      showToast('Pergerakan mutasi stok berhasil dicatat!');
      setIsMovementModalOpen(false);
      await loadSummaryData();
    } catch (err: unknown) {
      throw new Error(extractErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStockOpnameSubmit = async (payload: CreateStockOpnamePayload): Promise<void> => {
    try {
      setIsSubmitting(true);
      await recordStockOpname(payload);
      showToast('Hasil stok opname fisik berhasil direkonsiliasi!');
      setIsOpnameModalOpen(false);
      await loadSummaryData();
    } catch (err: unknown) {
      throw new Error(extractErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    items,
    kpi,
    categories,
    suppliers,
    customers,
    installations,
    isLoading,
    errorMessage,
    toastMessage,
    loadSummaryData,

    // Filter controls
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    stockHealthFilter,
    setStockHealthFilter,
    isAlertDismissed,
    setIsAlertDismissed,
    handleFilterCritical,

    // Modal state & handlers
    isMovementModalOpen,
    setIsMovementModalOpen,
    movementPreselectedItemId,
    isOpnameModalOpen,
    setIsOpnameModalOpen,
    opnameSelectedItem,
    isStockCardDrawerOpen,
    setIsStockCardDrawerOpen,
    stockCardItemId,
    setStockCardItemId,
    isSubmitting,

    handleOpenMovement,
    handleOpenOpname,
    handleOpenStockCard,
    handleMovementSubmit,
    handleStockOpnameSubmit,
  };
};
