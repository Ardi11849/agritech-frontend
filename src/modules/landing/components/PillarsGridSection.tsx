'use client';

import React from 'react';
import {
  FaDatabase,
  FaClipboardList,
  FaSeedling,
  FaCoins,
  FaBrain,
  FaTachometerAlt,
} from 'react-icons/fa';
import { useLanguage, NoTranslate } from '@/modules/core/i18n';

interface PillarCardConfig {
  badge: string;
  titleId: string;
  titleEn: string;
  descId: string;
  descEn: string;
  chips: string[];
  icon: React.ReactNode;
  iconBoxClass: string;
  badgeClass: string;
}

const PILLAR_CARDS: PillarCardConfig[] = [
  {
    badge: 'PILAR 01',
    titleId: 'Masters & Identitas Usaha',
    titleEn: 'Masters & Business Identity',
    descId:
      'Katalog varietas tanaman (kurva pH/PPM mingguan), lokasi lahan, unit instalasi, barang & kategori, pemasok, pelanggan, kop identitas usaha, serta manajemen pengguna & RBAC granular.',
    descEn:
      'Plant variety catalog (weekly pH/PPM curves), farm locations, installations, item catalog, suppliers, customers, official letterhead identity, and granular RBAC user management.',
    chips: ['Kurva pH/PPM', 'RBAC Granular', 'Kop Usaha'],
    icon: <FaDatabase className="w-5 h-5" />,
    iconBoxClass: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
    badgeClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    badge: 'PILAR 02',
    titleId: 'Plan (SOP & Agile Kanban)',
    titleEn: 'Plan (SOP & Agile Kanban)',
    descId:
      'Repositori SOP agronomi berstruktur versi otomatis dan papan tugas lapangan 6-kolom Kanban lengkap dengan Story Points serta pelacakan tenggat (Overdue).',
    descEn:
      'Auto-versioned agronomic SOP repository and 6-column Agile Kanban field task board with Story Points and overdue deadline tracking.',
    chips: ['SOP v1→v2', '6-Col Kanban', 'Story Points'],
    icon: <FaClipboardList className="w-5 h-5" />,
    iconBoxClass: 'bg-sky-500/10 border-sky-500/20 text-sky-400',
    badgeClass: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  },
  {
    badge: 'PILAR 03',
    titleId: 'Production (Sesi, Sensor, & Gudang)',
    titleEn: 'Production (Sessions, Telemetry, & Warehouse)',
    descId:
      'Siklus sesi tanam berbasis HST (Semai/Vegetatif/Generatif), log sensor harian pH/PPM/Suhu, serta kartu stok gudang dengan Moving Weighted Average Cost & stok opname.',
    descEn:
      'DAT-based planting session lifecycle (Nursery/Vegetative/Generative), daily pH/PPM/temperature telemetry logs, plus Moving Weighted Average Cost inventory & stock take.',
    chips: ['HST Tracker', 'Sensor pH/PPM', 'Moving Avg Cost'],
    icon: <FaSeedling className="w-5 h-5" />,
    iconBoxClass: 'bg-teal-500/10 border-teal-500/20 text-teal-400',
    badgeClass: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
  },
  {
    badge: 'PILAR 04',
    titleId: 'Finance (Belanja, Sales, HPP, & Pajak)',
    titleEn: 'Finance (Procurement, Sales, COGS, & Tax)',
    descId:
      'Nota pembelian auto-sync stok, penjualan panen + cetak Invoice & Surat Jalan A4, mesin HPP prorata lubang tanam harian, dan PPh Final UMKM 0,5% (WP OP bebas Rp 500 Juta + Rekap SPT 12 Bulan).',
    descEn:
      'Auto-stock procurement invoices, harvest sales + A4 printable Invoice & Delivery Note, daily hole-capacity prorated COGS engine, and 0.5% MSME Final Tax (Rp 500M threshold + 12-Month SPT Recap).',
    chips: ['HPP Prorata', 'Invoice & Surat Jalan', 'SPT 12 Bln'],
    icon: <FaCoins className="w-5 h-5" />,
    iconBoxClass: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
    badgeClass: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  },
  {
    badge: 'PILAR 05',
    titleId: 'Reports, Audit Trail, & AI Audit',
    titleEn: 'Reports, Audit Trail, & AI Audit',
    descId:
      'Buku besar arus kas (Cashflow Ledger) + ekspor CSV, jejak audit otomatis berbasis PostgreSQL JSONB Trigger, serta AI Audit Intelligence 4-aturan pendeteksi anomali harga, HPP, margin, dan stok.',
    descEn:
      'Cashflow general ledger + CSV export, automated PostgreSQL JSONB Trigger audit trail, and 4-rule AI Audit Intelligence detecting price spikes, COGS leaks, thin margins, and critical stock.',
    chips: ['Cashflow Ledger', 'JSONB Diff', 'AI 4-Rules'],
    icon: <FaBrain className="w-5 h-5" />,
    iconBoxClass: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400',
    badgeClass: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  },
  {
    badge: 'COMMAND CENTER',
    titleId: 'Executive Dashboard & Multi-Bahasa',
    titleEn: 'Executive Dashboard & Multi-Language',
    descId:
      'Dashboard eksekutif lintas 5 pilar (grafik tren 6 bulan, peringatan operasional 3-in-1, kesehatan kebun real-time), profil mandiri, pencarian cepat Ctrl+K, dan translasi Hybrid ID/EN.',
    descEn:
      'Cross-pillar executive dashboard (6-month trend chart, 3-in-1 operational alerts, real-time farm health), self-service profile, Ctrl+K quick search, and Hybrid ID/EN translation.',
    chips: ['Ctrl+K', 'Hybrid ID/EN', '@media print'],
    icon: <FaTachometerAlt className="w-5 h-5" />,
    iconBoxClass: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400',
    badgeClass: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  },
];

export const PillarsGridSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const isEn = lang === 'en';

  return (
    <section
      id="pillars"
      className="scroll-mt-20 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-slate-800/80"
    >
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          {isEn ? '5-Pillar Unified Architecture' : 'Arsitektur 5 Pilar Terpadu'}
        </span>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
          {t('pillars_section_title')}
        </h2>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          {t('pillars_section_subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PILLAR_CARDS.map((card) => (
          <div
            key={card.badge}
            className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-[#141A28]/90 backdrop-blur-sm border border-slate-800/80 hover:border-emerald-500/40 transition-all hover:-translate-y-1 duration-300 shadow-lg shadow-black/30 space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center flex-shrink-0 ${card.iconBoxClass}`}
                >
                  {card.icon}
                </div>
                <NoTranslate
                  as="span"
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold tracking-wider border ${card.badgeClass}`}
                >
                  {card.badge}
                </NoTranslate>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {isEn ? card.titleEn : card.titleId}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {isEn ? card.descEn : card.descId}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-800/70">
              {card.chips.map((chip) => (
                <NoTranslate
                  key={chip}
                  as="span"
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-[#080D1A] text-slate-300 border border-slate-800"
                >
                  {chip}
                </NoTranslate>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
