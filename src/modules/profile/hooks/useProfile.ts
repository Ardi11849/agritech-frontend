'use client';

import { useState, useEffect, useCallback } from 'react';
import { extractErrorMessage } from '@/modules/core/utils/error';
import { triggerGlobalToast } from '@/modules/core/context/ToastContext';
import { profileService } from '../services/profile.service';
import {
  UserProfile,
  UpdateProfilePayload,
  ChangePasswordPayload,
} from '../types';

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const fetchProfile = useCallback(async () => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const res = await profileService.getMyProfile();
      if (res.data) {
        setProfile(res.data);
      }
    } catch (err: unknown) {
      setFetchError(extractErrorMessage(err, 'Gagal memuat data profil akun.'));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    profileService
      .getMyProfile()
      .then((res) => {
        if (!isMounted) return;
        if (res.data) {
          setProfile(res.data);
        }
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        setFetchError(extractErrorMessage(err, 'Gagal memuat data profil akun.'));
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleUpdateProfile = async (payload: UpdateProfilePayload): Promise<void> => {
    setIsUpdatingProfile(true);
    try {
      const res = await profileService.updateMyProfile(payload);
      if (res.data) {
        setProfile(res.data);
      }
      triggerGlobalToast({
        type: 'success',
        message: 'Profil akun berhasil diperbarui!',
      });
    } catch (err: unknown) {
      const msg = extractErrorMessage(err, 'Gagal memperbarui profil akun.');
      throw new Error(msg);
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const handleChangePassword = async (payload: ChangePasswordPayload): Promise<void> => {
    setIsChangingPassword(true);
    try {
      await profileService.changeMyPassword(payload);
      triggerGlobalToast({
        type: 'success',
        message: 'Password berhasil diperbarui!',
      });
    } catch (err: unknown) {
      const msg = extractErrorMessage(err, 'Gagal memperbarui password.');
      throw new Error(msg);
    } finally {
      setIsChangingPassword(false);
    }
  };

  return {
    profile,
    isLoading,
    fetchError,
    isUpdatingProfile,
    isChangingPassword,
    refetch: fetchProfile,
    handleUpdateProfile,
    handleChangePassword,
  };
}
