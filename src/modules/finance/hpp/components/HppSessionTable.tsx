'use client';

import React from 'react';
import Link from 'next/link';
import { FaChartLine, FaCheckCircle, FaClock, FaLock } from 'react-icons/fa';
import { DataTable } from '@/modules/core/components/ui/DataTable';
import { HppSessionItem } from '../types';

interface HppSessionTableProps {
  items: HppSessionItem[];
  isLoading: boolean;
}

export const HppSessionTable: React.FC<HppSessionTableProps> = ({ items, isLoading }) => {
  const columns = [
    {
      header: 'Sesi Tanam & Varietas',
      cell: (item: HppSessionItem) => (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-slate-100">{item.session_name}</span>
            {item.is_snapshot_locked && (
              <span title="Snapshot Finansial Terkunci" className="text-emerald-400">
                <FaLock className="w-3 h-3" />
              </span>
            )}
          </div>
          <span className="text-xs text-slate-400">
            {item.plant_name} {item.plant_variety ? `(${item.plant_variety})` : ''}
          </span>
          <span className="text-[11px] text-slate-500 font-mono">
            {item.duration_days} hari ({item.start_date} s/d {item.harvest_date || item.end_date})
          </span>
          <span className="text-[10px] text-slate-500 italic block">
            Hari kalender aktif (inklusif)
          </span>
        </div>
      ),
    },
    {
      header: 'Lokasi & Lubang',
      cell: (item: HppSessionItem) => (
        <div className="flex flex-col">
          <span className="text-slate-200">{item.location_name}</span>
          <span translate="no" className="notranslate text-xs text-slate-400 font-mono">
            {item.total_holes.toLocaleString('id-ID')} lubang
          </span>
          {item.waste_percentage > 0 && (
            <span translate="no" className="notranslate text-[11px] text-rose-400 font-mono">
              Mortalitas: {item.waste_percentage}%
            </span>
          )}
        </div>
      ),
    },
    {
      header: 'Biaya Langsung',
      cell: (item: HppSessionItem) => (
        <span translate="no" className="notranslate font-mono text-slate-300 text-xs">
          Rp {item.direct_costs.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      header: 'Biaya Prorata',
      cell: (item: HppSessionItem) => (
        <div className="flex flex-col text-xs font-mono">
          <span translate="no" className="notranslate text-slate-300">
            Rp {item.allocated_costs.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
          </span>
          <span translate="no" className="notranslate text-[10px] text-slate-500">
            S: {item.allocated_shared_costs.toLocaleString('id-ID')} | A: {item.allocated_asset_costs.toLocaleString('id-ID')}
          </span>
        </div>
      ),
    },
    {
      header: 'Total HPP',
      cell: (item: HppSessionItem) => (
        <span translate="no" className="notranslate font-mono font-bold text-rose-400 text-xs">
          Rp {item.total_hpp.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      header: 'Unit Cost / Kg',
      cell: (item: HppSessionItem) => (
        <div className="flex flex-col font-mono text-xs">
          <span translate="no" className="notranslate font-semibold text-slate-200">
            Rp {item.cost_per_kg.toLocaleString('id-ID', { maximumFractionDigits: 0 })}/Kg
          </span>
          <span translate="no" className="notranslate text-[10px] text-slate-500">
            Yield: {item.effective_yield_kg.toLocaleString('id-ID')} Kg
          </span>
        </div>
      ),
    },
    {
      header: 'Omzet Bersih',
      cell: (item: HppSessionItem) => (
        <span translate="no" className="notranslate font-mono text-emerald-400 text-xs font-semibold">
          Rp {item.net_revenue.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      header: 'Laba / Rugi Bersih',
      cell: (item: HppSessionItem) => {
        const isProfit = item.net_profit >= 0;
        return (
          <div className="flex flex-col font-mono text-xs">
            <span
              translate="no"
              className={`notranslate font-bold ${isProfit ? 'text-emerald-400' : 'text-rose-400'}`}
            >
              {isProfit ? '+' : ''}Rp {item.net_profit.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
            </span>
            <span
              translate="no"
              className={`notranslate text-[10px] font-semibold px-1.5 py-0.5 rounded w-fit mt-0.5 ${
                item.profit_margin_percent >= 30
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                  : item.profit_margin_percent >= 10
                  ? 'bg-teal-500/10 text-teal-300 border border-teal-500/30'
                  : item.profit_margin_percent >= 0
                  ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                  : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
              }`}
            >
              Margin {item.profit_margin_percent}%
            </span>
          </div>
        );
      },
    },
    {
      header: 'Status',
      cell: (item: HppSessionItem) => (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border ${
            item.status === 'Completed'
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
              : 'bg-blue-500/10 text-blue-400 border-blue-500/30'
          }`}
        >
          {item.status === 'Completed' ? (
            <>
              <FaCheckCircle className="w-3 h-3" />
              <span>Selesai</span>
            </>
          ) : (
            <>
              <FaClock className="w-3 h-3" />
              <span>Aktif</span>
            </>
          )}
        </span>
      ),
    },
    {
      header: 'Aksi',
      cell: (item: HppSessionItem) => (
        <Link
          href={`/finance/hpp/${item.session_id}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600/30 transition-all cursor-pointer shadow-xs"
        >
          <FaChartLine className="w-3.5 h-3.5" />
          <span>Analisa RHPP</span>
        </Link>
      ),
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#141A28] overflow-hidden">
      <DataTable
        columns={columns}
        data={items}
        isLoading={isLoading}
        searchable={false}
      />
    </div>
  );
};
