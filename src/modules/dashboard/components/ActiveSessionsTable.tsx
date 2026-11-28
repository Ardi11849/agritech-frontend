'use client';

import React from 'react';
import Link from 'next/link';
import { LuSprout, LuArrowRight, LuDroplet, LuEye, LuCalculator } from 'react-icons/lu';
import { DataTable, ColumnDef } from '@/modules/core/components/ui/DataTable';
import { StatusBadge, StatusVariant } from '@/modules/core/components/ui/StatusBadge';
import { SessionItem } from '@/modules/production/sessions/types';

interface ActiveSessionsTableProps {
  sessions: SessionItem[];
  isLoading?: boolean;
}

export const ActiveSessionsTable: React.FC<ActiveSessionsTableProps> = ({
  sessions,
  isLoading = false,
}) => {
  const columns: ColumnDef<SessionItem>[] = [
    {
      header: 'Kode / Nama Sesi',
      accessorKey: 'session_name',
      cell: (item: SessionItem) => (
        <div>
          <span className="font-bold text-white text-xs sm:text-sm block notranslate" translate="no">
            {item.session_name}
          </span>
          <span className="text-[11px] text-slate-400 font-mono notranslate" translate="no">
            ID: {item.id.slice(0, 8)}...
          </span>
        </div>
      ),
    },
    {
      header: 'Varietas Tanaman',
      cell: (item: SessionItem) => (
        <div>
          <span className="font-semibold text-slate-200 text-xs block notranslate" translate="no">
            {item.plant_name || 'Tanaman'}
          </span>
          <span className="text-[11px] text-teal-400 notranslate" translate="no">
            {item.plant_variety || '-'}
          </span>
        </div>
      ),
    },
    {
      header: 'Lokasi / Unit',
      cell: (item: SessionItem) => (
        <div>
          <span className="text-xs text-slate-200 block notranslate" translate="no">
            {item.location_name || '-'}
          </span>
          {item.installation_name && (
            <span className="text-[11px] text-slate-400 block notranslate" translate="no">
              {item.installation_name}
            </span>
          )}
        </div>
      ),
    },
    {
      header: 'Umur HST',
      cell: (item: SessionItem) => (
        <span className="text-xs font-mono font-bold text-teal-300 notranslate" translate="no">
          {item.growth_info?.hst ?? 0} HST
        </span>
      ),
    },
    {
      header: 'Populasi',
      cell: (item: SessionItem) => (
        <span className="text-xs font-mono text-slate-200 notranslate" translate="no">
          {Number(item.total_holes || 0).toLocaleString('id-ID')} Lubang
        </span>
      ),
    },
    {
      header: 'Target Panen',
      cell: (item: SessionItem) => (
        <span className="text-xs font-mono text-emerald-400 font-semibold notranslate" translate="no">
          {item.target_yield_kg ? `${Number(item.target_yield_kg).toLocaleString('id-ID')} Kg` : '-'}
        </span>
      ),
    },
    {
      header: 'Status Fase',
      cell: (item: SessionItem) => {
        const phase = item.growth_info?.phase || 'SEMAI';
        const variant: StatusVariant =
          phase === 'SEMAI' ? 'info' : phase === 'VEGETATIF' ? 'success' : 'warning';
        return <StatusBadge status={variant} label={phase} />;
      },
    },
    {
      header: 'Aksi Cepat',
      cell: (item: SessionItem) => (
        <div className="flex items-center gap-2">
          <Link
            href={`/production/daily-readings/${item.id}`}
            title="Input Sensor Harian"
            className="p-1.5 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 border border-teal-500/30 transition-colors"
          >
            <LuDroplet className="w-3.5 h-3.5" />
          </Link>
          <Link
            href={`/production/daily-readings/${item.id}`}
            title="Lihat Detail Telemetri Sesi"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <LuEye className="w-3.5 h-3.5" />
          </Link>
          <Link
            href={`/finance/hpp/${item.id}`}
            title="Analisis HPP Sesi"
            className="p-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 transition-colors"
          >
            <LuCalculator className="w-3.5 h-3.5" />
          </Link>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 rounded-2xl border border-slate-800/80 bg-[#141A28] shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <LuSprout className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Daftar Sesi Tanam Aktif
            </h3>
            <p className="text-xs text-slate-400">
              Batch produksi yang sedang berlangsung di seluruh lahan kebun
            </p>
          </div>
        </div>

        <Link
          href="/production/sessions"
          className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors"
        >
          <span>Kelola Sesi</span>
          <LuArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <DataTable
        columns={columns as unknown as ColumnDef<Record<string, unknown>>[]}
        data={sessions as unknown as Record<string, unknown>[]}
        isLoading={isLoading}
        searchable={true}
        searchPlaceholder="Cari sesi tanam, varietas, lokasi..."
        pageSize={5}
        emptyTitle="Tidak ada sesi tanam aktif"
        emptyDescription="Mulai pencatatan dengan membuka sesi tanam baru di menu Produksi Sesi."
      />
    </div>
  );
};
