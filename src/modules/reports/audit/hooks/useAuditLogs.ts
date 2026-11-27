// agritech-frontend/src/modules/reports/audit/hooks/useAuditLogs.ts
'use client';

import { useState, useEffect, useCallback } from 'react';
import { getAuditLogs } from '../services/audit.service';
import { AuditLogItem, AuditAction, AuditLogQuery } from '../../types';

export const useAuditLogs = (initialQuery?: AuditLogQuery) => {
  const [items, setItems] = useState<AuditLogItem[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [module, setModule] = useState<string>(initialQuery?.module || '');
  const [action, setAction] = useState<AuditAction | undefined>(initialQuery?.action);
  const [username, setUsername] = useState<string>(initialQuery?.username || '');
  const [search, setSearch] = useState<string>(initialQuery?.search || '');
  const [startDate, setStartDate] = useState<string>(initialQuery?.start_date || '');
  const [endDate, setEndDate] = useState<string>(initialQuery?.end_date || '');
  const [limit, setLimit] = useState<number>(initialQuery?.limit || 200);
  const [offset, setOffset] = useState<number>(initialQuery?.offset || 0);

  const fetchLogs = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await getAuditLogs({
        module: module || undefined,
        action: action || undefined,
        username: username || undefined,
        search: search || undefined,
        start_date: startDate || undefined,
        end_date: endDate || undefined,
        limit,
        offset,
      });

      if (res && res.data) {
        setItems(res.data.items || []);
        setTotalCount(res.data.total_count || 0);
      } else {
        setItems([]);
        setTotalCount(0);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal memuat jejak audit sistem';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, [module, action, username, search, startDate, endDate, limit, offset]);

  useEffect(() => {
    let isMounted = true;
    getAuditLogs({
      module: module || undefined,
      action: action || undefined,
      username: username || undefined,
      search: search || undefined,
      start_date: startDate || undefined,
      end_date: endDate || undefined,
      limit,
      offset,
    })
      .then((res) => {
        if (!isMounted) return;
        if (res && res.data) {
          setItems(res.data.items || []);
          setTotalCount(res.data.total_count || 0);
        } else {
          setItems([]);
          setTotalCount(0);
        }
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        const msg = err instanceof Error ? err.message : 'Gagal memuat jejak audit sistem';
        setError(msg);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [module, action, username, search, startDate, endDate, limit, offset]);

  const handleResetFilters = () => {
    setModule('');
    setAction(undefined);
    setUsername('');
    setSearch('');
    setStartDate('');
    setEndDate('');
    setOffset(0);
  };

  return {
    items,
    totalCount,
    isLoading,
    error,
    refetch: fetchLogs,
    filters: {
      module,
      setModule,
      action,
      setAction,
      username,
      setUsername,
      search,
      setSearch,
      startDate,
      setStartDate,
      endDate,
      setEndDate,
      limit,
      setLimit,
      offset,
      setOffset,
      handleResetFilters,
    },
  };
};
