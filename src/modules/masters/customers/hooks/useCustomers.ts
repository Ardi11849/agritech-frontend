'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  CustomerItem,
  CreateCustomerPayload,
  UpdateCustomerPayload,
  CustomerStats,
} from '../types';
import {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from '../services/customer.service';
import { extractErrorMessage } from '@/modules/core/utils';

export const useCustomers = () => {
  const [customers, setCustomers] = useState<CustomerItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSegmentFilter, setSelectedSegmentFilter] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Modals state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [customerToEdit, setCustomerToEdit] = useState<CustomerItem | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState<CustomerItem | null>(null);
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
      const data = await getCustomers();
      setCustomers(data);
    } catch (err) {
      console.error('Failed to load customers:', err);
      setErrorMessage('Gagal memuat direktori pelanggan dari server.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    getCustomers()
      .then((data) => {
        if (isMounted) setCustomers(data);
      })
      .catch((err) => {
        console.error('Failed to load customers on mount:', err);
        if (isMounted) setErrorMessage('Gagal memuat direktori pelanggan dari server.');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Filtered customers berdasarkan pencarian & segmen pasar
  const filteredCustomers = useMemo(() => {
    return customers.filter((cus) => {
      const matchSegment = selectedSegmentFilter
        ? cus.category === selectedSegmentFilter
        : true;

      const lower = searchQuery.toLowerCase();
      const matchSearch = searchQuery.trim()
        ? cus.name.toLowerCase().includes(lower) ||
          cus.contact_person.toLowerCase().includes(lower) ||
          (cus.phone && cus.phone.toLowerCase().includes(lower)) ||
          cus.address.toLowerCase().includes(lower)
        : true;

      return matchSegment && matchSearch;
    });
  }, [customers, selectedSegmentFilter, searchQuery]);

  // Statistik Metrik (4 StatCard)
  const stats: CustomerStats = useMemo(() => {
    const totalCustomers = customers.length;
    const activeCustomers = customers.filter((c) => c.is_active).length;
    const uniqueCategories = new Set(customers.map((c) => c.category.trim()).filter(Boolean));
    const validContacts = customers.filter((c) => c.phone && c.phone.trim().length > 0).length;

    return {
      totalCustomers,
      activeCustomers,
      totalCategories: uniqueCategories.size,
      validContacts,
    };
  }, [customers]);

  // Handlers Modal
  const handleOpenCreate = () => {
    setCustomerToEdit(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEdit = (customer: CustomerItem) => {
    setCustomerToEdit(customer);
    setIsFormModalOpen(true);
  };

  const handleOpenDelete = (customer: CustomerItem) => {
    setCustomerToDelete(customer);
    setIsDeleteModalOpen(true);
  };

  const handleFormSubmit = async (
    payload: CreateCustomerPayload | UpdateCustomerPayload
  ): Promise<void> => {
    try {
      setIsSubmitting(true);
      if (customerToEdit) {
        await updateCustomer(customerToEdit.id, payload);
        showToast('Data pelanggan berhasil diperbarui!');
      } else {
        await createCustomer(payload);
        showToast('Pelanggan baru berhasil didaftarkan!');
      }
      setIsFormModalOpen(false);
      setCustomerToEdit(null);
      await loadData();
    } catch (err: unknown) {
      throw new Error(extractErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async (): Promise<void> => {
    if (!customerToDelete) return;
    try {
      setIsDeleting(true);
      await deleteCustomer(customerToDelete.id);
      showToast('Pelanggan berhasil dihapus!');
      setIsDeleteModalOpen(false);
      setCustomerToDelete(null);
      await loadData();
    } catch (err: unknown) {
      showToast(`Gagal menghapus: ${extractErrorMessage(err)}`);
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    customers,
    filteredCustomers,
    isLoading,
    searchQuery,
    setSearchQuery,
    selectedSegmentFilter,
    setSelectedSegmentFilter,
    toastMessage,
    errorMessage,
    loadData,
    stats,

    isFormModalOpen,
    setIsFormModalOpen,
    customerToEdit,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    customerToDelete,
    isSubmitting,
    isDeleting,

    handleOpenCreate,
    handleOpenEdit,
    handleOpenDelete,
    handleFormSubmit,
    handleDeleteConfirm,
  };
};
