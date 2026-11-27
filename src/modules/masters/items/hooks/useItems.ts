'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  MasterItem,
  CreateMasterItemPayload,
  UpdateMasterItemPayload,
  ItemStats,
} from '../types';
import {
  getMasterItems,
  createMasterItem,
  updateMasterItem,
  deleteMasterItem,
} from '../services/item.service';
import { useItemCategories } from './useItemCategories';
import { extractErrorMessage } from '@/modules/core/utils';

export const useItems = () => {
  // Tab Navigation: 'items' | 'categories'
  const [activeTab, setActiveTab] = useState<'items' | 'categories'>('items');

  // Items State
  const [items, setItems] = useState<MasterItem[]>([]);
  const [isItemsLoading, setIsItemsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [itemsErrorMessage, setItemsErrorMessage] = useState('');

  // Item Modals state
  const [isItemFormModalOpen, setIsItemFormModalOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState<MasterItem | null>(null);
  const [isItemDeleteModalOpen, setIsItemDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<MasterItem | null>(null);
  const [isSubmittingItem, setIsSubmittingItem] = useState(false);
  const [isDeletingItem, setIsDeletingItem] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3500);
  };

  const loadItems = useCallback(async () => {
    try {
      setIsItemsLoading(true);
      setItemsErrorMessage('');
      const data = await getMasterItems();
      setItems(data);
    } catch (err) {
      console.error('Failed to load items:', err);
      setItemsErrorMessage('Gagal memuat katalog barang dari server.');
    } finally {
      setIsItemsLoading(false);
    }
  }, []);

  // Hook Categories terhubung
  const categoriesHook = useItemCategories(() => {
    loadItems();
  });

  useEffect(() => {
    let isMounted = true;
    getMasterItems()
      .then((data) => {
        if (isMounted) setItems(data);
      })
      .catch((err) => {
        console.error('Failed to load items on mount:', err);
        if (isMounted) setItemsErrorMessage('Gagal memuat katalog barang dari server.');
      })
      .finally(() => {
        if (isMounted) setIsItemsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Filtered items berdasarkan query pencarian dan dropdown kategori
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchCategory = selectedCategoryFilter
        ? item.category_id === selectedCategoryFilter
        : true;

      const lower = searchQuery.toLowerCase();
      const matchSearch = searchQuery.trim()
        ? item.name.toLowerCase().includes(lower) ||
          item.default_unit.toLowerCase().includes(lower) ||
          item.category_name.toLowerCase().includes(lower)
        : true;

      return matchCategory && matchSearch;
    });
  }, [items, selectedCategoryFilter, searchQuery]);

  // Statistik Metrik (4 StatCard)
  const stats: ItemStats = useMemo(() => {
    const totalItems = items.length;
    const totalCategories = categoriesHook.categories.length;
    const minStockItems = items.filter((i) => Number(i.min_stock_level) > 0).length;
    const activeItems = items.filter((i) => i.is_active).length;

    return {
      totalItems,
      totalCategories,
      minStockItems,
      activeItems,
    };
  }, [items, categoriesHook.categories]);

  // Handlers untuk Item
  const handleOpenCreateItem = () => {
    setItemToEdit(null);
    setIsItemFormModalOpen(true);
  };

  const handleOpenEditItem = (item: MasterItem) => {
    setItemToEdit(item);
    setIsItemFormModalOpen(true);
  };

  const handleOpenDeleteItem = (item: MasterItem) => {
    setItemToDelete(item);
    setIsItemDeleteModalOpen(true);
  };

  const handleItemSubmit = async (
    payload: CreateMasterItemPayload | UpdateMasterItemPayload
  ): Promise<void> => {
    try {
      setIsSubmittingItem(true);
      if (itemToEdit) {
        await updateMasterItem(itemToEdit.id, payload);
        showToast('Katalog barang berhasil diperbarui!');
      } else {
        await createMasterItem(payload);
        showToast('Barang baru berhasil ditambahkan ke katalog!');
      }
      setIsItemFormModalOpen(false);
      setItemToEdit(null);
      await loadItems();
      await categoriesHook.loadCategories();
    } catch (err: unknown) {
      throw new Error(extractErrorMessage(err));
    } finally {
      setIsSubmittingItem(false);
    }
  };

  const handleItemDelete = async (): Promise<void> => {
    if (!itemToDelete) return;
    try {
      setIsDeletingItem(true);
      await deleteMasterItem(itemToDelete.id);
      showToast('Barang berhasil dihapus dari katalog!');
      setIsItemDeleteModalOpen(false);
      setItemToDelete(null);
      await loadItems();
      await categoriesHook.loadCategories();
    } catch (err: unknown) {
      showToast(`Gagal menghapus: ${extractErrorMessage(err)}`);
    } finally {
      setIsDeletingItem(false);
    }
  };

  // Wrapper untuk Category Action dengan toast
  const handleCategorySubmitWithToast = async (
    payload: Parameters<typeof categoriesHook.handleCategorySubmit>[0]
  ) => {
    await categoriesHook.handleCategorySubmit(payload);
    showToast('Kategori barang berhasil disimpan!');
  };

  const handleCategoryDeleteWithToast = async () => {
    try {
      await categoriesHook.handleCategoryDelete();
      showToast('Kategori barang berhasil dihapus!');
    } catch (err: unknown) {
      showToast(`Gagal menghapus: ${extractErrorMessage(err)}`);
    }
  };

  return {
    activeTab,
    setActiveTab,
    items,
    filteredItems,
    isItemsLoading,
    searchQuery,
    setSearchQuery,
    selectedCategoryFilter,
    setSelectedCategoryFilter,
    toastMessage,
    itemsErrorMessage,
    loadItems,
    stats,

    // Item modal state & handlers
    isItemFormModalOpen,
    setIsItemFormModalOpen,
    itemToEdit,
    isItemDeleteModalOpen,
    setIsItemDeleteModalOpen,
    itemToDelete,
    isSubmittingItem,
    isDeletingItem,
    handleOpenCreateItem,
    handleOpenEditItem,
    handleOpenDeleteItem,
    handleItemSubmit,
    handleItemDelete,

    // Categories state & handlers
    categoriesHook,
    handleCategorySubmitWithToast,
    handleCategoryDeleteWithToast,
  };
};
