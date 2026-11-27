'use client';

import React from 'react';
import { FaCheckCircle, FaExclamationTriangle, FaClock } from 'react-icons/fa';
import { TaxAlertStatus } from '../types';

interface TaxAlertBannerProps {
  alertStatus: TaxAlertStatus;
  deadlineDate: string;
  daysRemaining: number;
  periodMonth: number;
  periodYear: number;
  estimatedTaxAmount: number;
}

const MONTH_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export const TaxAlertBanner: React.FC<TaxAlertBannerProps> = ({
  alertStatus,
  deadlineDate,
  daysRemaining,
  periodMonth,
  periodYear,
  estimatedTaxAmount,
}) => {
  const monthName = MONTH_NAMES[periodMonth - 1] || `Bulan ${periodMonth}`;

  if (alertStatus === 'PAID') {
    return (
      <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
            <FaCheckCircle className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-sm text-emerald-200 block">
              Pajak Masa {monthName} {periodYear} Sudah Lunas
            </span>
            <span className="text-emerald-400/80">
              Kewajiban PPh Final UMKM periode ini telah disetorkan sesuai ketentuan perpajakan.
            </span>
          </div>
        </div>
        <span
          translate="no"
          className="notranslate font-mono font-bold text-emerald-400 px-3 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/30"
        >
          ✓ PAID
        </span>
      </div>
    );
  }

  if (alertStatus === 'OVERDUE') {
    const isZeroTax = (estimatedTaxAmount || 0) <= 0;

    if (isZeroTax) {
      return (
        <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700 text-slate-300 flex items-center justify-between text-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-slate-700 flex items-center justify-center text-slate-400">
              <FaClock className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-sm text-slate-200 block">
                Masa Pajak {monthName} {periodYear} (Nihil / Rp 0)
              </span>
              <span>
                Jatuh tempo pada <strong className="text-white">{deadlineDate}</strong>. Tidak terdapat transaksi penjualan realized pada masa pajak ini, sehingga tagihan pajak nihil (Rp 0,00).
              </span>
            </div>
          </div>
          <span
            translate="no"
            className="notranslate font-mono font-bold text-slate-400 px-3 py-1 rounded-lg bg-slate-800 border border-slate-700"
          >
            NIHIL
          </span>
        </div>
      );
    }

    return (
      <div className="p-4 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-300 flex items-center justify-between text-xs animate-pulse">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-rose-500/20 flex items-center justify-center text-rose-400">
            <FaExclamationTriangle className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-sm text-rose-200 block">
              ⚠️ Terlambat: Batas Waktu Setor Pajak Telah Lewat!
            </span>
            <span>
              Jatuh tempo pada <strong className="text-white">{deadlineDate}</strong> (lewat{' '}
              {Math.abs(daysRemaining)} hari). Segera setorkan tagihan{' '}
              <strong translate="no" className="notranslate text-white font-mono">
                Rp {estimatedTaxAmount.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
              </strong>{' '}
              untuk menghindari sanksi denda administrasi.
            </span>
          </div>
        </div>
        <span
          translate="no"
          className="notranslate font-mono font-bold text-rose-400 px-3 py-1 rounded-lg bg-rose-500/20 border border-rose-500/30"
        >
          OVERDUE
        </span>
      </div>
    );
  }

  if (alertStatus === 'WARNING_H7') {
    return (
      <div className="p-4 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-300 flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
            <FaClock className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-sm text-amber-200 block">
              Peringatan H-7: Jatuh Tempo Pembayaran Pajak Semakin Dekat
            </span>
            <span>
              Tersisa <strong className="text-white">{daysRemaining} hari</strong> hingga tanggal jatuh tempo (
              {deadlineDate}). Siapkan kode billing NTPN untuk penyetoran tagihan.
            </span>
          </div>
        </div>
        <span
          translate="no"
          className="notranslate font-mono font-bold text-amber-400 px-3 py-1 rounded-lg bg-amber-500/20 border border-amber-500/30"
        >
          H-{daysRemaining} WARNING
        </span>
      </div>
    );
  }

  // NORMAL
  return (
    <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-300 flex items-center justify-between text-xs">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
          <FaClock className="w-4 h-4" />
        </div>
        <div>
          <span className="font-bold text-sm text-blue-200 block">
            Masa Pajak {monthName} {periodYear} (Belum Disetor)
          </span>
          <span>
            Jatuh tempo penyetoran tanggal <strong className="text-white">{deadlineDate}</strong> (sisa{' '}
            {daysRemaining} hari kalender).
          </span>
        </div>
      </div>
      <span
        translate="no"
        className="notranslate font-mono font-bold text-blue-400 px-3 py-1 rounded-lg bg-blue-500/20 border border-blue-500/30"
      >
        UNPAID
      </span>
    </div>
  );
};
