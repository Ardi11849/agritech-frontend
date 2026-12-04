'use client';

import React from 'react';
import { FaCalendarAlt, FaCog, FaBookOpen, FaUser, FaBuilding, FaTable } from 'react-icons/fa';
import { TaxpayerType } from '../types';

interface TaxPeriodSelectorProps {
  selectedMonth: number;
  selectedYear: number;
  taxpayerType?: TaxpayerType;
  onMonthChange: (month: number) => void;
  onYearChange: (year: number) => void;
  onOpenSettings: () => void;
  onOpenGuide: () => void;
  onOpenAnnualRecap: () => void;
}

const MONTHS = [
  { value: 1, label: 'Januari' },
  { value: 2, label: 'Februari' },
  { value: 3, label: 'Maret' },
  { value: 4, label: 'April' },
  { value: 5, label: 'Mei' },
  { value: 6, label: 'Juni' },
  { value: 7, label: 'Juli' },
  { value: 8, label: 'Agustus' },
  { value: 9, label: 'September' },
  { value: 10, label: 'Oktober' },
  { value: 11, label: 'November' },
  { value: 12, label: 'Desember' },
];

export const TaxPeriodSelector: React.FC<TaxPeriodSelectorProps> = ({
  selectedMonth,
  selectedYear,
  taxpayerType,
  onMonthChange,
  onYearChange,
  onOpenSettings,
  onOpenGuide,
  onOpenAnnualRecap,
}) => {
  const currentYear = new Date().getFullYear();
  const years = [currentYear - 2, currentYear - 1, currentYear, currentYear + 1];
  const isCorporate = taxpayerType === 'Corporate';

  return (
    <div className="bg-[#141A28] border border-slate-800 rounded-2xl p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 shadow-xs">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="flex items-center gap-2">
          <FaCalendarAlt className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold text-slate-200">Pilih Periode Pajak:</span>
        </div>
        <div className="flex items-center gap-2">
          {/* Dropdown Bulan */}
          <select
            value={selectedMonth}
            onChange={(e) => onMonthChange(parseInt(e.target.value, 10))}
            className="px-3 py-1.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer font-medium"
          >
            {MONTHS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>

          {/* Dropdown Tahun */}
          <select
            value={selectedYear}
            onChange={(e) => onYearChange(parseInt(e.target.value, 10))}
            className="px-3 py-1.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer font-medium font-mono"
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        {/* Badge Jenis WP Aktif */}
        {taxpayerType && (
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
              isCorporate
                ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30'
                : 'bg-teal-500/10 text-teal-300 border-teal-500/30'
            }`}
          >
            {isCorporate ? (
              <FaBuilding className="w-3 h-3 flex-shrink-0" />
            ) : (
              <FaUser className="w-3 h-3 flex-shrink-0" />
            )}
            <span>{isCorporate ? 'WP Badan Usaha' : 'WP Orang Pribadi'}</span>
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onOpenAnnualRecap}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-indigo-300 border border-indigo-500/30 bg-indigo-500/15 hover:bg-indigo-500/25 hover:text-indigo-200 transition-colors cursor-pointer"
        >
          <FaTable className="w-3.5 h-3.5 text-indigo-400" />
          <span>Rekap SPT Tahunan</span>
        </button>

        <button
          type="button"
          onClick={onOpenGuide}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-medium text-indigo-300 border border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-500/20 hover:text-indigo-200 transition-colors cursor-pointer"
        >
          <FaBookOpen className="w-3.5 h-3.5 text-indigo-400" />
          <span>Panduan &amp; Dasar Hukum</span>
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-300 border border-slate-800 bg-slate-900/60 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <FaCog className="w-3.5 h-3.5 text-slate-400" />
          <span>Konfigurasi Tarif &amp; Status WP</span>
        </button>
      </div>
    </div>
  );
};
