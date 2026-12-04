'use client';

import React from 'react';
import Link from 'next/link';
import { FaArrowRight, FaSignInAlt } from 'react-icons/fa';
import { useLanguage } from '@/modules/core/i18n';

export const FinalCtaSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-950/70 via-[#141A28] to-teal-950/60 border border-emerald-500/25 rounded-3xl p-8 sm:p-12 lg:p-14 text-center shadow-2xl shadow-black/40">
        {/* Subtle Ambient Glow */}
        <div
          aria-hidden="true"
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/15 rounded-full blur-[120px] pointer-events-none"
        />

        <div className="relative z-10 max-w-2xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            {t('cta_final_title')}
          </h2>
          <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
            {t('cta_final_subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-3">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 transition-all transform hover:scale-[1.02] shadow-xl shadow-emerald-600/30 text-sm sm:text-base cursor-pointer"
            >
              <span>{t('open_dashboard')}</span>
              <FaArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/login"
              className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-slate-200 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 transition-colors text-sm sm:text-base cursor-pointer"
            >
              <FaSignInAlt className="w-4 h-4 text-emerald-400" />
              <span>{t('login_portal')}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
