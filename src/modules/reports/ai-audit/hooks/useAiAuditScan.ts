// agritech-frontend/src/modules/reports/ai-audit/hooks/useAiAuditScan.ts
'use client';

import { useState, useEffect, useCallback } from 'react';
import { runAiAuditScan } from '../services/ai-audit.service';
import { AiAuditStats, AiAuditInsight } from '../../types';

export const useAiAuditScan = () => {
  const [stats, setStats] = useState<AiAuditStats | null>(null);
  const [insights, setInsights] = useState<AiAuditInsight[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchScan = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Selalu ambil seluruh anomali agar categoryCounts dan filter sisi client lengkap
      const res = await runAiAuditScan();
      if (res && res.data) {
        setStats(res.data.stats);
        setInsights(res.data.insights || []);
      } else {
        setStats(null);
        setInsights([]);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menjalankan pemindaian AI Anomali';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const triggerScan = async () => {
    setIsScanning(true);
    await fetchScan();
    setIsScanning(false);
  };

  useEffect(() => {
    let isMounted = true;
    runAiAuditScan()
      .then((res) => {
        if (!isMounted) return;
        if (res && res.data) {
          setStats(res.data.stats);
          setInsights(res.data.insights || []);
        } else {
          setStats(null);
          setInsights([]);
        }
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        const msg = err instanceof Error ? err.message : 'Gagal menjalankan pemindaian AI Anomali';
        setError(msg);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    stats,
    insights,
    isLoading,
    isScanning,
    error,
    refetch: fetchScan,
    triggerScan,
  };
};
