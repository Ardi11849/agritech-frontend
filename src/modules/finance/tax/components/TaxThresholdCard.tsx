'use client';

import React from 'react';
import { FaChartBar, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { TaxCurrentPeriod } from '../types';

interface TaxThresholdCardProps {
  currentPeriod: TaxCurrentPeriod;
  isLoading?: boolean;
}

const SHORT_MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
];

const formatIdr = (amount: number): string =>
  `Rp ${(Number(amount) || 0).toLocaleString('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const TaxThresholdCard: React.FC<TaxThresholdCardProps> = ({
  currentPeriod,
  isLoading = false,
}) => {
  if (currentPeriod.taxpayer_type !== 'Individual') {
    return null;
  }

  if (isLoading) {
    return (
      <div className="p-5 rounded-2xl bg-[#141A28] border border-slate-800 space-y-4 animate-pulse">
        <div className="flex items-center justify-between">
          <div className="h-5 w-64 rounded bg-slate-800" />
          <div className="h-6 w-28 rounded-full bg-slate-800" />
        </div>
        <div className="h-3 w-full rounded-full bg-slate-800" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="h-20 rounded-xl bg-slate-800/60" />
          <div className="h-20 rounded-xl bg-slate-800/60" />
          <div className="h-20 rounded-xl bg-slate-800/60" />
        </div>
      </div>
    );
  }

  const threshold = Number(currentPeriod.tax_free_threshold) || 500000000;
  const ytdBefore = Number(currentPeriod.ytd_revenue_before_period) || 0;
  const ytdCumulative = Number(currentPeriod.ytd_cumulative_revenue) || 0;
  const remainingQuota = Number(currentPeriod.remaining_tax_free_quota) || 0;
  const taxableRevenue = Number(currentPeriod.taxable_revenue) || 0;
  const usagePercent = Math.min(
    100,
    Math.max(0, Number(currentPeriod.threshold_usage_percent) || 0)
  );
  const shortMonth = SHORT_MONTH_NAMES[currentPeriod.period_month - 1] || `Bln ${currentPeriod.period_month}`;

  const isExceeded = usagePercent >= 100;
  const isNearLimit = !isExceeded && usagePercent >= 80;

  const barGradient = isExceeded
    ? 'from-rose-600 to-rose-400'
    : isNearLimit
    ? 'from-amber-600 to-amber-400'
    : 'from-emerald-600 to-teal-400';

  const statusBadgeClass = isExceeded
    ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
    : isNearLimit
    ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
    : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';

  const statusLabel = isExceeded
    ? 'Batas Terlampaui — PPh Aktif pada Kelebihan Omzet'
    : isNearLimit
    ? 'Mendekati Batas Omzet Kena Pajak'
    : 'Masih di Bawah Batas Bebas Pajak';

  return (
    <div className="p-5 rounded-2xl bg-[#141A28] border border-slate-800 shadow-xs space-y-4">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 flex-shrink-0 mt-0.5">
            <FaChartBar className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white tracking-tight">
              Pelacakan Kuota Bebas Pajak Tahunan{' '}
              <span className="text-teal-400 font-semibold">
                (WP Orang Pribadi — Tahun <span translate="no" className="notranslate">{currentPeriod.period_year}</span>)
              </span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Berdasarkan{' '}
              <span translate="no" className="notranslate font-medium text-slate-300">
                UU 7/2021
              </span>{' '}
              &amp;{' '}
              <span translate="no" className="notranslate font-medium text-slate-300">
                PP 55/2022
              </span>
              : omzet kumulatif s/d{' '}
              <span translate="no" className="notranslate font-mono text-slate-200">
                {formatIdr(threshold)}
              </span>
              /tahun bebas PPh Final{' '}
              <span translate="no" className="notranslate font-mono text-slate-200">
                {currentPeriod.tax_rate_percent}%
              </span>
              .
            </p>
          </div>
        </div>

        <div className="flex items-center flex-wrap gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${statusBadgeClass}`}
          >
            {isExceeded || isNearLimit ? (
              <FaExclamationTriangle className="w-3 h-3 flex-shrink-0" />
            ) : (
              <FaCheckCircle className="w-3 h-3 flex-shrink-0" />
            )}
            <span>{statusLabel}</span>
          </span>
          <span
            translate="no"
            className="notranslate font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#080D1A] border border-slate-800 text-slate-200"
          >
            {usagePercent.toFixed(2)}%
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="w-full h-3 rounded-full bg-[#080D1A] border border-slate-800/80 overflow-hidden p-0.5">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${barGradient} transition-all duration-500 ease-out`}
            style={{ width: `${Math.max(usagePercent > 0 ? 1.5 : 0, usagePercent)}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span translate="no" className="notranslate">
            0% (Rp 0)
          </span>
          <span translate="no" className="notranslate">
            100% ({formatIdr(threshold)})
          </span>
        </div>
      </div>

      {/* 3 Compact Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-xl bg-[#080D1A] border border-slate-800/90 space-y-1">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Omzet Kumulatif (<span translate="no" className="notranslate">YTD</span>: Jan – {shortMonth})
          </p>
          <p translate="no" className="notranslate text-sm font-bold font-mono text-white">
            {formatIdr(ytdCumulative)}
          </p>
          <p className="text-[11px] text-slate-500">
            Bulan sebelumnya:{' '}
            <span translate="no" className="notranslate font-mono text-slate-400">
              {formatIdr(ytdBefore)}
            </span>
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-[#080D1A] border border-slate-800/90 space-y-1">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Sisa Kuota Bebas Pajak
          </p>
          <p
            translate="no"
            className={`notranslate text-sm font-bold font-mono ${
              remainingQuota > 0 ? 'text-teal-400' : 'text-rose-400'
            }`}
          >
            {formatIdr(remainingQuota)}
          </p>
          <p className="text-[11px] text-slate-500">
            Dari batas{' '}
            <span translate="no" className="notranslate font-mono text-slate-400">
              {formatIdr(threshold)}
            </span>
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-[#080D1A] border border-slate-800/90 space-y-1">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Omzet Kena Pajak Bulan Ini (<span translate="no" className="notranslate">DPP</span>)
          </p>
          <p
            translate="no"
            className={`notranslate text-sm font-bold font-mono ${
              taxableRevenue > 0 ? 'text-amber-300' : 'text-emerald-400'
            }`}
          >
            {formatIdr(taxableRevenue)}
          </p>
          <p className="text-[11px] text-slate-500">
            Tarif{' '}
            <span translate="no" className="notranslate font-mono text-slate-400">
              {currentPeriod.tax_rate_percent}%
            </span>{' '}
            berlaku pada kelebihan omzet
          </p>
        </div>
      </div>
    </div>
  );
};
