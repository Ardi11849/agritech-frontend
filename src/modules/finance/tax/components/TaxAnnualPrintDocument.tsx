'use client';

import React from 'react';
import { TaxAnnualRecapResponse, TaxAnnualMonthRow } from '../types';
import { CompanyProfile } from '@/modules/masters/company/types';

interface TaxAnnualPrintDocumentProps {
  recap: TaxAnnualRecapResponse;
  company: CompanyProfile;
}

const formatIdr = (amount: number): string =>
  `Rp ${(Number(amount) || 0).toLocaleString('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const getPrintStatusText = (row: TaxAnnualMonthRow): string => {
  if (row.status === 'Paid') return 'LUNAS';
  if (row.is_tax_exempt) return 'BEBAS PAJAK';
  if ((Number(row.tax_amount) || 0) <= 0) return 'NIHIL';
  return 'BELUM BAYAR';
};

export const TaxAnnualPrintDocument: React.FC<TaxAnnualPrintDocumentProps> = ({
  recap,
  company,
}) => {
  const businessName = (company.business_name || '').trim() || 'AgriTech Smart Farm';
  const ownerName = (company.owner_name || '').trim();
  const address = (company.address || '').trim();
  const phone = (company.phone || '').trim();
  const npwp = (company.npwp || '').trim();
  const isIndividual = recap.taxpayer_type === 'Individual';
  const printDate = new Date().toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="bg-white text-slate-900 p-2 font-sans text-[11px] leading-snug">
      {/* Kop Usaha Resmi */}
      <div className="border-b-2 border-slate-900 pb-2.5 flex items-start justify-between gap-4">
        <div className="space-y-0.5">
          <h1
            translate="no"
            className="notranslate text-base font-extrabold uppercase tracking-tight text-slate-900"
          >
            {businessName}
          </h1>
          {address && <p className="text-[10px] text-slate-700">{address}</p>}
          {(phone || npwp) && (
            <p className="text-[10px] text-slate-600">
              {phone && (
                <span>
                  Telp/WA:{' '}
                  <strong translate="no" className="notranslate font-mono">
                    {phone}
                  </strong>
                </span>
              )}
              {phone && npwp && <span className="mx-2 text-slate-400">•</span>}
              {npwp && (
                <span>
                  NPWP:{' '}
                  <strong translate="no" className="notranslate font-mono">
                    {npwp}
                  </strong>
                </span>
              )}
            </p>
          )}
        </div>

        <div className="text-right">
          <h2 className="text-xs font-extrabold uppercase tracking-wide text-slate-900">
            REKAPITULASI PEREDARAN BRUTO DAN PEMBAYARAN PPH FINAL UMKM (PP 55/2022)
          </h2>
          <p className="text-xs font-bold text-emerald-700 mt-0.5">
            TAHUN PAJAK <span translate="no" className="notranslate font-mono">{recap.year}</span>
          </p>
        </div>
      </div>

      {/* Blok Identitas Wajib Pajak */}
      <div className="grid grid-cols-3 gap-4 py-2.5 text-[10px] border-b border-slate-300">
        <div>
          <span className="text-slate-500">Wajib Pajak / Pemilik: </span>
          <strong translate="no" className="notranslate text-slate-900">
            {ownerName || businessName}
          </strong>
          {npwp && (
            <div className="mt-0.5">
              <span className="text-slate-500">NPWP / NIK: </span>
              <strong translate="no" className="notranslate font-mono text-slate-900">
                {npwp}
              </strong>
            </div>
          )}
        </div>
        <div>
          <span className="text-slate-500">Jenis Wajib Pajak: </span>
          <strong className="text-slate-900">
            {isIndividual ? 'WP Orang Pribadi' : 'WP Badan Usaha'}
          </strong>
          <div className="mt-0.5">
            <span className="text-slate-500">Tarif PPh Final: </span>
            <strong translate="no" className="notranslate font-mono text-slate-900">
              {Number(recap.tax_rate_percent).toFixed(2)}%
            </strong>
          </div>
        </div>
        <div className="text-right">
          <span className="text-slate-500">Batas Bebas Pajak Tahunan: </span>
          <strong translate="no" className="notranslate font-mono text-slate-900">
            {isIndividual ? formatIdr(recap.tax_free_threshold) : 'Rp 0,00 (Tidak Berlaku)'}
          </strong>
          <div className="mt-0.5">
            <span className="text-slate-500">Total Lunas / Sisa: </span>
            <strong translate="no" className="notranslate font-mono text-slate-900">
              {formatIdr(recap.totals.total_tax_paid)} / {formatIdr(recap.totals.total_tax_unpaid)}
            </strong>
          </div>
        </div>
      </div>

      {/* Tabel 12 Baris Penuh (Januari s/d Desember) + TOTAL */}
      <table className="w-full border-collapse border border-slate-400 mt-3 text-[10px]">
        <thead>
          <tr className="bg-slate-100 text-slate-800">
            <th className="border border-slate-400 px-2 py-1.5 text-left">Masa Pajak</th>
            <th className="border border-slate-400 px-2 py-1.5 text-center w-14">Jml Trx</th>
            <th className="border border-slate-400 px-2 py-1.5 text-right">Omzet Bruto (Rp)</th>
            <th className="border border-slate-400 px-2 py-1.5 text-right">Akumulasi YTD (Rp)</th>
            <th className="border border-slate-400 px-2 py-1.5 text-right">DPP Kena Pajak (Rp)</th>
            <th className="border border-slate-400 px-2 py-1.5 text-right">PPh Final (Rp)</th>
            <th className="border border-slate-400 px-2 py-1.5 text-center w-24">Status</th>
            <th className="border border-slate-400 px-2 py-1.5 text-left">Kode NTPN / Billing</th>
          </tr>
        </thead>
        <tbody>
          {recap.months.map((row) => (
            <tr key={row.month}>
              <td className="border border-slate-400 px-2 py-1 font-medium text-slate-900">
                {row.month_name} {recap.year}
              </td>
              <td translate="no" className="notranslate border border-slate-400 px-2 py-1 text-center font-mono">
                {row.realized_sales_count}
              </td>
              <td translate="no" className="notranslate border border-slate-400 px-2 py-1 text-right font-mono">
                {formatIdr(row.gross_revenue)}
              </td>
              <td translate="no" className="notranslate border border-slate-400 px-2 py-1 text-right font-mono">
                {formatIdr(row.cumulative_ytd_revenue)}
              </td>
              <td translate="no" className="notranslate border border-slate-400 px-2 py-1 text-right font-mono">
                {formatIdr(row.taxable_revenue)}
              </td>
              <td translate="no" className="notranslate border border-slate-400 px-2 py-1 text-right font-mono font-semibold">
                {formatIdr(row.tax_amount)}
              </td>
              <td translate="no" className="notranslate border border-slate-400 px-2 py-1 text-center font-mono font-semibold">
                {getPrintStatusText(row)}
              </td>
              <td translate="no" className="notranslate border border-slate-400 px-2 py-1 font-mono text-slate-700">
                {row.billing_code || '-'}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="bg-slate-100 font-bold text-slate-900">
            <td className="border border-slate-400 px-2 py-1.5">
              TOTAL TAHUN <span translate="no" className="notranslate">{recap.year}</span>
            </td>
            <td translate="no" className="notranslate border border-slate-400 px-2 py-1.5 text-center font-mono">
              {recap.totals.total_sales_count}
            </td>
            <td translate="no" className="notranslate border border-slate-400 px-2 py-1.5 text-right font-mono">
              {formatIdr(recap.totals.total_gross_revenue)}
            </td>
            <td className="border border-slate-400 px-2 py-1.5 text-right font-mono">—</td>
            <td translate="no" className="notranslate border border-slate-400 px-2 py-1.5 text-right font-mono">
              {formatIdr(recap.totals.total_taxable_revenue)}
            </td>
            <td translate="no" className="notranslate border border-slate-400 px-2 py-1.5 text-right font-mono">
              {formatIdr(recap.totals.total_tax_payable)}
            </td>
            <td colSpan={2} className="border border-slate-400 px-2 py-1.5 text-[10px]">
              Lunas:{' '}
              <span translate="no" className="notranslate font-mono">
                {formatIdr(recap.totals.total_tax_paid)}
              </span>{' '}
              | Sisa:{' '}
              <span translate="no" className="notranslate font-mono">
                {formatIdr(recap.totals.total_tax_unpaid)}
              </span>
            </td>
          </tr>
        </tfoot>
      </table>

      {/* Catatan Arsip & Tanda Tangan Wajib Pajak */}
      <div className="flex items-end justify-between gap-6 pt-5">
        <div className="max-w-[65%] text-[10px] text-slate-600 space-y-1">
          <p className="font-semibold text-slate-800">Catatan Lampiran SPT Tahunan (PP 55/2022):</p>
          <p>
            Dokumen ini merupakan rekapitulasi peredaran bruto dan pembayaran PPh Final UMKM berdasarkan transaksi penjualan berstatus Realized untuk keperluan arsip dan pelaporan SPT Tahunan melalui Coretax DJP.
          </p>
        </div>

        <div className="text-center w-56 space-y-10 text-[10px]">
          <p>
            Dicetak pada <span translate="no" className="notranslate font-medium">{printDate}</span>
            <br />
            Wajib Pajak / Penanggung Jawab,
          </p>
          <p
            translate="no"
            className="notranslate border-t border-slate-500 pt-1 font-bold text-slate-900"
          >
            {ownerName || businessName}
          </p>
        </div>
      </div>
    </div>
  );
};
