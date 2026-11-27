import { useState, useEffect, useCallback, useMemo } from 'react';
import { SessionOverviewItem, UnreportedSessionItem } from '../types';
import { getSessionsOverview, getUnreportedToday } from '../services/daily-reading.service';

export function useDailyReadings() {
  const [sessions, setSessions] = useState<SessionOverviewItem[]>([]);
  const [unreportedSessions, setUnreportedSessions] = useState<UnreportedSessionItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'reported' | 'unreported'>('all');

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [overviewData, unreportedData] = await Promise.all([
        getSessionsOverview(),
        getUnreportedToday(),
      ]);
      setSessions(overviewData || []);
      setUnreportedSessions(unreportedData || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Gagal memuat data monitoring');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    Promise.all([
      getSessionsOverview(),
      getUnreportedToday(),
    ])
      .then(([overviewData, unreportedData]) => {
        if (!isMounted) return;
        setSessions(overviewData || []);
        setUnreportedSessions(unreportedData || []);
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        setError(err instanceof Error ? err.message : 'Gagal memuat data monitoring');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredSessions = useMemo(() => {
    return sessions.filter((s) => {
      const matchSearch =
        s.session_name.toLowerCase().includes(search.toLowerCase()) ||
        (s.batch_code && s.batch_code.toLowerCase().includes(search.toLowerCase())) ||
        (s.plant_name && s.plant_name.toLowerCase().includes(search.toLowerCase())) ||
        (s.installation_name && s.installation_name.toLowerCase().includes(search.toLowerCase()));

      if (!matchSearch) return false;

      if (statusFilter === 'reported') return s.has_reported_today;
      if (statusFilter === 'unreported') return !s.has_reported_today;
      return true;
    });
  }, [sessions, search, statusFilter]);

  const stats = useMemo(() => {
    const totalActive = sessions.length;
    const reportedToday = sessions.filter((s) => s.has_reported_today).length;
    const pendingToday = sessions.filter((s) => !s.has_reported_today).length;
    const reportingRate = totalActive > 0 ? Math.round((reportedToday / totalActive) * 100) : 0;

    return {
      totalActive,
      reportedToday,
      pendingToday,
      reportingRate,
    };
  }, [sessions]);

  return {
    sessions: filteredSessions,
    unreportedSessions,
    isLoading,
    error,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    stats,
    refreshData: fetchData,
  };
}
