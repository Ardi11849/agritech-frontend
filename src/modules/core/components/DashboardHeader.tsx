'use client';

import React, { useState, useEffect, useMemo, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaBell, FaSearch, FaBars, FaChevronRight } from 'react-icons/fa';
import { ModuleGroup } from '@/modules/auth/types/role';
import { LanguageSwitcher } from './LanguageSwitcher';
import { QuickSearchModal } from './QuickSearchModal';
import { useLanguage, NoTranslate } from '../i18n';

export interface DashboardHeaderProps {
  onMenuClick: () => void;
  moduleGroups?: ModuleGroup[];
  user?: {
    username: string;
    roleName: string;
  };
}

export const DashboardHeader = ({
  onMenuClick,
  moduleGroups = [],
  user,
}: DashboardHeaderProps) => {
  const pathname = usePathname();
  const { lang, t } = useLanguage();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const isMounted = useSyncExternalStore(
    () => () => { },
    () => true,
    () => false
  );

  const isMac = useMemo(() => {
    if (!isMounted) return false;
    return typeof navigator !== 'undefined' && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
  }, [isMounted]);

  const formattedDate = useMemo(() => {
    if (!isMounted) return '';
    return new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }, [isMounted, lang]);

  // Global Ctrl + K / Cmd + K shortcut listener with Modal Collision Guard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        // Modal collision guard (Edge case #4): jangan merebut fokus jika ada modal form lain aktif
        const openModal = document.querySelector('[role="dialog"]:not([data-modal-type="quick-search"])');
        if (openModal) return;

        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Format breadcrumbs from pathname
  const breadcrumbSegments = useMemo(() => {
    if (!pathname || pathname === '/' || pathname === '/dashboard') {
      return [
        { label: t('dashboard'), href: '/dashboard' },
        { label: t('overview'), href: undefined },
      ];
    }

    const segments = pathname.split('/').filter(Boolean);
    const crumbs: { label: string; href?: string }[] = [{ label: t('dashboard'), href: '/dashboard' }];

    let accumulatedPath = '';
    segments.forEach((seg, idx) => {
      accumulatedPath += `/${seg}`;
      if (seg.toLowerCase() === 'dashboard' && idx === 0) return;

      let formattedLabel =
        seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, ' ');

      // Format akronim & identifier khusus (HPP, SOP, Profile, dsb.)
      if (seg.toLowerCase() === 'hpp') {
        formattedLabel = 'HPP';
      } else if (seg.toLowerCase() === 'sop') {
        formattedLabel = 'SOP';
      } else if (seg.toLowerCase() === 'profile') {
        formattedLabel = t('my_profile');
      } else if (seg.startsWith('ses_') || (seg.length > 20 && !seg.includes('-'))) {
        formattedLabel = 'Detail Sesi';
      }

      // If pointing to pillar roots without standalone index, redirect to primary child
      let href: string | undefined = idx === segments.length - 1 ? undefined : accumulatedPath;
      if (href === '/masters') {
        href = '/masters/plant';
      } else if (href === '/production') {
        href = '/production/sessions';
      } else if (href === '/plan') {
        href = '/plan/sop';
      } else if (href === '/finance') {
        href = '/finance/purchases';
      }

      crumbs.push({
        label: formattedLabel,
        href,
      });
    });

    return crumbs;
  }, [pathname, t]);

  return (
    <>
      <header
        className="h-16 flex-shrink-0 border-b border-[#1e293b] flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30 shadow-md backdrop-blur-md"
        style={{ backgroundColor: '#0B1121' }}
      >
        {/* Left: Mobile Toggle & Breadcrumbs */}
        <div className="flex items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 -ml-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            aria-label="Buka Menu"
          >
            <FaBars className="w-5 h-5" />
          </button>

          {/* Dynamic Breadcrumbs */}
          <nav className="flex items-center space-x-1.5 text-xs sm:text-sm overflow-hidden text-ellipsis whitespace-nowrap">
            {breadcrumbSegments.map((item, idx) => {
              const isLast = idx === breadcrumbSegments.length - 1;
              return (
                <React.Fragment key={idx}>
                  {idx > 0 && <FaChevronRight className="w-2.5 h-2.5 text-slate-600 flex-shrink-0" />}
                  {item.href && !isLast ? (
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-emerald-400 transition-colors font-medium truncate"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-slate-200 font-semibold truncate">
                      {item.label}
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        </div>

        {/* Right: Operational Date, System Status, Quick Search, LanguageSwitcher & Profile */}
        <div className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0 ml-4">
          {/* Operational Date (Desktop) */}
          {formattedDate && (
            <div className="hidden xl:flex items-center text-xs text-slate-400 font-medium px-3 py-1.5 rounded-lg bg-[#141A28] border border-slate-800">
              <span>📅 {formattedDate}</span>
            </div>
          )}

          {/* Connectivity Status Badge */}
          <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="hidden md:inline">{t('system_online')}</span>
            <span className="md:hidden">Online</span>
          </div>

          {/* Global Quick Menu Search Trigger (Desktop Chip Bar) */}
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="hidden lg:flex items-center justify-between w-52 xl:w-60 flex-shrink-0 px-3 py-1.5 border border-slate-800 rounded-xl bg-[#141A28] text-xs text-slate-400 hover:border-slate-700 hover:text-slate-200 transition-all cursor-pointer shadow-xs group"
            title="Pencarian Cepat Menu (Ctrl + K)"
          >
            <div className="flex items-center gap-2 min-w-0">
              <FaSearch className="w-3 h-3 text-slate-500 group-hover:text-emerald-400 transition-colors flex-shrink-0" />
              <span className="truncate">{t('search_menu')}</span>
            </div>
            <kbd className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono text-slate-400 bg-slate-800/80 border border-slate-700/60 flex-shrink-0 ml-2">
              {isMac ? '⌘K' : 'Ctrl K'}
            </kbd>
          </button>

          {/* Search Trigger (Mobile Icon Button) */}
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="lg:hidden p-2 text-slate-400 hover:text-emerald-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            aria-label="Cari Menu"
          >
            <FaSearch className="w-4 h-4" />
          </button>

          {/* Language Switcher [🇮🇩 ID | 🇬🇧 EN] */}
          <LanguageSwitcher variant="compact" />

          {/* Notification Bell */}
          <button
            className="relative p-2 text-slate-400 hover:text-emerald-400 transition-colors rounded-full hover:bg-slate-800 cursor-pointer"
            aria-label="Notifikasi"
          >
            <FaBell className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-[#0B1121]" />
          </button>

          {/* Mini Profile Indicator (Clickable Link to /profile) */}
          <Link
            href="/profile"
            title={t('profile_security_title')}
            aria-label={t('profile_security_title')}
            className={`w-8 h-8 rounded-full bg-[#064e3b] border flex items-center justify-center text-emerald-300 font-bold text-xs shadow-xs transition-all cursor-pointer ${
              pathname === '/profile' || pathname === '/profile/'
                ? 'ring-2 ring-emerald-400 border-emerald-400'
                : 'border-emerald-500/30 hover:ring-2 hover:ring-emerald-400/50 hover:border-emerald-400'
            }`}
          >
            <NoTranslate>
              {user?.username ? user.username.charAt(0).toUpperCase() : 'A'}
            </NoTranslate>
          </Link>
        </div>
      </header>

      {/* Global Command Palette Search Modal */}
      <QuickSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        moduleGroups={moduleGroups}
      />
    </>
  );
};


