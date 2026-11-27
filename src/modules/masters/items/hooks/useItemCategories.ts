'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ItemCategoryItem,
  CreateItemCategoryPayload,
  UpdateItemCategoryPayload,
} from '../types';
import {
  getItemCategories,
  createItemCategory,
  updateItemCategory,
  deleteItemCategory,
} from '../services/category.service';
import { extractErrorMessage } from '@/modules/core/utils';

export const useItemCategories = (onRefreshItems?: () => void) => {
  const [categories, setCategories] = useState<ItemCategoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Modals state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [categoryToEdit, setCategoryToEdit] = useState<ItemCategoryItem | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<ItemCategoryItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadCategories = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorMessage('');
      const data = await getItemCategories();
      setCategories(data);
    } catch (err) {
      console.error('Failed to load item categories:', err);
      setErrorMessage('Gagal memuat daftar kategori barang dari server.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    getItemCategories()
      .then((data) => {
        if (isMounted) setCategories(data);
      })
      .catch((err) => {
        console.error('Failed to load categories on mount:', err);
        if (isMounted) setErrorMessage('Gagal memuat daftar kategori barang dari server.');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return categories;
    const lower = searchQuery.toLowerCase();
    return categories.filter(
      (c) =>
        c.name.toLowerCase().includes(lower) ||
        (c.description && c.description.toLowerCase().includes(lower))
    );
  }, [categories, searchQuery]);

  const handleOpenCreateCategory = () => {
    setCategoryToEdit(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEditCategory = (cat: ItemCategoryItem) => {
    setCategoryToEdit(cat);
    setIsFormModalOpen(true);
  };

  const handleOpenDeleteCategory = (cat: ItemCategoryItem) => {
    setCategoryToDelete(cat);
    setIsDeleteModalOpen(true);
  };

  const handleCategorySubmit = async (
    payload: CreateItemCategoryPayload | UpdateItemCategoryPayload
  ): Promise<void> => {
    try {
      setIsSubmitting(true);
      if (categoryToEdit) {
        await updateItemCategory(categoryToEdit.id, payload);
      } else {
        await createItemCategory(payload);
      }
      setIsFormModalOpen(false);
      setCategoryToEdit(null);
      await loadCategories();
      if (onRefreshItems) onRefreshItems();
    } catch (err: unknown) {
      throw new Error(extractErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCategoryDelete = async (): Promise<void> => {
    if (!categoryToDelete) return;
    try {
      setIsDeleting(true);
      await deleteItemCategory(categoryToDelete.id);
      setIsDeleteModalOpen(false);
      setCategoryToDelete(null);
      await loadCategories();
      if (onRefreshItems) onRefreshItems();
    } catch (err: unknown) {
      throw new Error(extractErrorMessage(err));
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    categories,
    filteredCategories,
    isLoading,
    searchQuery,
    setSearchQuery,
    errorMessage,
    loadCategories,
    isFormModalOpen,
    setIsFormModalOpen,
    categoryToEdit,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    categoryToDelete,
    isSubmitting,
    isDeleting,
    handleOpenCreateCategory,
    handleOpenEditCategory,
    handleOpenDeleteCategory,
    handleCategorySubmit,
    handleCategoryDelete,
  };
};
