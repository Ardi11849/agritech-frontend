// agritech-frontend/src/modules/reports/audit/components/AuditFilterBar.tsx
'use client';

import React from 'react';
import { LuFilter, LuRotateCcw, LuSearch, LuCalendar, LuLayers, LuTag, LuUser } from 'react-icons/lu';
import { AuditAction } from '../../types';
import { useAuditModules } from '../hooks/useAuditModules';

interface AuditFilterBarProps {
  module: string;
  setModule: (val: string) => void;
  action: AuditAction | undefined;
  setAction: (val: AuditAction | undefined) => void;
  username: string;
  setUsername: (val: string) => void;
  search: string;
  setSearch: (val: string) => void;
  startDate: string;
  setStartDate: (val: string) => void;
  endDate: string;
  setEndDate: (val: string) => void;
  onReset: () => void;
}

export const AuditFilterBar: React.FC<AuditFilterBarProps> = ({
  module,
  setModule,
  action,
  setAction,
  username,
  setUsername,
  search,
  setSearch,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  onReset,
}) => {
  const { modules } = useAuditModules();

  return (
    <div className="bg-[#141A28] border border-slate-800 rounded-xl p-4 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2 text-slate-200 font-medium text-sm">
          <LuFilter className="w-4 h-4 text-emerald-400" />
          <span>Filter Jejak Audit Sistem</span>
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
        {/* Pencarian Umum */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1 flex items-center gap-1">
            <LuSearch className="w-3.5 h-3.5 text-emerald-400" />
            <span>Cari Log / ID / Deskripsi</span>
          </label>
          <input
            type="text"
            placeholder="Ketik kata kunci..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#0F1626] border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        {/* Dropdown Modul */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1 flex items-center gap-1">
            <LuLayers className="w-3.5 h-3.5 text-emerald-400" />
            <span>Modul Sistem</span>
          </label>
          <select
            value={module}
            onChange={(e) => setModule(e.target.value)}
            className="w-full bg-[#0F1626] border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          >
            <option value="">Semua Modul</option>
            <option value="PURCHASES,SALES">PURCHASES & SALES (Transaksi Keuangan)</option>
            {module && module !== 'PURCHASES,SALES' && !modules.includes(module) && (
              <option value={module}>{module}</option>
            )}
            {modules.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {/* Dropdown Aksi */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1 flex items-center gap-1">
            <LuTag className="w-3.5 h-3.5 text-emerald-400" />
            <span>Jenis Aksi Mutasi</span>
          </label>
          <select
            value={action || ''}
            onChange={(e) => setAction((e.target.value as AuditAction) || undefined)}
            className="w-full bg-[#0F1626] border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          >
            <option value="">Semua Aksi</option>
            <option value="CREATE">CREATE (Tambah Data)</option>
            <option value="UPDATE">UPDATE (Perubahan Data)</option>
            <option value="DELETE">DELETE (Penghapusan)</option>
            <option value="ADJUST">ADJUST (Opname / Penyesuaian)</option>
            <option value="LOCK">LOCK (Penguncian Sesi/HPP)</option>
            <option value="LOGIN">LOGIN (Sesi Pengguna)</option>
          </select>
        </div>

        {/* Filter Username */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1 flex items-center gap-1">
            <LuUser className="w-3.5 h-3.5 text-emerald-400" />
            <span>Operator / Username</span>
          </label>
          <input
            type="text"
            placeholder="admin, ardi, system..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-[#0F1626] border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        {/* Rentang Tanggal Mulai */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1 flex items-center gap-1">
            <LuCalendar className="w-3.5 h-3.5 text-emerald-400" />
            <span>Tanggal Mulai (Audit)</span>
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
            <span>Tanggal Akhir (Audit)</span>
          </label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full bg-[#0F1626] border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          />
        </div>
      </div>
    </div>
  );
};
