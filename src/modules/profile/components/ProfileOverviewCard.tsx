'use client';

import React from 'react';
import { FaEnvelope, FaCalendarAlt, FaClock, FaShieldAlt } from 'react-icons/fa';
import { StatusBadge } from '@/modules/core/components/ui/StatusBadge';
import { UserProfile } from '../types';

interface ProfileOverviewCardProps {
  profile: UserProfile;
}

const getInitials = (name: string, username: string): string => {
  const source = (name || '').trim() || (username || '').trim() || 'U';
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0].charAt(0)}${parts[1].charAt(0)}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
};

const formatDateShort = (iso?: string): string => {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const formatDateTime = (iso?: string): string => {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '-';
  return (
    d.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }) +
    ', ' +
    d.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }) +
    ' WIB'
  );
};

export const ProfileOverviewCard: React.FC<ProfileOverviewCardProps> = ({ profile }) => {
  const initials = getInitials(profile.name, profile.username);
  const displayName = profile.name?.trim() || profile.username || 'Pengguna';

  return (
    <div className="bg-[#141A28] border border-slate-800 rounded-2xl p-6 shadow-xs lg:sticky lg:top-24 space-y-6">
      {/* Avatar & Identity Header */}
      <div className="flex flex-col items-center text-center space-y-3">
        <div
          translate="no"
          className="notranslate w-20 h-20 rounded-full bg-[#064e3b] border-2 border-emerald-500/40 text-emerald-300 text-2xl font-bold flex items-center justify-center shadow-lg shadow-emerald-950/50 select-none"
        >
          {initials}
        </div>

        <div className="space-y-1 max-w-full">
          <h2
            translate="no"
            className="notranslate text-lg font-bold text-white tracking-tight truncate"
            title={displayName}
          >
            {displayName}
          </h2>
          <p
            translate="no"
            className="notranslate text-xs font-mono text-slate-400 truncate"
          >
            @{profile.username}
          </p>
        </div>

        <div className="flex items-center justify-center flex-wrap gap-2 pt-1">
          <span
            translate="no"
            className="notranslate px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 text-[11px] font-semibold uppercase tracking-wider"
          >
            {profile.role_name || 'OPERATOR'}
          </span>
          <StatusBadge
            status={profile.is_active ? 'success' : 'danger'}
            label={profile.is_active ? 'Aktif' : 'Nonaktif'}
            dot
            size="sm"
          />
        </div>
      </div>

      {/* Metadata Details */}
      <div className="border-t border-slate-800/80 pt-5 space-y-3.5 text-xs">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#080D1A] border border-slate-800 flex items-center justify-center text-emerald-400 flex-shrink-0">
            <FaEnvelope className="w-3.5 h-3.5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] text-slate-400">Alamat Email</p>
            <p
              translate="no"
              className="notranslate text-slate-200 font-medium truncate mt-0.5"
              title={profile.email || '-'}
            >
              {profile.email || '-'}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#080D1A] border border-slate-800 flex items-center justify-center text-sky-400 flex-shrink-0">
            <FaCalendarAlt className="w-3.5 h-3.5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] text-slate-400">Terdaftar Sejak</p>
            <p translate="no" className="notranslate text-slate-200 font-medium mt-0.5">
              {formatDateShort(profile.created_at)}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#080D1A] border border-slate-800 flex items-center justify-center text-amber-400 flex-shrink-0">
            <FaClock className="w-3.5 h-3.5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] text-slate-400">Terakhir Diperbarui</p>
            <p translate="no" className="notranslate text-slate-200 font-medium mt-0.5">
              {formatDateTime(profile.modify_at)}
            </p>
          </div>
        </div>
      </div>

      {/* JWT Self-Service Security Info Badge */}
      <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-2.5 text-xs">
        <FaShieldAlt className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <p className="font-semibold text-emerald-300">Akses Mandiri Aktif</p>
          <p className="text-[11px] text-emerald-300/80 leading-relaxed">
            Perubahan identitas &amp; kata sandi hanya berlaku untuk akun Anda sendiri dan terikat pada sesi login terverifikasi.
          </p>
        </div>
      </div>
    </div>
  );
};
