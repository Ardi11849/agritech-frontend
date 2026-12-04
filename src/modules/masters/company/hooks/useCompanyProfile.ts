'use client';

import { useState, useEffect, useCallback } from 'react';
import { extractErrorMessage } from '@/modules/core/utils/error';
import { triggerGlobalToast } from '@/modules/core/context/ToastContext';
import { companyService } from '../services/company.service';
import { CompanyProfile, UpdateCompanyProfilePayload } from '../types';

export function useCompanyProfile() {
  const [profile, setProfile] = useState<CompanyProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchProfile = useCallback(async () => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const res = await companyService.getCompanyProfile();
      if (res.data) {
        setProfile(res.data);
      }
    } catch (err: unknown) {
      setFetchError(extractErrorMessage(err, 'Gagal memuat identitas & rekening usaha.'));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    companyService
      .getCompanyProfile()
      .then((res) => {
        if (!isMounted) return;
        if (res.data) {
          setProfile(res.data);
        }
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        setFetchError(extractErrorMessage(err, 'Gagal memuat identitas & rekening usaha.'));
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleUpdateProfile = async (
    payload: UpdateCompanyProfilePayload
  ): Promise<void> => {
    setIsSubmitting(true);
    try {
      const res = await companyService.updateCompanyProfile(payload);
      if (res.data) {
        setProfile(res.data);
      }
      triggerGlobalToast({
        type: 'success',
        message: 'Identitas & rekening usaha berhasil diperbarui!',
      });
    } catch (err: unknown) {
      const msg = extractErrorMessage(err, 'Gagal memperbarui identitas & rekening usaha.');
      throw new Error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    profile,
    isLoading,
    fetchError,
    isSubmitting,
    refetch: fetchProfile,
    handleUpdateProfile,
  };
}
