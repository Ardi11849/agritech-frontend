'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  InstallationItem,
  CreateInstallationPayload,
  InstallationStats,
} from '../types';
import { LocationItem } from '@/modules/masters/locations/types';
import {
  getInstallations,
  createInstallation,
  updateInstallation,
  deleteInstallation,
} from '../services/installation.service';
import { getLocations } from '@/modules/masters/locations/services/location.service';
import { extractErrorMessage } from '@/modules/core/utils';

export const useInstallations = () => {
  const searchParams = useSearchParams();
  const initialLocationFilter = searchParams.get('location_id') || 'all';

  const [installations, setInstallations] = useState<InstallationItem[]>([]);
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocationId, setSelectedLocationId] = useState<string>(initialLocationFilter);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [toastMessage, setToastMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Modals state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [installationToEdit, setInstallationToEdit] = useState<InstallationItem | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [installationToDelete, setInstallationToDelete] = useState<InstallationItem | null>(null);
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
      const [fetchedInstalls, fetchedLocations] = await Promise.all([
        getInstallations(),
        getLocations(),
      ]);
      setInstallations(fetchedInstalls);
      setLocations(fetchedLocations);
    } catch (err) {
      console.error('Failed to load installations/locations:', err);
      setErrorMessage('Gagal memuat data unit instalasi dari server.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    Promise.all([getInstallations(), getLocations()])
      .then(([installs, locs]) => {
        if (isMounted) {
          setInstallations(installs);
          setLocations(locs);
        }
      })
      .catch((err) => {
        console.error('Failed to load installations on mount:', err);
        if (isMounted) setErrorMessage('Gagal memuat data unit instalasi dari server.');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Filtered installations
  const filteredInstallations = useMemo(() => {
    return installations.filter((item) => {
      // Filter Lokasi
      if (selectedLocationId !== 'all' && item.location_id !== selectedLocationId) {
        return false;
      }
      // Filter Status
      if (selectedStatus !== 'all' && item.status !== selectedStatus) {
        return false;
      }
      // Filter Search
      if (searchQuery.trim()) {
        const lower = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(lower);
        const matchesLocation = item.location_name?.toLowerCase().includes(lower);
        const matchesNotes = item.notes?.toLowerCase().includes(lower);
        if (!matchesName && !matchesLocation && !matchesNotes) {
          return false;
        }
      }
      return true;
    });
  }, [installations, selectedLocationId, selectedStatus, searchQuery]);

  // Statistik 4 StatCards (PRD Section 6.1)
  const stats: InstallationStats = useMemo(() => {
    const totalUnits = installations.length;
    let activeUnits = 0;
    let maintUnits = 0;
    let activeHoles = 0;

    installations.forEach((ins) => {
      if (ins.status === 'Active') {
        activeUnits++;
        activeHoles += Number(ins.capacity_holes) || 0;
      } else if (ins.status === 'Maintenance') {
        maintUnits++;
      }
    });

    return {
      totalUnits,
      activeUnits,
      maintUnits,
      activeHoles,
    };
  }, [installations]);

  const handleOpenCreate = () => {
    setInstallationToEdit(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEdit = (installation: InstallationItem) => {
    setInstallationToEdit(installation);
    setIsFormModalOpen(true);
  };

  const handleOpenDelete = (installation: InstallationItem) => {
    setInstallationToDelete(installation);
    setIsDeleteModalOpen(true);
  };

  const handleFormSubmit = async (payload: CreateInstallationPayload) => {
    setIsSubmitting(true);
    try {
      if (installationToEdit) {
        const updated = await updateInstallation(installationToEdit.id, payload);
        showToast(`Unit ${updated.name} berhasil diperbarui!`);
      } else {
        const created = await createInstallation(payload);
        showToast(`Unit ${created.name} berhasil ditambahkan!`);
      }
      setIsFormModalOpen(false);
      await loadData();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!installationToDelete) return;
    setIsDeleting(true);
    try {
      await deleteInstallation(installationToDelete.id);
      showToast(`Unit ${installationToDelete.name} berhasil dihapus!`);
      setIsDeleteModalOpen(false);
      setInstallationToDelete(null);
      await loadData();
    } catch (err: unknown) {
      alert(extractErrorMessage(err, 'Gagal menghapus unit instalasi.'));
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    installations,
    filteredInstallations,
    locations,
    isLoading,
    searchQuery,
    setSearchQuery,
    selectedLocationId,
    setSelectedLocationId,
    selectedStatus,
    setSelectedStatus,
    stats,
    toastMessage,
    errorMessage,
    loadData,
    // Modals
    isFormModalOpen,
    setIsFormModalOpen,
    installationToEdit,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    installationToDelete,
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
