'use client';

import React from 'react';
import { FaServer, FaDatabase, FaDesktop, FaLock } from 'react-icons/fa';
import { useLanguage, NoTranslate } from '@/modules/core/i18n';

export const ArchitectureSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const isEn = lang === 'en';

  return (
    <section
      id="architecture"
      className="scroll-mt-20 relative z-10 border-t border-slate-800/80 bg-[#0F1626]/60 py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <NoTranslate
            as="span"
            className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
          >
            BUILT FOR RELIABILITY
          </NoTranslate>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            {t('arch_section_title')}
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            {t('arch_section_subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Rust + Axum + SQLx + rust_decimal */}
          <div className="p-6 sm:p-7 rounded-2xl bg-[#141A28]/90 border border-slate-800/80 hover:border-emerald-500/40 transition-all hover:-translate-y-1 duration-300 flex items-start gap-4 shadow-lg shadow-black/30">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 flex-shrink-0">
              <FaServer className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base sm:text-lg font-bold text-white">
                <NoTranslate>Rust (Axum + SQLx)</NoTranslate> &amp;{' '}
                <NoTranslate className="font-mono text-emerald-400">rust_decimal</NoTranslate>
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {isEn
                  ? 'High-throughput financial and prorated COGS computation built on pure fixed-point decimal arithmetic with zero floating-point drift.'
                  : 'Komputasi finansial, pajak crossover Rp 500 Juta, dan HPP berkecepatan tinggi dengan presisi desimal mutlak tanpa floating-point drift.'}
              </p>
            </div>
          </div>

          {/* Card 2: PostgreSQL + Immutable Audit Triggers */}
          <div className="p-6 sm:p-7 rounded-2xl bg-[#141A28]/90 border border-slate-800/80 hover:border-emerald-500/40 transition-all hover:-translate-y-1 duration-300 flex items-start gap-4 shadow-lg shadow-black/30">
            <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 flex-shrink-0">
              <FaDatabase className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base sm:text-lg font-bold text-white">
                <NoTranslate>PostgreSQL</NoTranslate> +{' '}
                {isEn ? 'Immutable Audit Triggers' : 'Immutable Audit Triggers'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {isEn
                  ? 'Strict relational integrity, SQLSTATE-to-business error humanization, and automated JSONB before/after audit trails on critical tables.'
                  : 'Integritas relasional ketat, penerjemahan otomatis SQLSTATE ke pesan bisnis ramah pengguna, dan jejak audit JSONB otomatis pada tabel kritis.'}
              </p>
            </div>
          </div>

          {/* Card 3: Next.js 16 + Tailwind v4 */}
          <div className="p-6 sm:p-7 rounded-2xl bg-[#141A28]/90 border border-slate-800/80 hover:border-emerald-500/40 transition-all hover:-translate-y-1 duration-300 flex items-start gap-4 shadow-lg shadow-black/30">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
              <FaDesktop className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base sm:text-lg font-bold text-white">
                <NoTranslate>Next.js 16 (App Router)</NoTranslate> &amp;{' '}
                <NoTranslate>Tailwind v4</NoTranslate>
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {isEn
                  ? 'Responsive Dark Agro-Industrial interface, isolated white-paper printing (@media print), Hybrid ID/EN dictionary, and Ctrl+K quick navigation.'
                  : 'Antarmuka Dark Agro-Industrial responsif, cetak dokumen kertas putih bersih (@media print), kamus Hybrid ID/EN, dan pencarian cepat Ctrl+K.'}
              </p>
            </div>
          </div>

          {/* Card 4: Fail-Closed RBAC & OpenAPI Swagger UI */}
          <div className="p-6 sm:p-7 rounded-2xl bg-[#141A28]/90 border border-slate-800/80 hover:border-emerald-500/40 transition-all hover:-translate-y-1 duration-300 flex items-start gap-4 shadow-lg shadow-black/30">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0">
              <FaLock className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base sm:text-lg font-bold text-white">
                <NoTranslate>Fail-Closed RBAC</NoTranslate> &amp;{' '}
                <NoTranslate>OpenAPI Swagger UI</NoTranslate>
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {isEn
                  ? 'Granular per-endpoint HTTP permission checks (can_create, can_read, can_update, can_delete) paired with interactive Swagger UI docs.'
                  : 'Proteksi izin granular per metode HTTP (can_create, can_read, can_update, can_delete), keamanan anti-IDOR, dan dokumentasi interaktif Swagger UI.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
