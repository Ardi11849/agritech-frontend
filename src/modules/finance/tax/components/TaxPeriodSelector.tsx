'use client';

import React from 'react';
import { FaCalendarAlt, FaCog } from 'react-icons/fa';

interface TaxPeriodSelectorProps {
  selectedMonth: number;
  selectedYear: number;
  onMonthChange: (month: number) => void;
  onYearChange: (year: number) => void;
  onOpenSettings: () => void;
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
  onMonthChange,
  onYearChange,
  onOpenSettings,
}) => {
  const currentYear = new Date().getFullYear();
  const years = [currentYear - 2, currentYear - 1, currentYear, currentYear + 1];

  return (
    <div className="bg-[#141A28] border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shadow-xs">
      <div className="flex items-center gap-2">
        <FaCalendarAlt className="w-4 h-4 text-emerald-400" />
        <span className="text-xs font-semibold text-slate-200">Pilih Periode Pajak:</span>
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
      </div>

      <button
        type="button"
        onClick={onOpenSettings}
        className="flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-300 border border-slate-800 bg-slate-900/60 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
      >
        <FaCog className="w-3.5 h-3.5 text-slate-400" />
        <span>Konfigurasi Tarif Pajak</span>
      </button>
    </div>
  );
};
