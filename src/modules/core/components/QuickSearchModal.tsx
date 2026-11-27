'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { FaSearch, FaTimes, FaChevronRight, FaCompass, FaTerminal } from 'react-icons/fa';
import { ModuleGroup } from '@/modules/auth/types/role';
import { renderIconElement } from '../utils/icon';
import {
  flattenModuleGroups,
  searchNavigationModules,
} from '../utils/navigationSearch';
import { useLanguage, NoTranslate } from '../i18n';

export interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  moduleGroups: ModuleGroup[];
  isLoading?: boolean;
}

/**
 * Global Quick Menu Search (Ctrl + K) Command Palette
 * Mencari seluruh menu/modul lintas 5 pilar navigasi secara bilingual (ID & EN).
 */
export const QuickSearchModal = ({
  isOpen,
  onClose,
  moduleGroups = [],
  isLoading = false,
}: QuickSearchModalProps) => {
  const router = useRouter();
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [prevQuery, setPrevQuery] = useState(query);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Reset selectedIndex saat query berubah menggunakan pure pattern "adjust state while rendering"
  if (query !== prevQuery) {
    setPrevQuery(query);
    setSelectedIndex(0);
  }

  // Flatten pohon moduleGroups
  const flatItems = useMemo(() => {
    return flattenModuleGroups(moduleGroups);
  }, [moduleGroups]);

  // Filter & ranking hasil pencarian bilingual
  const filteredResults = useMemo(() => {
    return searchNavigationModules(flatItems, query, lang);
  }, [flatItems, query, lang]);

  // Autofocus input saat modal terbuka
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  // Scroll otomatis ke item yang aktif saat navigasi keyboard
  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.querySelector('[data-selected="true"]') as HTMLElement | null;
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex]);

  // Navigasi keyboard (ArrowDown, ArrowUp, Enter, Escape)
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }

    if (filteredResults.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredResults.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredResults.length) % filteredResults.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filteredResults[selectedIndex];
      if (target) {
        handleSelect(target.path);
      }
    }
  };

  const handleSelect = (path: string) => {
    onClose();
    router.push(path);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-8 sm:pt-20 px-3 sm:px-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      data-modal-type="quick-search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-[#141A28] border border-slate-800/90 shadow-2xl overflow-hidden flex flex-col max-h-[85vh] sm:max-h-[75vh] animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Bar */}
        <div className="p-4 sm:p-4.5 border-b border-slate-800/80 flex items-center gap-3 bg-[#0E1524]">
          <FaSearch className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search_placeholder')}
            className="w-full text-sm sm:text-base bg-transparent text-white placeholder-slate-500 focus:outline-none"
          />
          {query ? (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <FaTimes className="w-4 h-4" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono text-slate-400 bg-slate-800/80 border border-slate-700/60">
              ESC
            </kbd>
          )}
        </div>

        {/* Results List or States */}
        <div ref={listRef} className="flex-1 overflow-y-auto p-2 sm:p-3 space-y-1.5 scrollbar-thin">
          {isLoading ? (
            // Loading Skeleton Shimmer
            <div className="space-y-2 p-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-16 rounded-xl bg-slate-800/40 border border-slate-800/60 animate-pulse flex items-center gap-3 px-4"
                >
                  <div className="w-8 h-8 rounded-lg bg-slate-700/50" />
                  <div className="space-y-1.5 flex-1">
                    <div className="w-1/3 h-3.5 bg-slate-700/50 rounded" />
                    <div className="w-1/2 h-2.5 bg-slate-700/40 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredResults.length === 0 ? (
            // Empty State
            <div className="py-12 px-4 text-center space-y-2.5">
              <div className="w-12 h-12 rounded-2xl bg-slate-800/40 border border-slate-800 flex items-center justify-center mx-auto text-slate-500">
                <FaCompass className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-slate-300">
                {t('no_matching_menu')} &quot;<span className="text-emerald-400">{query}</span>&quot;
              </p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                {t('try_other_keywords')}
              </p>
            </div>
          ) : (
            // Results List
            <>
              <div className="px-3 pt-1 pb-2 flex items-center justify-between text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                <span>{t('menu_search_results')}</span>
                <span className="font-mono text-emerald-400">
                  {filteredResults.length} {t('modules_found')}
                </span>
              </div>

              {filteredResults.map((item, index) => {
                const isSelected = index === selectedIndex;
                const displayName = lang === 'en' ? item.nameEn : item.nameId;

                return (
                  <div
                    key={item.id}
                    data-selected={isSelected}
                    onClick={() => handleSelect(item.path)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`group p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#064e3b]/30 border-emerald-500/40 text-white shadow-sm shadow-emerald-500/10'
                        : 'bg-slate-900/40 border-slate-800/70 text-slate-300 hover:bg-slate-800/40 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {renderIconElement(item.icon, 'w-4 h-4')}
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm truncate text-white">
                            {displayName}
                          </span>
                          {item.nameEn !== item.nameId && (
                            <span className="text-[11px] text-slate-500 truncate hidden sm:inline">
                              ({lang === 'en' ? item.nameId : item.nameEn})
                            </span>
                          )}
                        </div>

                        {/* Breadcrumb Trail Highlight */}
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5 truncate">
                          <span className="text-emerald-400 font-medium">
                            {item.breadcrumb}
                          </span>
                          <span className="text-slate-600">›</span>
                          <NoTranslate className="text-[11px] font-mono text-slate-500">
                            {item.path}
                          </NoTranslate>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      {isSelected ? (
                        <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          <FaTerminal className="w-2.5 h-2.5" />
                          <span>{t('selected_hint')}</span>
                        </span>
                      ) : null}
                      <FaChevronRight
                        className={`w-3 h-3 transition-transform ${
                          isSelected ? 'text-emerald-400 translate-x-0.5' : 'text-slate-600'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>

        {/* Footer Navigation Hints */}
        <div className="p-3 bg-[#0B1121] border-t border-slate-800/80 px-4 flex items-center justify-between text-[11px] text-slate-400">
          <span className="hidden sm:inline">{t('nav_hints')}</span>
          <span className="sm:hidden text-center w-full">Tekan item untuk membuka</span>
          <span className="hidden sm:inline font-mono text-slate-500">Quick Palette 5 Pillars</span>
        </div>
      </div>
    </div>
  );
};
