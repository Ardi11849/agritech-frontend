'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage, NoTranslate } from '../i18n';

export const Footer = () => {
  const { lang, t } = useLanguage();
  const isEn = lang === 'en';

  return (
    <footer className="bg-[#0B1121] border-t border-slate-800/60 pt-16 pb-8 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-lg shadow-emerald-500/20">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <NoTranslate className="font-bold text-xl tracking-tight text-white">
                Agri<span className="text-emerald-400">Tech</span>
              </NoTranslate>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              {isEn
                ? 'Precision smart-farming ERP uniting aeroponic operations, Moving Average inventory, deterministic COGS, MSME tax compliance, and AI Audit.'
                : 'Platform ERP pertanian presisi yang menyatukan operasional aeroponik, gudang Moving Average, HPP deterministik, pajak UMKM, dan AI Audit.'}
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="font-semibold text-slate-200 mb-4 text-sm uppercase tracking-wider">
              Platform
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/#pillars"
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  {t('nav_pillars')}
                </Link>
              </li>
              <li>
                <Link
                  href="/#workflow"
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  {t('nav_workflow')}
                </Link>
              </li>
              <li>
                <Link
                  href="/#architecture"
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  {t('nav_architecture')}
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  {t('open_dashboard')}
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  {t('login_portal')}
                </Link>
              </li>
            </ul>
          </div>

          {/* 5 Pilar Modul */}
          <div>
            <h3 className="font-semibold text-slate-200 mb-4 text-sm uppercase tracking-wider">
              {isEn ? '5-Pillar Modules' : '5 Pilar Modul'}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <NoTranslate>Masters</NoTranslate> &amp; <NoTranslate>RBAC</NoTranslate>
              </li>
              <li>
                <NoTranslate>Plan</NoTranslate> (<NoTranslate>SOP</NoTranslate> &amp;{' '}
                <NoTranslate>Kanban</NoTranslate>)
              </li>
              <li>
                <NoTranslate>Production</NoTranslate> &amp; Inventory
              </li>
              <li>
                <NoTranslate>Finance</NoTranslate> (<NoTranslate>HPP</NoTranslate> &amp;{' '}
                {isEn ? 'MSME Tax' : 'Pajak UMKM'})
              </li>
              <li>
                <NoTranslate>Reports</NoTranslate> &amp; <NoTranslate>AI Audit</NoTranslate>
              </li>
            </ul>
          </div>

          {/* Stack & Rekayasa */}
          <div>
            <h3 className="font-semibold text-slate-200 mb-4 text-sm uppercase tracking-wider">
              {isEn ? 'Engineering Stack' : 'Arsitektur & Stack'}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <NoTranslate>Rust + Axum API</NoTranslate> (<NoTranslate>rust_decimal</NoTranslate>)
              </li>
              <li>
                <NoTranslate>PostgreSQL JSONB Audit</NoTranslate>
              </li>
              <li>
                <NoTranslate>Next.js 16 + Tailwind v4</NoTranslate>
              </li>
              <li>
                <NoTranslate>Fail-Closed RBAC &amp; OpenAPI</NoTranslate>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/60 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>
            &copy; 2026 <NoTranslate>AgriTech</NoTranslate>. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex items-center space-x-6">
            <span>
              Enterprise 5-Pillar Edition <NoTranslate>v1.0.0</NoTranslate>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
