// agritech-frontend/src/modules/reports/summary/hooks/useCashflowSummary.ts
'use client';

import { useState, useEffect, useCallback } from 'react';
import { getCashflowSummary } from '../services/summary.service';
import { CashflowSummaryQuery, CashflowSummaryResponse, CashflowTypeFilter } from '../../types';

export const useCashflowSummary = (initialQuery?: CashflowSummaryQuery) => {
  const [data, setData] = useState<CashflowSummaryResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Filter States
  const now = new Date();
  const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
  const todayStr = now.toISOString().split('T')[0];

  const [startDate, setStartDate] = useState<string>(initialQuery?.start_date || firstDayOfMonth);
  const [endDate, setEndDate] = useState<string>(initialQuery?.end_date || todayStr);
  const [locationId, setLocationId] = useState<string>(initialQuery?.location_id || '');
  const [typeFilter, setTypeFilter] = useState<CashflowTypeFilter>(initialQuery?.type_filter || 'ALL');
  const [realizedOnly, setRealizedOnly] = useState<boolean>(initialQuery?.realized_only ?? true);
  const [search, setSearch] = useState<string>(initialQuery?.search || '');

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await getCashflowSummary({
        start_date: startDate || undefined,
        end_date: endDate || undefined,
        location_id: locationId || undefined,
        type_filter: typeFilter,
        realized_only: realizedOnly,
        search: search || undefined,
      });

      if (res && res.data) {
        setData(res.data);
      } else {
        setData(null);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal memuat ringkasan arus kas';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, [startDate, endDate, locationId, typeFilter, realizedOnly, search]);

  useEffect(() => {
    let isMounted = true;
    getCashflowSummary({
      start_date: startDate || undefined,
      end_date: endDate || undefined,
      location_id: locationId || undefined,
      type_filter: typeFilter,
      realized_only: realizedOnly,
      search: search || undefined,
    })
      .then((res) => {
        if (!isMounted) return;
        if (res && res.data) {
          setData(res.data);
        } else {
          setData(null);
        }
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        const msg = err instanceof Error ? err.message : 'Gagal memuat ringkasan arus kas';
        setError(msg);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [startDate, endDate, locationId, typeFilter, realizedOnly, search]);

  const handleResetFilters = () => {
    setStartDate(firstDayOfMonth);
    setEndDate(todayStr);
    setLocationId('');
    setTypeFilter('ALL');
    setRealizedOnly(true);
    setSearch('');
  };

  return {
    data,
    isLoading,
    error,
    refetch: fetchData,
    filters: {
      startDate,
      setStartDate,
      endDate,
      setEndDate,
      locationId,
      setLocationId,
      typeFilter,
      setTypeFilter,
      realizedOnly,
      setRealizedOnly,
      search,
      setSearch,
      handleResetFilters,
    },
  };
};
