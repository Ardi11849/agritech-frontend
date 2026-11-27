'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  SupplierItem,
  CreateSupplierPayload,
  UpdateSupplierPayload,
  SupplierStats,
} from '../types';
import {
  getSuppliers,
  createSupplier,
  updateSupplier,
  deleteSupplier,
} from '../services/supplier.service';
import { extractErrorMessage } from '@/modules/core/utils';

export const useSuppliers = () => {
  const [suppliers, setSuppliers] = useState<SupplierItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Modals state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [supplierToEdit, setSupplierToEdit] = useState<SupplierItem | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [supplierToDelete, setSupplierToDelete] = useState<SupplierItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3500);
  };

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorMessage('');
      const data = await getSuppliers();
      setSuppliers(data);
    } catch (err) {
      console.error('Failed to load suppliers:', err);
      setErrorMessage('Gagal memuat direktori pemasok dari server.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    getSuppliers()
      .then((data) => {
        if (isMounted) setSuppliers(data);
      })
      .catch((err) => {
        console.error('Failed to load suppliers on mount:', err);
        if (isMounted) setErrorMessage('Gagal memuat direktori pemasok dari server.');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Filtered suppliers berdasarkan pencarian & kategori
  const filteredSuppliers = useMemo(() => {
    return suppliers.filter((sup) => {
      const matchCategory = selectedCategoryFilter
        ? sup.category === selectedCategoryFilter
        : true;

      const lower = searchQuery.toLowerCase();
      const matchSearch = searchQuery.trim()
        ? sup.name.toLowerCase().includes(lower) ||
          sup.contact_person.toLowerCase().includes(lower) ||
          (sup.phone && sup.phone.toLowerCase().includes(lower)) ||
          sup.address.toLowerCase().includes(lower)
        : true;

      return matchCategory && matchSearch;
    });
  }, [suppliers, selectedCategoryFilter, searchQuery]);

  // Statistik Metrik (4 StatCard)
  const stats: SupplierStats = useMemo(() => {
    const totalSuppliers = suppliers.length;
    const activeSuppliers = suppliers.filter((s) => s.is_active).length;
    const uniqueCategories = new Set(suppliers.map((s) => s.category.trim()).filter(Boolean));
    const validContacts = suppliers.filter((s) => s.phone && s.phone.trim().length > 0).length;

    return {
      totalSuppliers,
      activeSuppliers,
      totalCategories: uniqueCategories.size,
      validContacts,
    };
  }, [suppliers]);

  // Handlers Modal
  const handleOpenCreate = () => {
    setSupplierToEdit(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEdit = (supplier: SupplierItem) => {
    setSupplierToEdit(supplier);
    setIsFormModalOpen(true);
  };

  const handleOpenDelete = (supplier: SupplierItem) => {
    setSupplierToDelete(supplier);
    setIsDeleteModalOpen(true);
  };

  const handleFormSubmit = async (
    payload: CreateSupplierPayload | UpdateSupplierPayload
  ): Promise<void> => {
    try {
      setIsSubmitting(true);
      if (supplierToEdit) {
        await updateSupplier(supplierToEdit.id, payload);
        showToast('Data pemasok berhasil diperbarui!');
      } else {
        await createSupplier(payload);
        showToast('Pemasok baru berhasil didaftarkan!');
      }
      setIsFormModalOpen(false);
      setSupplierToEdit(null);
      await loadData();
    } catch (err: unknown) {
      throw new Error(extractErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async (): Promise<void> => {
    if (!supplierToDelete) return;
    try {
      setIsDeleting(true);
      await deleteSupplier(supplierToDelete.id);
      showToast('Pemasok berhasil dihapus!');
      setIsDeleteModalOpen(false);
      setSupplierToDelete(null);
      await loadData();
    } catch (err: unknown) {
      showToast(`Gagal menghapus: ${extractErrorMessage(err)}`);
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    suppliers,
    filteredSuppliers,
    isLoading,
    searchQuery,
    setSearchQuery,
    selectedCategoryFilter,
    setSelectedCategoryFilter,
    toastMessage,
    errorMessage,
    loadData,
    stats,

    isFormModalOpen,
    setIsFormModalOpen,
    supplierToEdit,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    supplierToDelete,
    isSubmitting,
    isDeleting,

    handleOpenCreate,
    handleOpenEdit,
    handleOpenDelete,
    handleFormSubmit,
    handleDeleteConfirm,
  };
};
