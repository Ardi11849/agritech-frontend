'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FaArrowRight, FaLeaf, FaLayerGroup, FaCogs, FaShieldAlt } from 'react-icons/fa';
import { useLanguage, NoTranslate } from '@/modules/core/i18n';

export const HeroSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const isEn = lang === 'en';
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center overflow-hidden">
      {/* Ambient Glows */}
      <div className="absolute -top-20 left-1/4 w-96 h-96 bg-emerald-500/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Diagonal Masked Right-Side Hero Visual */}
      <div className="absolute top-0 right-0 bottom-0 w-full md:w-3/5 lg:w-7/12 pointer-events-none z-0 overflow-hidden">
        <div className="relative w-full h-full">
          <div
            className="absolute inset-0 w-full h-full transform md:-rotate-1 lg:-rotate-2 scale-105 origin-top-right transition-transform duration-1000 ease-out"
            style={{
              clipPath: 'polygon(12% 0, 100% 0, 100% 100%, 0% 100%)',
            }}
          >
            {!imgFailed && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                className="w-full h-full object-cover object-center filter brightness-[0.85] contrast-[1.08] saturate-[1.1]"
                src="/images/hero-bg.jpg"
                alt="Modern Smart Aeroponic Greenhouse"
                onError={() => setImgFailed(true)}
              />
            )}

            {/* Multi-layer Gradient Shades into #0B1121 */}
            <div className="absolute inset-y-0 left-0 w-3/5 bg-gradient-to-r from-[#0B1121] via-[#0B1121]/80 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0B1121] via-[#0B1121]/80 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0B1121] via-[#0B1121]/60 to-transparent" />
            <div className="absolute inset-0 bg-emerald-950/25 mix-blend-multiply" />
          </div>

          {/* Mobile Readability Scrim */}
          <div className="md:hidden absolute inset-0 bg-[#0B1121]/80 pointer-events-none" />

          {/* Desktop Seam Fader */}
          <div className="hidden md:block absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-[#0B1121] via-[#0B1121]/90 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Left-Hand Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 xl:col-span-6 space-y-6 text-left animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-emerald-400 text-xs font-semibold uppercase tracking-wider backdrop-blur-md shadow-sm bg-emerald-500/10 border border-emerald-500/20">
              <FaLeaf className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{t('hero_badge')}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-extrabold text-[#F8FAFC] tracking-tight leading-[1.12]">
              {t('hero_title_line1')}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">
                {t('hero_title_highlight')}
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-slate-300/90 max-w-xl leading-relaxed font-normal">
              {t('hero_subtitle')}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <Link
                href="/dashboard"
                className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 transition-all transform hover:scale-[1.02] shadow-xl shadow-emerald-600/30 text-sm sm:text-base cursor-pointer"
              >
                <span>{t('open_dashboard')}</span>
                <FaArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#pillars"
                className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center px-8 py-3.5 rounded-xl font-semibold text-slate-200 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-700/70 backdrop-blur-sm transition-colors text-sm sm:text-base"
              >
                {t('explore_pillars')}
              </a>
            </div>

            {/* 3-Column Real Architecture Highlight Bar (Zero Dummy Data) */}
            <div className="pt-4 max-w-xl">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-[#141A28]/85 backdrop-blur-md border border-slate-700/60 shadow-xl">
                <div className="flex items-start gap-2.5 sm:border-r sm:border-slate-800 sm:pr-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-emerald-400 flex-shrink-0">
                    <FaLayerGroup className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <NoTranslate as="p" className="text-xs sm:text-sm font-bold text-white">
                      {isEn ? '5 Pillars' : '5 Pilar'}
                    </NoTranslate>
                    <p className="text-[11px] text-slate-400 leading-snug">
                      <NoTranslate>Masters</NoTranslate> {isEn ? 'to' : 's/d'}{' '}
                      <NoTranslate>Reports</NoTranslate>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:border-r sm:border-slate-800 sm:pr-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/15 border border-teal-500/25 flex items-center justify-center text-teal-400 flex-shrink-0">
                    <FaCogs className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <NoTranslate as="p" className="text-xs sm:text-sm font-bold font-mono text-white">
                      rust_decimal
                    </NoTranslate>
                    <p className="text-[11px] text-slate-400 leading-snug">
                      {isEn ? 'Zero Float Drift' : 'Nol Floating-Point Drift'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center text-indigo-400 flex-shrink-0">
                    <FaShieldAlt className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <NoTranslate as="p" className="text-xs sm:text-sm font-bold text-white">
                      RBAC + Audit
                    </NoTranslate>
                    <p className="text-[11px] text-slate-400 leading-snug">
                      {isEn ? 'Security & Audit Trail' : 'Keamanan & Jejak Transaksi'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
