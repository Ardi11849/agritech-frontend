'use client';

import { useState, useEffect, useCallback } from 'react';
import { extractErrorMessage } from '@/modules/core/utils/error';
import { hppService } from '../services/hpp.service';
import { RHPPDetailReport } from '../types';

export function useHppDetail(sessionId: string) {
  const [report, setReport] = useState<RHPPDetailReport | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLockModalOpen, setIsLockModalOpen] = useState(false);

  const fetchDetail = useCallback(async () => {
    if (!sessionId) return;
    setIsLoading(true);
    setError(null);
    try {
      const res = await hppService.getRhppDetail(sessionId);
      if (res.data) {
        setReport(res.data);
      }
    } catch (err: unknown) {
      setError(extractErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    if (!sessionId) return;
    let isMounted = true;
    hppService
      .getRhppDetail(sessionId)
      .then((res) => {
        if (!isMounted) return;
        if (res.data) {
          setReport(res.data);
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
  }, [sessionId]);

  const handleLockSnapshot = async () => {
    if (!sessionId) return;
    setIsSubmitting(true);
    setError(null);
    try {
      const res = await hppService.lockHppSnapshot(sessionId);
      if (res.data) {
        setReport(res.data);
      }
      setIsLockModalOpen(false);
    } catch (err: unknown) {
      const msg = extractErrorMessage(err);
      setError(msg);
      throw new Error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    report,
    isLoading,
    isSubmitting,
    error,
    isLockModalOpen,
    setIsLockModalOpen,
    handleLockSnapshot,
    refreshDetail: fetchDetail,
  };
}
