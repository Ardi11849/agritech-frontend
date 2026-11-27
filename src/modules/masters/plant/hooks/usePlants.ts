'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { PlantItem, CreatePlantPayload, PlantStats } from '../types';
import {
  getPlants,
  createPlant,
  updatePlant,
  deletePlant,
} from '../services/plant.service';
import { extractErrorMessage } from '@/modules/core/utils';

export const usePlants = () => {
  const [plants, setPlants] = useState<PlantItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Modals state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [plantToEdit, setPlantToEdit] = useState<PlantItem | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [plantDetail, setPlantDetail] = useState<PlantItem | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [plantToDelete, setPlantToDelete] = useState<PlantItem | null>(null);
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
      const data = await getPlants();
      setPlants(data);
    } catch (err) {
      console.error('Failed to load plants:', err);
      setErrorMessage('Gagal memuat katalog tanaman dari server.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    getPlants()
      .then((data) => {
        if (isMounted) setPlants(data);
      })
      .catch((err) => {
        console.error('Failed to load plants on mount:', err);
        if (isMounted) setErrorMessage('Gagal memuat katalog tanaman dari server.');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Filtered plants based on search query
  const filteredPlants = useMemo(() => {
    if (!searchQuery.trim()) return plants;
    const lower = searchQuery.toLowerCase();
    return plants.filter(
      (p) =>
        p.name.toLowerCase().includes(lower) ||
        (p.variety && p.variety.toLowerCase().includes(lower))
    );
  }, [plants, searchQuery]);

  // Statistik ringkasan (PRD Section 2.1 & 4.1)
  const stats: PlantStats = useMemo(() => {
    const totalPlants = plants.length;
    if (totalPlants === 0) {
      return {
        totalPlants: 0,
        avgGrowthDays: 0,
        avgTargetYield: 0,
        avgIdealPh: '5.50 - 6.50',
      };
    }

    const sumDays = plants.reduce((acc, p) => acc + (Number(p.growth_est_days) || 0), 0);
    const sumYield = plants.reduce((acc, p) => acc + (Number(p.target_yield_per_hole) || 0), 0);
    const avgMinPh =
      plants.reduce((acc, p) => acc + (Number(p.ideal_min_ph) || 5.5), 0) / totalPlants;
    const avgMaxPh =
      plants.reduce((acc, p) => acc + (Number(p.ideal_max_ph) || 6.5), 0) / totalPlants;

    return {
      totalPlants,
      avgGrowthDays: Math.round(sumDays / totalPlants),
      avgTargetYield: Math.round((sumYield / totalPlants) * 100) / 100,
      avgIdealPh: `${avgMinPh.toFixed(2)} - ${avgMaxPh.toFixed(2)}`,
    };
  }, [plants]);

  const handleOpenCreate = () => {
    setPlantToEdit(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEdit = (plant: PlantItem) => {
    setPlantToEdit(plant);
    setIsFormModalOpen(true);
  };

  const handleOpenDetail = (plant: PlantItem) => {
    setPlantDetail(plant);
    setIsDetailModalOpen(true);
  };

  const handleOpenDelete = (plant: PlantItem) => {
    setPlantToDelete(plant);
    setIsDeleteModalOpen(true);
  };

  const handleFormSubmit = async (payload: CreatePlantPayload) => {
    setIsSubmitting(true);
    try {
      if (plantToEdit) {
        const updated = await updatePlant(plantToEdit.id, payload);
        showToast(`Profil ${updated.name} berhasil diperbarui!`);
      } else {
        const created = await createPlant(payload);
        showToast(`Profil ${created.name} berhasil ditambahkan!`);
      }
      setIsFormModalOpen(false);
      await loadData();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!plantToDelete) return;
    setIsDeleting(true);
    try {
      await deletePlant(plantToDelete.id);
      showToast(`Profil tanaman ${plantToDelete.name} berhasil dihapus!`);
      setIsDeleteModalOpen(false);
      setPlantToDelete(null);
      await loadData();
    } catch (err: unknown) {
      alert(extractErrorMessage(err, 'Gagal menghapus profil tanaman.'));
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    plants,
    filteredPlants,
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
    plantToEdit,
    isDetailModalOpen,
    setIsDetailModalOpen,
    plantDetail,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    plantToDelete,
    isSubmitting,
    isDeleting,
    // Handlers
    handleOpenCreate,
    handleOpenEdit,
    handleOpenDetail,
    handleOpenDelete,
    handleFormSubmit,
    handleDeleteConfirm,
  };
};
