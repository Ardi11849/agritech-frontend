'use client';

import { useState, useEffect, useCallback } from 'react';
import { StockCardResponse, MovementType } from '../types';
import { getStockCard } from '../services/inventory.service';
import { extractErrorMessage } from '@/modules/core/utils';

export const useStockCard = (itemId: string | null) => {
  const [data, setData] = useState<StockCardResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [movementTypeFilter, setMovementTypeFilter] = useState<MovementType | ''>('');

  const loadStockCard = useCallback(async () => {
    if (!itemId) {
      setData(null);
      return;
    }
    try {
      setIsLoading(true);
      setErrorMessage('');
      const res = await getStockCard(itemId, {
        sort_order: sortOrder,
        movement_type: movementTypeFilter || undefined,
        limit: 100,
      });
      setData(res);
    } catch (err: unknown) {
      console.error('Failed to load stock card:', err);
      setErrorMessage(extractErrorMessage(err) || 'Gagal memuat kartu stok barang.');
    } finally {
      setIsLoading(false);
    }
  }, [itemId, sortOrder, movementTypeFilter]);

  useEffect(() => {
    if (!itemId) {
      return;
    }

    let isMounted = true;

    getStockCard(itemId, {
      sort_order: sortOrder,
      movement_type: movementTypeFilter || undefined,
      limit: 100,
    })
      .then((res) => {
        if (!isMounted) return;
        setData(res);
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        setErrorMessage(extractErrorMessage(err) || 'Gagal memuat kartu stok barang.');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [itemId, sortOrder, movementTypeFilter]);

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'));
  };

  return {
    data,
    isLoading,
    errorMessage,
    sortOrder,
    setSortOrder,
    toggleSortOrder,
    movementTypeFilter,
    setMovementTypeFilter,
    loadStockCard,
  };
};
