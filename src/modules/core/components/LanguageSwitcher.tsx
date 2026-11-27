'use client';

import React from 'react';
import { useLanguage } from '../i18n';

export interface LanguageSwitcherProps {
  variant?: 'compact' | 'floating';
  className?: string;
}

const IndonesiaFlag = () => (
  <svg
    className="w-4 h-3 rounded-[2px] overflow-hidden shadow-xs flex-shrink-0 border border-slate-700/60"
    viewBox="0 0 640 480"
    aria-hidden="true"
  >
    <rect width="640" height="240" fill="#E70011" />
    <rect y="240" width="640" height="240" fill="#FFFFFF" />
  </svg>
);

const UkFlag = () => (
  <svg
    className="w-4 h-3 rounded-[2px] overflow-hidden shadow-xs flex-shrink-0 border border-slate-700/60"
    viewBox="0 0 60 30"
    aria-hidden="true"
  >
    <clipPath id="uk-clip"><path d="M0,0 v30 h60 v-30 z" /></clipPath>
    <clipPath id="uk-diag"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
    <g clipPath="url(#uk-clip)">
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#uk-diag)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#FFFFFF" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </g>
  </svg>
);

/**
 * Segmented Toggle Pill Pengalih Bahasa [ID | EN]
 * Menggunakan bendera SVG lintas-platform (mencegah bug emoji Windows GB/ID),
 * dilindungi notranslate agar tidak terjemahkan ke 'PENGENAL' / 'DI DALAM'.
 */
export const LanguageSwitcher = ({
  variant = 'compact',
  className = '',
}: LanguageSwitcherProps) => {
  const { lang, setLang } = useLanguage();

  if (variant === 'floating') {
    return (
      <div
        translate="no"
        className={`notranslate inline-flex items-center p-1 rounded-xl bg-[#141A28]/90 border border-slate-700/80 shadow-lg backdrop-blur-md transition-all select-none ${className}`}
        role="group"
        aria-label="Pilih Bahasa / Select Language"
      >
        <button
          type="button"
          onClick={() => setLang('id')}
          translate="no"
          className={`notranslate flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${lang === 'id'
              ? 'bg-[#064e3b] text-emerald-300 border border-emerald-500/40 shadow-sm shadow-emerald-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
            }`}
          title="Bahasa Indonesia"
        >
          <IndonesiaFlag />
          <span translate="no" className="notranslate tracking-wide">ID</span>
        </button>

        <button
          type="button"
          onClick={() => setLang('en')}
          translate="no"
          className={`notranslate flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${lang === 'en'
              ? 'bg-[#064e3b] text-emerald-300 border border-emerald-500/40 shadow-sm shadow-emerald-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
            }`}
          title="English"
        >
          <UkFlag />
          <span translate="no" className="notranslate tracking-wide">EN</span>
        </button>
      </div>
    );
  }

  // Varian Default: Compact (Topbar Header & Navbar)
  return (
    <div
      translate="no"
      className={`notranslate inline-flex items-center h-8 p-0.5 rounded-xl bg-[#141A28] border border-slate-800 shadow-sm transition-all select-none ${className}`}
      role="group"
      aria-label="Pilih Bahasa / Select Language"
    >
      <button
        type="button"
        onClick={() => setLang('id')}
        translate="no"
        className={`notranslate h-full flex items-center gap-1.5 px-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${lang === 'id'
            ? 'bg-[#064e3b] text-emerald-300 border border-emerald-500/40 shadow-xs'
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        title="Bahasa Indonesia"
      >
        <IndonesiaFlag />
        <span translate="no" className="notranslate tracking-wide">ID</span>
      </button>

      <button
        type="button"
        onClick={() => setLang('en')}
        translate="no"
        className={`notranslate h-full flex items-center gap-1.5 px-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${lang === 'en'
            ? 'bg-[#064e3b] text-emerald-300 border border-emerald-500/40 shadow-xs'
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        title="English"
      >
        <UkFlag />
        <span translate="no" className="notranslate tracking-wide">EN</span>
      </button>
    </div>
  );
};
