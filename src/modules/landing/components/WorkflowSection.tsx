'use client';

import React from 'react';
import { useLanguage, NoTranslate } from '@/modules/core/i18n';

interface WorkflowStep {
  number: string;
  titleId: string;
  titleEn: string;
  descId: string;
  descEn: string;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    titleId: 'Perencanaan & Setup',
    titleEn: 'Planning & Setup',
    descId:
      'Tetapkan target biologis varietas tanaman (pH & PPM), standar kerja SOP kebun, struktur instalasi, serta kop identitas & rekening usaha.',
    descEn:
      'Configure biological crop targets (pH & PPM), versioned farm SOPs, installation layouts, plus official business letterhead & bank details.',
  },
  {
    number: '02',
    titleId: 'Budidaya & Telemetri',
    titleEn: 'Cultivation & Telemetry',
    descId:
      'Buka sesi tanam berbasis HST, pantau pH/PPM/suhu harian, dan kelola mutasi stok gudang otomatis dengan Moving Weighted Average Cost.',
    descEn:
      'Launch DAT-tracked planting sessions, record daily pH/PPM/temperature readings, and manage warehouse stock via Moving Weighted Average Cost.',
  },
  {
    number: '03',
    titleId: 'Transaksi & Dokumen',
    titleEn: 'Transactions & Documents',
    descId:
      'Catat pembelian sarana (auto-sync stok) dan realisasi penjualan panen lengkap dengan cetak Invoice A4 serta Surat Jalan tanpa harga.',
    descEn:
      'Record procurement bills (auto-synced to inventory) and realized harvest sales complete with printable A4 Invoices and price-free Delivery Notes.',
  },
  {
    number: '04',
    titleId: 'HPP, Pajak, & AI Audit',
    titleEn: 'COGS, Tax, & AI Audit',
    descId:
      'Sistem menghitung HPP prorata per Kg, memantau kuota bebas pajak Rp 500 Juta + Rekap SPT 12 Bulan, dan memindai anomali secara otomatis.',
    descEn:
      'The engine computes prorated COGS/Kg, tracks the Rp 500M MSME tax-free quota + 12-Month SPT Recap, and runs automated 4-rule AI anomaly scans.',
  },
];

export const WorkflowSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const isEn = lang === 'en';

  return (
    <section
      id="workflow"
      className="scroll-mt-20 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-slate-800/80"
    >
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-teal-500/10 text-teal-400 border border-teal-500/20">
          {isEn ? 'Automated End-to-End Data Flow' : 'Alur Data End-to-End Otomatis'}
        </span>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
          {t('workflow_section_title')}
        </h2>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          {t('workflow_section_subtitle')}
        </p>
      </div>

      <div className="relative">
        {/* Desktop Horizontal Connector Line */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-6 left-[12%] right-[12%] h-px bg-gradient-to-r from-emerald-500/40 via-teal-400/50 to-indigo-500/40"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORKFLOW_STEPS.map((step) => (
            <div key={step.number} className="relative flex flex-col items-start space-y-4">
              {/* Step Badge */}
              <div className="relative z-10 flex items-center gap-3">
                <NoTranslate
                  as="div"
                  className="w-12 h-12 rounded-2xl bg-[#141A28] border-2 border-emerald-500/50 text-emerald-400 font-mono font-extrabold text-sm flex items-center justify-center shadow-lg shadow-emerald-950/50"
                >
                  {step.number}
                </NoTranslate>
              </div>

              {/* Step Card */}
              <div className="w-full flex-1 p-5 rounded-2xl bg-[#141A28]/90 border border-slate-800/80 hover:border-teal-500/40 transition-all duration-300 space-y-2 shadow-lg shadow-black/20">
                <h3 className="text-base font-bold text-white tracking-tight">
                  {isEn ? step.titleEn : step.titleId}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {isEn ? step.descEn : step.descId}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
