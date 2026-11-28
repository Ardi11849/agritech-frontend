// agritech-frontend/src/modules/reports/summary/components/ExportCsvButton.tsx
'use client';

import React from 'react';
import { LuDownload } from 'react-icons/lu';
import { triggerGlobalToast } from '@/modules/core/context/ToastContext';
import { CashflowLedgerEntry, CashflowSummaryKpi } from '../../types';

interface ExportCsvButtonProps {
  entries: CashflowLedgerEntry[];
  kpi?: CashflowSummaryKpi;
  startDate?: string;
  endDate?: string;
}

export const ExportCsvButton: React.FC<ExportCsvButtonProps> = ({
  entries,
  kpi,
  startDate,
  endDate,
}) => {
  const handleExportCsv = () => {
    if (!entries.length) {
      triggerGlobalToast({
        type: 'warning',
        message: 'Tidak ada data transaksi untuk diekspor.',
      });
      return;
    }

    const headers = [
      'Tanggal',
      'No. Referensi',
      'Tipe',
      'Kategori',
      'Pihak Terkait',
      'Lokasi',
      'Keterangan',
      'Nominal Kotor (Rp)',
      'Subsidi Ongkir (Rp)',
      'Kas Bersih (Rp)',
      'Status Realisasi',
      'Status Bayar',
    ];

    const escapeCsv = (val: unknown) => {
      if (val === null || val === undefined) return '""';
      const str = String(val).replace(/"/g, '""');
      return `"${str}"`;
    };

    const rows = entries.map((entry) => [
      escapeCsv(entry.date),
      escapeCsv(entry.reference_number),
      escapeCsv(entry.entry_type),
      escapeCsv(entry.category),
      escapeCsv(entry.counterparty),
      escapeCsv(entry.location_name),
      escapeCsv(entry.description),
      escapeCsv(entry.gross_amount),
      escapeCsv(entry.shipping_subsidy),
      escapeCsv(entry.entry_type === 'INFLOW' ? entry.amount : -entry.amount),
      escapeCsv(entry.status || '-'),
      escapeCsv(entry.payment_status || '-'),
    ]);

    // Tambahkan header ringkasan di baris awal
    const summaryRows = [
      ['LAPORAN BUKU BESAR ARUS KAS KEBUN'],
      [`Periode: ${startDate || '-'} s/d ${endDate || '-'}`],
      [`Total Inflow (Rp): ${kpi?.total_inflow ?? 0}`],
      [`Total Outflow (Rp): ${kpi?.total_outflow ?? 0}`],
      [`Net Cashflow (Rp): ${kpi?.net_cashflow ?? 0}`],
      [`Margin Kas (%): ${(kpi?.profit_margin_percent ?? 0).toFixed(2)}%`],
      [], // baris kosong
    ];

    const csvContent =
      'data:text/csv;charset=utf-8,\uFEFF' +
      summaryRows.map((r) => r.join(',')).join('\n') +
      headers.join(',') +
      '\n' +
      rows.map((e) => e.join(',')).join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    const filename = `Laporan_Arus_Kas_${startDate || 'all'}_sd_${endDate || 'now'}.csv`;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      onClick={handleExportCsv}
      type="button"
      className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-200 bg-[#141A28] hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors shadow-sm"
    >
      <LuDownload className="w-4 h-4 text-emerald-400" />
      <span>Export CSV</span>
    </button>
  );
};
