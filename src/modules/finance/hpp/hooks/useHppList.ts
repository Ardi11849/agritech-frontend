'use client';

import { useState, useEffect, useCallback } from 'react';
import { extractErrorMessage } from '@/modules/core/utils/error';
import { get, ApiResponse } from '@/modules/core/api/axios';
import { hppService } from '../services/hpp.service';
import { HppSessionItem, HppSummaryKPI } from '../types';

export interface DropdownLocation {
  id: string;
  name: string;
}

export function useHppList() {
  const [items, setItems] = useState<HppSessionItem[]>([]);
  const [kpi, setKpi] = useState<HppSummaryKPI>({
    total_cumulative_hpp: 0,
    total_cumulative_revenue: 0,
    total_cumulative_shipping_subsidy: 0,
    total_cumulative_net_profit: 0,
    average_profit_margin_percent: 0,
    profitable_sessions_count: 0,
    loss_sessions_count: 0,
  });
  const [locations, setLocations] = useState<DropdownLocation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  const [filterStatus, setFilterStatus] = useState<'' | 'Active' | 'Completed'>('');

  // Debounce search query ~300ms untuk mencegah pemanggilan API per karakter (QA MINOR-FE-01)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchHppData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await hppService.getHppAnalysis({
        location_id: filterLocation || undefined,
        status: filterStatus || undefined,
        search: debouncedSearch.trim() || undefined,
      });

      if (res.data) {
        setItems(res.data.items || []);
        if (res.data.kpi) {
          setKpi(res.data.kpi);
        }
      }
    } catch (err: unknown) {
      setError(extractErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, [filterLocation, filterStatus, debouncedSearch]);

  useEffect(() => {
    let isMounted = true;
    get<ApiResponse<Array<{ id: string; name: string; is_active?: boolean }>>>('/api/v1/masters/locations?is_active=true')
      .then((res) => {
        if (isMounted && res.data) {
          setLocations(res.data.filter((l) => l.is_active !== false));
        }
      })
      .catch(() => {
        // Non-blocking fallback
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    hppService
      .getHppAnalysis({
        location_id: filterLocation || undefined,
        status: filterStatus || undefined,
        search: debouncedSearch.trim() || undefined,
      })
      .then((res) => {
        if (!isMounted) return;
        if (res.data) {
          setItems(res.data.items || []);
          if (res.data.kpi) {
            setKpi(res.data.kpi);
          }
        }
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        setError(extractErrorMessage(err));
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [filterLocation, filterStatus, debouncedSearch]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setFilterLocation('');
    setFilterStatus('');
  };

  return {
    items,
    kpi,
    locations,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    filterLocation,
    setFilterLocation,
    filterStatus,
    setFilterStatus,
    handleResetFilters,
    refreshHppData: fetchHppData,
  };
}
