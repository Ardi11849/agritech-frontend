'use client';

import React from 'react';
import { FaTrash, FaCheckCircle, FaHourglassHalf } from 'react-icons/fa';
import { DataTable } from '@/modules/core/components/ui/DataTable';
import { TaxReport } from '../types';

interface TaxHistoryTableProps {
  reports: TaxReport[];
  isLoading: boolean;
  onDeleteReport: (id: string) => void;
  isSubmitting: boolean;
}

const MONTH_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export const TaxHistoryTable: React.FC<TaxHistoryTableProps> = ({
  reports,
  isLoading,
  onDeleteReport,
  isSubmitting,
}) => {
  const columns = [
    {
      header: 'Masa Pajak',
      cell: (item: TaxReport) => (
        <div className="flex flex-col">
          <span className="font-semibold text-slate-100 font-sans">
            {MONTH_NAMES[item.period_month - 1] || `Bulan ${item.period_month}`} {item.period_year}
          </span>
          <span translate="no" className="notranslate text-[11px] text-slate-500 font-mono">
            Periode: {String(item.period_month).padStart(2, '0')}/{item.period_year}
          </span>
        </div>
      ),
    },
    {
      header: 'Omzet Bruto (Rp)',
      cell: (item: TaxReport) => (
        <span translate="no" className="notranslate font-mono text-slate-200 text-xs">
          Rp {item.total_revenue.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      header: 'Tarif (%)',
      cell: (item: TaxReport) => (
        <span translate="no" className="notranslate font-mono text-indigo-400 text-xs font-semibold">
          {item.tax_rate_percent}%
        </span>
      ),
    },
    {
      header: 'Nominal Pajak',
      cell: (item: TaxReport) => (
        <span translate="no" className="notranslate font-mono font-bold text-rose-400 text-xs">
          Rp {item.tax_amount.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      header: 'Kode NTPN / Billing',
      cell: (item: TaxReport) => (
        <div className="flex flex-col font-mono text-xs">
          <span translate="no" className="notranslate text-emerald-400 font-semibold">
            {item.billing_code || '-'}
          </span>
          {item.notes && <span className="font-sans text-[11px] text-slate-500 truncate max-w-[180px]">{item.notes}</span>}
        </div>
      ),
    },
    {
      header: 'Tanggal Setor',
      cell: (item: TaxReport) => (
        <span className="text-slate-400 text-xs font-mono">
          {item.payment_date ? new Date(item.payment_date).toLocaleDateString('id-ID') : '-'}
        </span>
      ),
    },
    {
      header: 'Status',
      cell: (item: TaxReport) => (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border ${
            item.status === 'Paid'
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
              : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
          }`}
        >
          {item.status === 'Paid' ? (
            <>
              <FaCheckCircle className="w-3 h-3" />
              <span>Lunas</span>
            </>
          ) : (
            <>
              <FaHourglassHalf className="w-3 h-3" />
              <span>Belum Bayar</span>
            </>
          )}
        </span>
      ),
    },
    {
      header: 'Aksi',
      cell: (item: TaxReport) => (
        <button
          type="button"
          onClick={() => onDeleteReport(item.id)}
          disabled={isSubmitting}
          className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
          title="Hapus riwayat pajak"
        >
          <FaTrash className="w-3.5 h-3.5" />
        </button>
      ),
    },
  ];

  return (
    <div className="bg-[#141A28] border border-slate-800 rounded-2xl overflow-hidden shadow-xs space-y-3 p-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <div>
          <h3 className="text-sm font-bold text-slate-100">
            🧾 Riwayat Laporan & Pembayaran Pajak Bulanan
          </h3>
          <p className="text-xs text-slate-400">
            Daftar rekam jejak penyetoran PPh Final UMKM masa-masa sebelumnya
          </p>
        </div>
        <span className="text-xs text-slate-400 font-mono">
          Total Riwayat: {reports.length} Masa
        </span>
      </div>

      <DataTable
        columns={columns}
        data={reports}
        isLoading={isLoading}
        searchable={false}
      />
    </div>
  );
};
