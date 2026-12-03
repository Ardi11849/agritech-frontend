'use client';

import React from 'react';
import { FaSync } from 'react-icons/fa';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { useProfile } from '../hooks/useProfile';
import { ProfileOverviewCard } from '../components/ProfileOverviewCard';
import { EditProfileForm } from '../components/EditProfileForm';
import { ChangePasswordForm } from '../components/ChangePasswordForm';

export const ProfileView: React.FC = () => {
  const {
    profile,
    isLoading,
    fetchError,
    isUpdatingProfile,
    isChangingPassword,
    refetch,
    handleUpdateProfile,
    handleChangePassword,
  } = useProfile();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profil & Keamanan Akun"
        description="Kelola informasi identitas pribadi dan keamanan kata sandi akun Anda secara mandiri"
        breadcrumbItems={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Profil Saya' },
        ]}
      />

      {/* Loading State: 2-Column Skeleton Shimmer */}
      {isLoading && !profile && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-pulse">
          <div className="lg:col-span-4 h-80 rounded-2xl bg-slate-800/40 border border-slate-800/60" />
          <div className="lg:col-span-8 space-y-6">
            <div className="h-64 rounded-2xl bg-slate-800/40 border border-slate-800/60" />
            <div className="h-72 rounded-2xl bg-slate-800/40 border border-slate-800/60" />
          </div>
        </div>
      )}

      {/* Error State: Failed to load profile */}
      {!isLoading && fetchError && !profile && (
        <div className="p-6 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-center space-y-3 max-w-lg mx-auto my-8">
          <p className="text-sm font-bold text-rose-200">Gagal Memuat Profil Akun</p>
          <p className="text-xs text-rose-300/90 leading-relaxed">{fetchError}</p>
          <button
            type="button"
            onClick={refetch}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white transition-colors cursor-pointer"
          >
            <FaSync className="w-3 h-3" />
            <span>Coba Muat Ulang</span>
          </button>
        </div>
      )}

      {/* Default State: 2-Column Layout */}
      {profile && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (1/3): Identity Overview */}
          <div className="lg:col-span-4">
            <ProfileOverviewCard profile={profile} />
          </div>

          {/* Right Column (2/3): Forms */}
          <div className="lg:col-span-8 space-y-6">
            <EditProfileForm
              key={`${profile.user_id}-${profile.name}-${profile.email}-${profile.modify_at}`}
              profile={profile}
              isSubmitting={isUpdatingProfile}
              onSubmit={handleUpdateProfile}
            />

            <ChangePasswordForm
              isSubmitting={isChangingPassword}
              onSubmit={handleChangePassword}
            />
          </div>
        </div>
      )}
    </div>
  );
};
