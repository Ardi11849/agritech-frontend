'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { LocationItem, CreateLocationPayload, LocationStats } from '../types';
import {
  getLocations,
  createLocation,
  updateLocation,
  deleteLocation,
} from '../services/location.service';
import { extractErrorMessage } from '@/modules/core/utils';

export const useLocations = () => {
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Modals state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [locationToEdit, setLocationToEdit] = useState<LocationItem | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [locationToDelete, setLocationToDelete] = useState<LocationItem | null>(null);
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
      const data = await getLocations();
      setLocations(data);
    } catch (err) {
      console.error('Failed to load locations:', err);
      setErrorMessage('Gagal memuat data lokasi kebun dari server.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    getLocations()
      .then((data) => {
        if (isMounted) setLocations(data);
      })
      .catch((err) => {
        console.error('Failed to load locations on mount:', err);
        if (isMounted) setErrorMessage('Gagal memuat data lokasi kebun dari server.');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredLocations = useMemo(() => {
    if (!searchQuery.trim()) return locations;
    const lower = searchQuery.toLowerCase();
    return locations.filter(
      (loc) =>
        loc.name.toLowerCase().includes(lower) ||
        (loc.manager_name && loc.manager_name.toLowerCase().includes(lower)) ||
        (loc.address && loc.address.toLowerCase().includes(lower))
    );
  }, [locations, searchQuery]);

  // Statistik 3 StatCard (PRD Section 2.1 & 5.1)
  const stats: LocationStats = useMemo(() => {
    const totalLocations = locations.length;
    const totalInstallations = locations.reduce(
      (acc, l) => acc + (Number(l.installation_count) || 0),
      0
    );
    const totalCapacityHoles = locations.reduce(
      (acc, l) => acc + (Number(l.total_capacity_holes) || 0),
      0
    );
    const activeCapacityHoles = locations.reduce(
      (acc, l) => acc + (Number(l.active_capacity_holes) || 0),
      0
    );

    return {
      totalLocations,
      totalInstallations,
      totalCapacityHoles,
      activeCapacityHoles,
    };
  }, [locations]);

  const handleOpenCreate = () => {
    setLocationToEdit(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEdit = (location: LocationItem) => {
    setLocationToEdit(location);
    setIsFormModalOpen(true);
  };

  const handleOpenDelete = (location: LocationItem) => {
    setLocationToDelete(location);
    setIsDeleteModalOpen(true);
  };

  const handleFormSubmit = async (payload: CreateLocationPayload) => {
    setIsSubmitting(true);
    try {
      if (locationToEdit) {
        const updated = await updateLocation(locationToEdit.id, payload);
        showToast(`Lokasi ${updated.name} berhasil diperbarui!`);
      } else {
        const created = await createLocation(payload);
        showToast(`Lokasi ${created.name} berhasil ditambahkan!`);
      }
      setIsFormModalOpen(false);
      await loadData();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!locationToDelete) return;
    setIsDeleting(true);
    try {
      await deleteLocation(locationToDelete.id);
      showToast(`Lokasi ${locationToDelete.name} berhasil dihapus!`);
      setIsDeleteModalOpen(false);
      setLocationToDelete(null);
      await loadData();
    } catch (err: unknown) {
      alert(extractErrorMessage(err, 'Gagal menghapus lokasi kebun.'));
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    locations,
    filteredLocations,
    isLoading,
    searchQuery,
    setSearchQuery,
    stats,
    toastMessage,
    errorMessage,
    loadData,
    // Modals
    isFormModalOpen,
    setIsFormModalOpen,
    locationToEdit,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    locationToDelete,
    isSubmitting,
    isDeleting,
    // Handlers
    handleOpenCreate,
    handleOpenEdit,
    handleOpenDelete,
    handleFormSubmit,
    handleDeleteConfirm,
  };
};
