import { useState, useEffect, useCallback } from 'react';
import {
  SessionItem,
  SessionListQuery,
  SessionKpi,
  CreateSessionPayload,
  CompleteHarvestPayload,
} from '../types';
import {
  getSessions,
  createSession,
  completeHarvest,
  deleteSession,
} from '../services/session.service';
import { getLocations } from '@/modules/masters/locations/services/location.service';
import { getPlants } from '@/modules/masters/plant/services/plant.service';
import { getInstallations } from '@/modules/masters/installations/services/installation.service';
import { LocationItem } from '@/modules/masters/locations/types';
import { PlantItem } from '@/modules/masters/plant/types';
import { InstallationItem } from '@/modules/masters/installations/types';

export function useSessions() {
  const [sessions, setSessions] = useState<SessionItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Reference data
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [plants, setPlants] = useState<PlantItem[]>([]);
  const [installations, setInstallations] = useState<InstallationItem[]>([]);

  // Filters
  const [filters, setFilters] = useState<SessionListQuery>({
    search: '',
    status: undefined,
    location_id: undefined,
  });

  const [kpi, setKpi] = useState<SessionKpi>({
    active_sessions: 0,
    active_total_holes: 0,
    active_estimated_yield_kg: 0,
    completed_sessions: 0,
    unreported_today_count: 0,
  });

  // Modal states
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isHarvestModalOpen, setIsHarvestModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState<SessionItem | null>(null);

  // Fetch Sessions
  const fetchSessions = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await getSessions(filters);
      setSessions(response.items || []);
      if (response.kpi) {
        setKpi(response.kpi);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Gagal memuat daftar sesi tanam';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    let isMounted = true;
    getSessions(filters)
      .then((response) => {
        if (!isMounted) return;
        setSessions(response.items || []);
        if (response.kpi) {
          setKpi(response.kpi);
        }
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        setError(err instanceof Error ? err.message : 'Gagal memuat daftar sesi tanam');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [filters]);

  useEffect(() => {
    let isMounted = true;
    Promise.all([
      getLocations({ is_active: true }),
      getPlants({ is_active: true }),
      getInstallations(),
    ])
      .then(([locs, plts, insts]) => {
        if (!isMounted) return;
        setLocations(locs || []);
        setPlants(plts || []);
        setInstallations(insts || []);
      })
      .catch((err) => {
        console.error('Failed to load reference data for sessions:', err);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Handlers
  const handleFilterChange = (newFilters: Partial<SessionListQuery>) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
    }));
  };

  const handleOpenCreateModal = () => {
    setIsCreateModalOpen(true);
  };

  const handleCloseCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  const handleCreateSession = async (payload: CreateSessionPayload) => {
    await createSession(payload);
    setIsCreateModalOpen(false);
    await fetchSessions();
  };

  const handleOpenHarvestModal = (session: SessionItem) => {
    setSelectedSession(session);
    setIsHarvestModalOpen(true);
  };

  const handleCloseHarvestModal = () => {
    setIsHarvestModalOpen(false);
    setSelectedSession(null);
  };

  const handleHarvestSession = async (payload: CompleteHarvestPayload) => {
    if (!selectedSession) return;
    await completeHarvest(selectedSession.id, payload);
    setIsHarvestModalOpen(false);
    setSelectedSession(null);
    await fetchSessions();
  };

  const handleOpenDeleteModal = (session: SessionItem) => {
    setSelectedSession(session);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setSelectedSession(null);
  };

  const handleDeleteSession = async () => {
    if (!selectedSession) return;
    try {
      await deleteSession(selectedSession.id);
      setIsDeleteModalOpen(false);
      setSelectedSession(null);
      await fetchSessions();
    } catch (err: unknown) {
      throw err;
    }
  };

  return {
    sessions,
    isLoading,
    error,
    filters,
    kpi,
    locations,
    plants,
    installations,
    // Modals
    isCreateModalOpen,
    isHarvestModalOpen,
    isDeleteModalOpen,
    selectedSession,
    // Actions
    handleFilterChange,
    handleOpenCreateModal,
    handleCloseCreateModal,
    handleCreateSession,
    handleOpenHarvestModal,
    handleCloseHarvestModal,
    handleHarvestSession,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleDeleteSession,
    refreshSessions: fetchSessions,
  };
}
