import { useState, useEffect, useCallback } from 'react';
import {
  DailyReadingItem,
  SessionDailyReadingsResponse,
  CreateDailyReadingPayload,
} from '../types';
import {
  getReadingsBySessionId,
  createDailyReading,
  deleteDailyReading,
} from '../services/daily-reading.service';

export function useSessionDailyReadings(sessionId: string) {
  const [data, setData] = useState<SessionDailyReadingsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Modals
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedReading, setSelectedReading] = useState<DailyReadingItem | null>(null);

  const fetchSessionReadings = useCallback(async () => {
    if (!sessionId) return;
    setIsLoading(true);
    setError(null);
    try {
      const response = await getReadingsBySessionId(sessionId);
      setData(response);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Gagal memuat riwayat data harian');
    } finally {
      setIsLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    if (!sessionId) return;
    let isMounted = true;
    getReadingsBySessionId(sessionId)
      .then((response) => {
        if (!isMounted) return;
        setData(response);
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        setError(err instanceof Error ? err.message : 'Gagal memuat riwayat data harian');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [sessionId]);

  const handleOpenFormModal = () => {
    setIsFormModalOpen(true);
  };

  const handleCloseFormModal = () => {
    setIsFormModalOpen(false);
  };

  const handleCreateReading = async (payload: CreateDailyReadingPayload) => {
    await createDailyReading(payload);
    await fetchSessionReadings();
  };

  const handleOpenDeleteModal = (reading: DailyReadingItem) => {
    setSelectedReading(reading);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setSelectedReading(null);
  };

  const handleDeleteReading = async () => {
    if (!selectedReading) return;
    await deleteDailyReading(selectedReading.id);
    await fetchSessionReadings();
  };

  // Last reading
  const lastReading = data?.readings && data.readings.length > 0 ? data.readings[0] : null;

  return {
    session: data?.session,
    readings: data?.readings || [],
    meta: data?.meta,
    lastReading,
    isLoading,
    error,
    // Modal states
    isFormModalOpen,
    isDeleteModalOpen,
    selectedReading,
    // Actions
    handleOpenFormModal,
    handleCloseFormModal,
    handleCreateReading,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleDeleteReading,
    refreshReadings: fetchSessionReadings,
  };
}
