// agritech-frontend/src/modules/reports/audit/components/AuditLogTable.tsx
'use client';

import React, { useState } from 'react';
import { DataTable, ColumnDef } from '@/modules/core/components/ui/DataTable';
import { AuditLogItem } from '../../types';
import { AuditActionBadge } from './AuditActionBadge';
import { AuditDetailModal } from './AuditDetailModal';
import { LuEye } from 'react-icons/lu';

interface AuditLogTableProps {
  items: AuditLogItem[];
  isLoading?: boolean;
}

export const AuditLogTable: React.FC<AuditLogTableProps> = ({ items, isLoading = false }) => {
  const [selectedItem, setSelectedItem] = useState<AuditLogItem | null>(null);

  const formatDate = (isoStr: string) => {
    try {
      const d = new Date(isoStr);
      return (
        d.toLocaleString('id-ID', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }) + ' WIB'
      );
    } catch {
      return isoStr;
    }
  };

  const columns: ColumnDef<AuditLogItem>[] = [
    {
      header: 'Waktu Kejadian',
      accessorKey: 'created_at',
      cell: (item) => (
        <span translate="no" className="notranslate text-xs text-slate-300 font-mono">
          {formatDate(item.created_at)}
        </span>
      ),
    },
    {
      header: 'Operator',
      accessorKey: 'username',
      cell: (item) => (
        <div className="text-xs">
          <span className="font-semibold text-slate-200">{item.username || 'system'}</span>
          {item.ip_address && (
            <div translate="no" className="notranslate text-[10px] text-slate-500 font-mono">
              {item.ip_address}
            </div>
          )}
        </div>
      ),
    },
    {
      header: 'Aksi',
      accessorKey: 'action',
      cell: (item) => <AuditActionBadge action={item.action} />,
    },
    {
      header: 'Modul',
      accessorKey: 'module',
      cell: (item) => (
        <span className="text-xs font-mono font-medium text-slate-200 bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700/60">
          {item.module}
        </span>
      ),
    },
    {
      header: 'ID Target',
      accessorKey: 'target_id',
      cell: (item) => (
        <span
          translate="no"
          className="notranslate text-xs font-mono text-emerald-400 truncate max-w-[130px] block"
          title={item.target_id}
        >
          {item.target_id || '-'}
        </span>
      ),
    },
    {
      header: 'Deskripsi Aktivitas',
      accessorKey: 'description',
      cell: (item) => (
        <span className="text-xs text-slate-300 line-clamp-2 max-w-sm" title={item.description}>
          {item.description}
        </span>
      ),
    },
    {
      header: 'Inspeksi',
      cell: (item) => (
        <button
          onClick={() => setSelectedItem(item)}
          type="button"
          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded transition-colors"
          title="Buka perbandingan JSON Data Lama vs Data Baru"
        >
          <LuEye className="w-3.5 h-3.5 text-cyan-400" />
          <span>Lihat Diff</span>
        </button>
      ),
    },
  ];

  return (
    <>
      <div className="bg-[#141A28] border border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Riwayat Mutasi & Perubahan Data</h3>
            <p className="text-xs text-slate-400">
              Log aktivitas transaksi sistem dan rekaman trigger basis data yang tidak dapat diubah (append-only)
            </p>
          </div>
        </div>
        <DataTable<AuditLogItem>
          columns={columns}
          data={items}
          isLoading={isLoading}
          searchable={true}
          searchPlaceholder="Cari operator, ID target, deskripsi mutasi..."
          pageSize={15}
          emptyTitle="Belum ada riwayat audit"
          emptyDescription="Tidak ada log audit aktivitas yang cocok dengan kriteria filter yang ditentukan."
        />
      </div>

      <AuditDetailModal
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        item={selectedItem}
      />
    </>
  );
};
