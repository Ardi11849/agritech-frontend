// agritech-frontend/src/modules/reports/summary/components/PrintLedgerTemplate.tsx
'use client';

import React from 'react';
import { CashflowLedgerEntry, CashflowSummaryKpi } from '../../types';

interface PrintLedgerTemplateProps {
  entries: CashflowLedgerEntry[];
  kpi?: CashflowSummaryKpi;
  startDate?: string;
  endDate?: string;
  locationName?: string;
}

export const PrintLedgerTemplate: React.FC<PrintLedgerTemplateProps> = ({
  entries,
  kpi,
  startDate,
  endDate,
  locationName = 'Semua Lokasi Kebun',
}) => {
  const formatRp = (val: number | undefined) => {
    if (val === undefined || isNaN(val)) return 'Rp 0,00';
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 2,
    }).format(val);
  };

  const currentDateStr = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="hidden print:block print:w-full print:text-black print:bg-white print:p-6 print:text-xs">
      {/* KOP RESMI LAPORAN */}
      <div className="border-b-2 border-black pb-3 mb-4 flex justify-between items-start">
        <div>
          <h1 className="text-base font-bold tracking-tight uppercase">PT AGRO TEKNOLOGI LESTARI</h1>
          <p className="text-[11px] text-gray-700">Smart Farm Aeroponics Management System</p>
          <p className="text-[10px] text-gray-600">Jl. Perkebunan Mandiri No. 12, Lembang, Jawa Barat</p>
        </div>
        <div className="text-right">
          <span className="inline-block border border-black px-2 py-0.5 text-[10px] font-semibold uppercase mb-1">
            Dokumen Keuangan
          </span>
          <p className="text-[10px] text-gray-700">Tanggal Cetak: {currentDateStr}</p>
        </div>
      </div>

      {/* JUDUL LAPORAN */}
      <div className="text-center mb-4">
        <h2 className="text-sm font-bold uppercase tracking-wider">LAPORAN BUKU BESAR ARUS KAS KEBUN</h2>
        <p className="text-[11px] text-gray-700">
          Periode: {startDate || '-'} s/d {endDate || '-'} • Lokasi: {locationName}
        </p>
      </div>

      {/* RINGKASAN REKAPITULASI KAS */}
      <div className="border border-black p-3 mb-4 grid grid-cols-2 gap-2 text-[11px]">
        <div>
          <div className="flex justify-between py-0.5">
            <span className="font-medium">Total Pemasukan Bersih:</span>
            <span className="font-semibold">{formatRp(kpi?.total_inflow)}</span>
          </div>
          <div className="flex justify-between py-0.5">
            <span className="font-medium">Total Pengeluaran Kas:</span>
            <span className="font-semibold">{formatRp(kpi?.total_outflow)}</span>
          </div>
        </div>
        <div>
          <div className="flex justify-between py-0.5">
            <span className="font-medium">Arus Kas Bersih (Net):</span>
            <span className="font-bold">{formatRp(kpi?.net_cashflow)}</span>
          </div>
          <div className="flex justify-between py-0.5">
            <span className="font-medium">Margin Arus Kas:</span>
            <span className="font-semibold">{(kpi?.profit_margin_percent ?? 0).toFixed(2)}%</span>
          </div>
        </div>
      </div>

      {/* TABEL BUKU BESAR */}
      <table className="w-full border-collapse border border-black text-[10px] mb-6">
        <thead>
          <tr className="bg-gray-100 border-b border-black text-center">
            <th className="border border-black p-1 w-8">No</th>
            <th className="border border-black p-1 w-20">Tanggal</th>
            <th className="border border-black p-1 w-28">No. Transaksi</th>
            <th className="border border-black p-1 w-16">Tipe</th>
            <th className="border border-black p-1">Pihak Terkait</th>
            <th className="border border-black p-1">Keterangan</th>
            <th className="border border-black p-1 w-24 text-right">Kas Bersih (Rp)</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, idx) => (
            <tr key={entry.id} className="border-b border-gray-300">
              <td className="border border-black p-1 text-center">{idx + 1}</td>
              <td className="border border-black p-1 text-center">{entry.date}</td>
              <td className="border border-black p-1 font-mono">{entry.reference_number}</td>
              <td className="border border-black p-1 text-center font-semibold">
                {entry.entry_type}
              </td>
              <td className="border border-black p-1">{entry.counterparty}</td>
              <td className="border border-black p-1">{entry.description}</td>
              <td className="border border-black p-1 text-right font-mono font-semibold">
                {entry.entry_type === 'INFLOW'
                  ? formatRp(entry.amount)
                  : `(${formatRp(entry.amount)})`}
              </td>
            </tr>
          ))}
          {entries.length === 0 && (
            <tr>
              <td colSpan={7} className="border border-black p-3 text-center italic">
                Tidak ada data transaksi pada periode ini.
              </td>
            </tr>
          )}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-black bg-gray-100 font-bold">
            <td colSpan={6} className="border border-black p-1 text-right">
              TOTAL SALDO AKHIR KAS (NET CASHFLOW):
            </td>
            <td className="border border-black p-1 text-right font-mono">
              {formatRp(kpi?.net_cashflow)}
            </td>
          </tr>
        </tfoot>
      </table>

      {/* PENGESAHAN / TANDA TANGAN */}
      <div className="grid grid-cols-2 gap-8 text-center pt-4 page-break-inside-avoid">
        <div>
          <p className="text-[10px] text-gray-700 mb-12">Mengetahui & Menyetujui,</p>
          <div className="border-t border-black w-48 mx-auto"></div>
          <p className="font-semibold text-[10px] mt-1">Manajer Operasional Kebun</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-700 mb-12">Disiapkan Oleh,</p>
          <div className="border-t border-black w-48 mx-auto"></div>
          <p className="font-semibold text-[10px] mt-1">Bagian Akuntansi / Keuangan</p>
        </div>
      </div>
    </div>
  );
};
