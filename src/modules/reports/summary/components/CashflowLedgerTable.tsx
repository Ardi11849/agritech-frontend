// agritech-frontend/src/modules/reports/summary/components/CashflowLedgerTable.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { DataTable, ColumnDef } from '@/modules/core/components/ui/DataTable';
import { CashflowLedgerEntry } from '../../types';
import { LuArrowDownLeft, LuArrowUpRight, LuExternalLink } from 'react-icons/lu';

interface CashflowLedgerTableProps {
  entries: CashflowLedgerEntry[];
  isLoading?: boolean;
}

export const CashflowLedgerTable: React.FC<CashflowLedgerTableProps> = ({
  entries,
  isLoading = false,
}) => {
  const formatRp = (val: number | undefined) => {
    if (val === undefined || isNaN(val)) return 'Rp 0,00';
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 2,
    }).format(val);
  };

  const columns: ColumnDef<CashflowLedgerEntry>[] = [
    {
      header: 'Tanggal',
      accessorKey: 'date',
      cell: (item) => (
        <span translate="no" className="notranslate text-xs text-slate-300 font-mono">
          {item.date}
        </span>
      ),
    },
    {
      header: 'No. Referensi',
      accessorKey: 'reference_number',
      cell: (item) => (
        <div className="flex items-center gap-1.5">
          <span translate="no" className="notranslate text-xs font-medium text-emerald-400 font-mono">
            {item.reference_number}
          </span>
          {item.target_path && (
            <Link
              href={item.target_path}
              className="text-slate-500 hover:text-emerald-400 transition-colors"
              title="Buka dokumen sumber"
            >
              <LuExternalLink className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      ),
    },
    {
      header: 'Tipe',
      accessorKey: 'entry_type',
      cell: (item) => {
        const isInflow = item.entry_type === 'INFLOW';
        return (
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border ${
              isInflow
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
            }`}
          >
            {isInflow ? (
              <LuArrowDownLeft className="w-3 h-3 text-emerald-400" />
            ) : (
              <LuArrowUpRight className="w-3 h-3 text-rose-400" />
            )}
            <span>{isInflow ? 'INFLOW' : 'OUTFLOW'}</span>
          </span>
        );
      },
    },
    {
      header: 'Pihak Terkait',
      accessorKey: 'counterparty',
      cell: (item) => (
        <div className="text-xs">
          <div className="font-medium text-slate-200">{item.counterparty}</div>
          <div className="text-[11px] text-slate-400">{item.category}</div>
        </div>
      ),
    },
    {
      header: 'Lokasi & Keterangan',
      accessorKey: 'description',
      cell: (item) => (
        <div className="text-xs max-w-xs">
          <div className="text-slate-300 font-medium truncate">{item.location_name || 'Semua Lokasi'}</div>
          <div className="text-[11px] text-slate-400 truncate">{item.description}</div>
        </div>
      ),
    },
    {
      header: 'Nominal Kotor',
      accessorKey: 'gross_amount',
      className: 'text-right',
      cell: (item) => (
        <span translate="no" className="notranslate text-xs text-slate-300 font-mono block text-right">
          {formatRp(item.gross_amount)}
        </span>
      ),
    },
    {
      header: 'Subsidi Ongkir',
      accessorKey: 'shipping_subsidy',
      className: 'text-right',
      cell: (item) => (
        <span
          translate="no"
          className={`notranslate text-xs font-mono block text-right ${
            item.shipping_subsidy > 0 ? 'text-amber-400' : 'text-slate-500'
          }`}
        >
          {item.shipping_subsidy > 0 ? `-${formatRp(item.shipping_subsidy)}` : '-'}
        </span>
      ),
    },
    {
      header: 'Kas Bersih',
      accessorKey: 'amount',
      className: 'text-right',
      cell: (item) => {
        const isInflow = item.entry_type === 'INFLOW';
        return (
          <span
            translate="no"
            className={`notranslate text-xs font-semibold font-mono block text-right ${
              isInflow ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {isInflow ? `+${formatRp(item.amount)}` : `-${formatRp(item.amount)}`}
          </span>
        );
      },
    },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: (item) => {
        if (!item.status && !item.payment_status) return <span className="text-xs text-slate-500">-</span>;
        return (
          <div className="flex flex-col gap-0.5 text-[10px]">
            {item.status && (
              <span className="text-slate-300">
                {item.status}
              </span>
            )}
            {item.payment_status && (
              <span className={item.payment_status === 'Lunas' ? 'text-emerald-400' : 'text-amber-400'}>
                {item.payment_status}
              </span>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <div className="bg-[#141A28] border border-slate-800 rounded-xl overflow-hidden shadow-sm">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-200">Buku Besar Transaksi Kas</h3>
          <p className="text-xs text-slate-400">
            Daftar mutasi kas masuk dari penjualan dan kas keluar belanja sarana produksi
          </p>
        </div>
      </div>
      <DataTable<CashflowLedgerEntry>
        columns={columns}
        data={entries}
        isLoading={isLoading}
        searchable={true}
        searchPlaceholder="Cari nomor nota, pihak terkait, lokasi..."
        pageSize={15}
        emptyTitle="Tidak ada catatan kas"
        emptyDescription="Tidak ada mutasi arus kas yang sesuai dengan parameter filter yang dipilih."
      />
    </div>
  );
};
