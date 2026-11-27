import React from 'react';
import { FaEye, FaTrash, FaReceipt } from 'react-icons/fa';
import { PurchaseHeaderItem } from '../types';
import { DataTable, ColumnDef } from '@/modules/core/components/ui/DataTable';

interface PurchaseTableProps {
  purchases: PurchaseHeaderItem[];
  isLoading?: boolean;
  onViewDetail: (item: PurchaseHeaderItem) => void;
  onDelete: (item: PurchaseHeaderItem) => void;
}

export const PurchaseTable: React.FC<PurchaseTableProps> = ({
  purchases,
  isLoading = false,
  onViewDetail,
  onDelete,
}) => {
  const getAllocationBadge = (item: PurchaseHeaderItem) => {
    if (!item.items || item.items.length === 0) {
      return (
        <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-800 text-slate-400">
          -
        </span>
      );
    }
    const types = Array.from(new Set(item.items.map((i) => i.allocation_type)));
    if (types.length > 1) {
      return (
        <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-purple-500/10 text-purple-300 border border-purple-500/20">
          Mix ({types.length})
        </span>
      );
    }
    const t = types[0];
    if (t === 'Direct') {
      return (
        <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          Direct Sesi
        </span>
      );
    }
    if (t === 'Shared') {
      return (
        <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
          Shared
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
        Asset Tetap
      </span>
    );
  };

  const columns: ColumnDef<PurchaseHeaderItem>[] = [
    {
      header: 'Tanggal',
      cell: (row: PurchaseHeaderItem) => (
        <span className="text-xs text-slate-300 whitespace-nowrap">
          {new Date(row.transaction_date).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })}
        </span>
      ),
    },
    {
      header: 'No. Nota',
      cell: (row: PurchaseHeaderItem) => (
        <div className="flex items-center gap-1.5 font-mono text-xs">
          <FaReceipt className="w-3 h-3 text-emerald-400 flex-shrink-0" />
          <span translate="no" className="notranslate text-emerald-300 font-medium">
            {row.invoice_number}
          </span>
        </div>
      ),
    },
    {
      header: 'Pemasok',
      cell: (row: PurchaseHeaderItem) => (
        <span className="text-xs text-slate-200 font-medium">
          {row.supplier_name || 'Tanpa Pemasok'}
        </span>
      ),
    },
    {
      header: 'Lokasi Kebun',
      cell: (row: PurchaseHeaderItem) => (
        <span className="text-xs text-slate-400">
          {row.location_name || '-'}
        </span>
      ),
    },
    {
      header: 'Item',
      cell: (row: PurchaseHeaderItem) => (
        <span className="text-xs text-slate-300 font-mono">
          {row.item_count || (row.items?.length ?? 0)} Item
        </span>
      ),
    },
    {
      header: 'Total Nilai (Rp)',
      cell: (row: PurchaseHeaderItem) => (
        <span translate="no" className="notranslate text-xs font-mono font-semibold text-slate-100">
          Rp {row.total_amount?.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      header: 'Alokasi HPP',
      cell: (row: PurchaseHeaderItem) => getAllocationBadge(row),
    },
    {
      header: 'Aksi',
      cell: (row: PurchaseHeaderItem) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onViewDetail(row)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors cursor-pointer"
            title="Lihat Detail Nota"
          >
            <FaEye className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(row)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
            title="Hapus Nota (Safe Reversal)"
          >
            <FaTrash className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <DataTable data={purchases} columns={columns} isLoading={isLoading} searchable={false} />
  );
};
