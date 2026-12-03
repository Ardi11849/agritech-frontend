"use client"
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as FaIcons from 'react-icons/fa';
import * as LuIcons from 'react-icons/lu';
import { ModuleGroup } from '@/modules/auth/types/role';
import { logoutAction } from '@/modules/auth/actions/auth.actions';
import { updateToken } from '@/modules/core/api/axios';
import { renderIconElement } from '@/modules/core/utils';
import { useLanguage, NoTranslate } from '../i18n';

interface SidebarProps {
  moduleGroups: ModuleGroup[];
  isOpen: boolean;
  onClose: () => void;
  user?: {
    username: string;
    roleName: string;
  };
}

export const Sidebar = ({ moduleGroups, isOpen, onClose, user }: SidebarProps) => {
  const pathname = usePathname();
  const { t, translateTerm } = useLanguage();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({});

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      updateToken(undefined);
      await logoutAction();
    } catch (error) {
      console.error("Logout error:", error);
      setIsLoggingOut(false);
    }
  };

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const isPathActive = (path: string): boolean => {
    if (!path) return false;
    const norm = path.startsWith('/') ? path.toLowerCase() : `/${path.toLowerCase()}`;
    const cur = pathname.toLowerCase();
    return cur === norm || cur.startsWith(`${norm}/`);
  };

  const activeGroups = moduleGroups.filter((g) => {
    if (!g.is_active) return false;
    const visibleModules = (g.module || []).filter(
      (m) => m.is_active && m.path?.toLowerCase() !== '/dashboard'
    );
    return visibleModules.length > 0;
  });
  const isDashboardPinnedActive = pathname === '/dashboard' || pathname === '/dashboard/';
  const isProfileActive = pathname === '/profile' || pathname === '/profile/';

  const formatModuleName = (name: string) => {
    if (!name) return '';
    return name.replace(/\b\w/g, (c) => c.toUpperCase());
  };

  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-50 w-[260px] border-r border-[#1e293b]
        flex flex-col shadow-2xl transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:h-full lg:max-h-full lg:flex-shrink-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}
      style={{ backgroundColor: '#111827' }}
    >
      {/* Brand Header */}
      <div className="p-6 flex items-center justify-between border-b border-slate-800/40">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-emerald-500/20">
            A
          </div>
          <NoTranslate as="h2" className="text-xl font-bold text-white tracking-wide">
            Agri<span className="text-emerald-400">Tech</span>
          </NoTranslate>
        </Link>
        <button
          onClick={onClose}
          className="lg:hidden p-2 text-slate-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
        >
          <FaIcons.FaTimes className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-6 scrollbar-hide space-y-5">
        {/* User Profile Card (Clickable Link to /profile) */}
        <Link
          href="/profile"
          title={t('manage_profile')}
          onClick={() => { if (window.innerWidth < 1024) onClose(); }}
          className={`p-3.5 rounded-xl flex items-center space-x-3 border transition-all cursor-pointer group ${
            isProfileActive
              ? 'border-emerald-500/50 bg-emerald-500/10 ring-1 ring-emerald-500/20'
              : 'border-slate-800/80 bg-[#1e293b]/70 hover:border-emerald-500/40 hover:bg-[#1e293b]'
          }`}
        >
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-emerald-300 font-bold bg-[#064e3b] border border-emerald-500/30 flex-shrink-0">
            <FaIcons.FaUserAlt className="w-3.5 h-3.5" />
          </div>
          <div className="flex-1 overflow-hidden">
            <NoTranslate
              as="p"
              className="text-sm font-semibold text-slate-100 truncate"
              title={user?.username || "User"}
            >
              {user?.username || "User"}
            </NoTranslate>
            <NoTranslate
              as="p"
              className="text-[10px] text-slate-400 font-medium tracking-wider truncate uppercase"
            >
              {user?.roleName || "OPERATOR"}
            </NoTranslate>
          </div>
          <FaIcons.FaChevronRight
            className={`w-3 h-3 flex-shrink-0 transition-all ${
              isProfileActive
                ? 'text-emerald-400 translate-x-0.5'
                : 'text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5'
            }`}
          />
        </Link>

        {/* Pinned Dashboard Menu (PRD AC-2) */}
        <div>
          <h3 className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
            {t('main_navigation')}
          </h3>
          <Link
            href="/dashboard"
            onClick={() => { if (window.innerWidth < 1024) onClose(); }}
            className={`flex items-center space-x-3 px-3.5 py-2.5 text-sm rounded-xl transition-all duration-200 ${isDashboardPinnedActive
                ? 'text-emerald-400 bg-emerald-500/10 font-semibold border-l-2 border-emerald-400 shadow-sm shadow-emerald-500/10'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/40 border-l-2 border-transparent'
              }`}
          >
            <LuIcons.LuLayoutDashboard className={`w-5 h-5 ${isDashboardPinnedActive ? 'text-emerald-400' : 'text-slate-400'}`} />
            <span className="truncate" title="Dashboard">{t('dashboard')}</span>
          </Link>
        </div>

        {/* Dynamic Navigation Groups */}
        <div className="space-y-5">
          {activeGroups.length === 0 ? (
            <div className="px-4 py-6 text-center text-xs text-slate-500 bg-slate-800/20 rounded-xl border border-slate-800/40">
              Belum ada modul yang ditugaskan untuk role ini
            </div>
          ) : (
            activeGroups.map((group) => (
              <div key={group.id} className="space-y-1.5">
                {/* Group Title */}
                <h3 className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  {translateTerm(group.name)}
                </h3>

                {/* Modules in Group */}
                <div className="space-y-1">
                  {group.module?.filter((m) => m.is_active && m.path?.toLowerCase() !== '/dashboard').map((module) => {
                    const childModules = (module.children || module.sub_modules || []).filter((m) => m.is_active);
                    const hasChildren = childModules.length > 0;
                    const isChildActive = childModules.some((c) => isPathActive(c.path));
                    const isSelfActive = isPathActive(module.path);
                    const isParentActive = isChildActive || isSelfActive;

                    // Auto-expanded if active child or explicitly opened in local state (PRD Section 3.1)
                    const isExpanded = openAccordions[module.id] !== undefined
                      ? openAccordions[module.id]
                      : isParentActive;

                    const cleanIcon = module.icon ? module.icon.replace(/\s+/g, '') : '';
                    const rawDisplayName = formatModuleName(module.name);
                    const displayName = translateTerm(rawDisplayName);

                    if (hasChildren) {
                      return (
                        <div key={module.id} className="space-y-1">
                          <button
                            onClick={() => toggleAccordion(module.id)}
                            className={`w-full flex items-center justify-between px-3.5 py-2 text-sm rounded-lg transition-all duration-200 cursor-pointer ${isParentActive
                                ? 'text-emerald-300 font-medium bg-emerald-500/5 border-l-2 border-emerald-400'
                                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border-l-2 border-transparent'
                              }`}
                          >
                            <div className="flex items-center space-x-3 truncate">
                              <div className={isParentActive ? 'text-emerald-400' : 'text-slate-500'}>
                                {renderIconElement(cleanIcon, isParentActive ? 'w-5 h-5 text-emerald-400' : 'w-5 h-5 text-slate-500')}
                              </div>
                              <span className="truncate" title={displayName}>{displayName}</span>
                            </div>
                            <FaIcons.FaChevronRight
                              className={`w-3 h-3 text-slate-500 transition-transform duration-200 ${isExpanded ? 'rotate-90 text-emerald-400' : ''
                                }`}
                            />
                          </button>

                          {isExpanded && (
                            <div className="pl-8 pr-1 space-y-1 animate-in slide-in-from-top-1 fade-in duration-200">
                              {childModules.map((child) => {
                                const childPath = child.path.startsWith('/') ? child.path : `/${child.path}`;
                                const isSubActive = isPathActive(child.path);
                                const rawChildDisplayName = formatModuleName(child.name);
                                const childDisplayName = translateTerm(rawChildDisplayName);
                                return (
                                  <Link
                                    key={child.id}
                                    href={childPath.toLowerCase()}
                                    onClick={() => { if (window.innerWidth < 1024) onClose(); }}
                                    className={`flex items-center space-x-2.5 px-3 py-1.5 text-xs rounded-lg transition-all duration-150 ${isSubActive
                                        ? 'text-emerald-400 bg-emerald-500/10 font-semibold'
                                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
                                      }`}
                                  >
                                    <span className={`w-1.5 h-1.5 rounded-full ${isSubActive ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                                    <span className="truncate" title={childDisplayName}>{childDisplayName}</span>
                                  </Link>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    }

                    // Single Module Item (Direct Link)
                    const modulePath = module.path.startsWith('/') ? module.path : `/${module.path}`;
                    const isActive = isSelfActive;

                    return (
                      <Link
                        key={module.id}
                        href={modulePath.toLowerCase()}
                        onClick={() => { if (window.innerWidth < 1024) onClose(); }}
                        className={`flex items-center space-x-3 px-3.5 py-2 text-sm rounded-lg transition-all duration-200 ${isActive
                            ? 'text-emerald-400 bg-emerald-500/10 font-medium border-l-2 border-emerald-400'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border-l-2 border-transparent'
                          }`}
                      >
                        <div className={isActive ? 'text-emerald-400' : 'text-slate-500'}>
                          {renderIconElement(cleanIcon, isActive ? 'w-5 h-5 text-emerald-400' : 'w-5 h-5 text-slate-500')}
                        </div>
                        <span className="truncate" title={displayName}>{displayName}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Footer / Logout */}
      <div className="p-4 border-t border-[#1e293b]">
        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
        >
          <FaIcons.FaSignOutAlt className="w-5 h-5 text-red-400" />
          <span>{isLoggingOut ? `${t('sign_out')}...` : t('sign_out')}</span>
        </button>
      </div>
    </aside>
  );
};
