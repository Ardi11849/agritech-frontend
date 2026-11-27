import React from 'react';
import { FaEye, FaEdit, FaTrash, FaFileInvoiceDollar } from 'react-icons/fa';
import { SaleItem } from '../types';
import { DataTable, ColumnDef } from '@/modules/core/components/ui/DataTable';
import { QuickStatusDropdown } from './QuickStatusDropdown';

interface SaleTableProps {
  sales: SaleItem[];
  isLoading?: boolean;
  onViewDetail: (item: SaleItem) => void;
  onEdit: (item: SaleItem) => void;
  onDelete: (item: SaleItem) => void;
  onMarkAsRealized: (item: SaleItem) => void;
  onMarkAsPaid: (item: SaleItem) => void;
}

export const SaleTable: React.FC<SaleTableProps> = ({
  sales,
  isLoading = false,
  onViewDetail,
  onEdit,
  onDelete,
  onMarkAsRealized,
  onMarkAsPaid,
}) => {
  const columns: ColumnDef<SaleItem>[] = [
    {
      header: 'Tanggal',
      cell: (row: SaleItem) => (
        <span className="text-xs text-slate-300 whitespace-nowrap">
          {new Date(row.sale_date).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })}
        </span>
      ),
    },
    {
      header: 'No. Faktur',
      cell: (row: SaleItem) => (
        <div className="flex items-center gap-1.5 font-mono text-xs">
          <FaFileInvoiceDollar className="w-3 h-3 text-emerald-400 flex-shrink-0" />
          <span translate="no" className="notranslate text-emerald-300 font-medium">
            {row.sale_number}
          </span>
        </div>
      ),
    },
    {
      header: 'Pelanggan',
      cell: (row: SaleItem) => (
        <div>
          <div className="text-xs font-semibold text-slate-200">
            {row.customer_name || 'Pembeli Langsung'}
          </div>
          <div className="text-[11px] text-slate-400">{row.sales_channel || 'Direct'}</div>
        </div>
      ),
    },
    {
      header: 'Sesi Tanam',
      cell: (row: SaleItem) => (
        <div>
          <div translate="no" className="notranslate text-xs text-slate-300 font-medium truncate max-w-[150px]">
            {row.session_name}
          </div>
          <div className="text-[11px] text-emerald-400/80">{row.plant_name || '-'}</div>
        </div>
      ),
    },
    {
      header: 'Kuantitas (Kg)',
      cell: (row: SaleItem) => (
        <div>
          <div translate="no" className="notranslate text-xs font-mono font-semibold text-slate-100">
            {row.quantity?.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}{' '}
            {row.unit || 'Kg'}
          </div>
          {row.requested_quantity > 0 && (
            <div className="text-[10px] text-slate-400 font-mono">
              Fulfill: {row.fulfillment_rate_percent}%
            </div>
          )}
        </div>
      ),
    },
    {
      header: 'Penerimaan Bersih',
      cell: (row: SaleItem) => (
        <div>
          <div translate="no" className="notranslate text-xs font-mono font-bold text-emerald-400">
            Rp {row.net_proceeds?.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          {row.seller_shipping_subsidy > 0 && (
            <div translate="no" className="notranslate text-[10px] text-rose-400 font-mono">
              Subsidi: -Rp {row.seller_shipping_subsidy?.toLocaleString('id-ID')}
            </div>
          )}
        </div>
      ),
    },
    {
      header: 'Status',
      cell: (row: SaleItem) => (
        <span
          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
            row.status === 'Realized'
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
          }`}
        >
          {row.status === 'Realized' ? '✓ Realized' : '⏳ Order'}
        </span>
      ),
    },
    {
      header: 'Bayar',
      cell: (row: SaleItem) => (
        <span
          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
            row.payment_status === 'Lunas'
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
          }`}
        >
          {row.payment_status === 'Lunas' ? 'Lunas' : 'Piutang'}
        </span>
      ),
    },
    {
      header: 'Aksi Cepat',
      cell: (row: SaleItem) => (
        <QuickStatusDropdown
          sale={row}
          onMarkAsRealized={onMarkAsRealized}
          onMarkAsPaid={onMarkAsPaid}
        />
      ),
    },
    {
      header: 'Aksi',
      cell: (row: SaleItem) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onViewDetail(row)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors cursor-pointer"
            title="Lihat Detail Faktur"
          >
            <FaEye className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onEdit(row)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-blue-400 hover:bg-slate-800 transition-colors cursor-pointer"
            title="Edit Data Penjualan"
          >
            <FaEdit className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(row)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
            title="Hapus Transaksi Penjualan"
          >
            <FaTrash className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <DataTable data={sales} columns={columns} isLoading={isLoading} searchable={false} />
  );
};
