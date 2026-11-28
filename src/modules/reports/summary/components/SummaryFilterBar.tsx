// agritech-frontend/src/modules/reports/summary/components/SummaryFilterBar.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { LuFilter, LuRotateCcw, LuCalendar, LuMapPin, LuArrowUpDown } from 'react-icons/lu';
import { FaCheckSquare } from 'react-icons/fa';
import { CashflowTypeFilter } from '../../types';
import { get, ApiResponse } from '@/modules/core/api/axios';

interface LocationOption {
  id: string;
  name: string;
}

interface SummaryFilterBarProps {
  startDate: string;
  setStartDate: (val: string) => void;
  endDate: string;
  setEndDate: (val: string) => void;
  locationId: string;
  setLocationId: (val: string) => void;
  typeFilter: CashflowTypeFilter;
  setTypeFilter: (val: CashflowTypeFilter) => void;
  realizedOnly: boolean;
  setRealizedOnly: (val: boolean) => void;
  onReset: () => void;
}

export const SummaryFilterBar: React.FC<SummaryFilterBarProps> = ({
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  locationId,
  setLocationId,
  typeFilter,
  setTypeFilter,
  realizedOnly,
  setRealizedOnly,
  onReset,
}) => {
  const [locations, setLocations] = useState<LocationOption[]>([]);

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const res = await get<ApiResponse<Array<LocationOption & { is_active?: boolean }>>>('/api/v1/masters/locations?is_active=true');
        if (res && res.data) {
          setLocations(res.data.filter((l) => l.is_active !== false));
        }
      } catch (e) {
        console.warn('Gagal memuat opsi lokasi kebun:', e);
      }
    };
    fetchLocations();
  }, []);

  return (
    <div className="bg-[#141A28] border border-slate-800 rounded-xl p-4 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2 text-slate-200 font-medium text-sm">
          <LuFilter className="w-4 h-4 text-emerald-400" />
          <span>Filter Laporan Arus Kas</span>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-400 hover:text-slate-200 bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 rounded-lg transition-colors"
          type="button"
        >
          <LuRotateCcw className="w-3.5 h-3.5" />
          <span>Reset Filter</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Rentang Tanggal Mulai */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1 flex items-center gap-1">
            <LuCalendar className="w-3.5 h-3.5 text-emerald-400" />
            <span>Tanggal Mulai</span>
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full bg-[#0F1626] border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        {/* Rentang Tanggal Akhir */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1 flex items-center gap-1">
            <LuCalendar className="w-3.5 h-3.5 text-emerald-400" />
            <span>Tanggal Akhir</span>
          </label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full bg-[#0F1626] border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        {/* Dropdown Lokasi */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1 flex items-center gap-1">
            <LuMapPin className="w-3.5 h-3.5 text-emerald-400" />
            <span>Lokasi Kebun</span>
          </label>
          <select
            value={locationId}
            onChange={(e) => setLocationId(e.target.value)}
            className="w-full bg-[#0F1626] border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          >
            <option value="">Semua Lokasi Greenhouse</option>
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>

        {/* Tipe Arus Kas */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1 flex items-center gap-1">
            <LuArrowUpDown className="w-3.5 h-3.5 text-emerald-400" />
            <span>Tipe Arus Kas</span>
          </label>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as CashflowTypeFilter)}
            className="w-full bg-[#0F1626] border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          >
            <option value="ALL">Semua Arus Kas (Inflow & Outflow)</option>
            <option value="INFLOW">Hanya Pemasukan (Inflow)</option>
            <option value="OUTFLOW">Hanya Pengeluaran (Outflow)</option>
          </select>
        </div>
      </div>

      {/* Checkbox Realized Only */}
      <div className="flex items-center gap-2 pt-1">
        <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-slate-300 hover:text-white">
          <input
            type="checkbox"
            checked={realizedOnly}
            onChange={(e) => setRealizedOnly(e.target.checked)}
            className="w-4 h-4 rounded border-slate-700 bg-[#0F1626] text-emerald-500 focus:ring-emerald-500 focus:ring-offset-0"
          />
          <FaCheckSquare className="w-3.5 h-3.5 text-emerald-400" />
          <span>Hanya perhitungkan Penjualan Realized (Kaidah Kas Riil / Cash Accounting)</span>
        </label>
      </div>
    </div>
  );
};
