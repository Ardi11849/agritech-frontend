'use client';

import React from 'react';
import { FaExclamationTriangle, FaTimes, FaArrowRight } from 'react-icons/fa';

export interface LowStockAlertBannerProps {
  lowStockCount: number;
  outOfStockCount: number;
  onFilterCritical: () => void;
  onDismiss?: () => void;
}

export const LowStockAlertBanner = ({
  lowStockCount,
  outOfStockCount,
  onFilterCritical,
  onDismiss,
}: LowStockAlertBannerProps) => {
  const totalCritical = lowStockCount + outOfStockCount;

  if (totalCritical === 0) return null;

  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in duration-300">
      <div className="flex items-start sm:items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center flex-shrink-0">
          <FaExclamationTriangle className="w-4 h-4" />
        </div>
        <div>
          <span className="font-semibold text-xs sm:text-sm text-white">
            Peringatan Ambang Batas Stok Minimum
          </span>
          <p className="text-[11px] sm:text-xs text-amber-300/90 mt-0.5">
            Terdapat <span className="font-bold text-white">{totalCritical} item</span> membutuhkan restock/pengadaan segera{' '}
            ({lowStockCount > 0 && <span className="text-amber-300 font-medium">{lowStockCount} Stok Menipis</span>}
            {lowStockCount > 0 && outOfStockCount > 0 && <span>, </span>}
            {outOfStockCount > 0 && <span className="text-rose-400 font-medium">{outOfStockCount} Stok Habis</span>}).
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-auto">
        <button
          type="button"
          onClick={onFilterCritical}
          className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <span>Lihat Item Kritis</span>
          <FaArrowRight className="w-3 h-3" />
        </button>
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            title="Sembunyikan peringatan"
            className="p-1.5 rounded-lg text-amber-400/80 hover:text-white hover:bg-amber-500/20 transition-colors cursor-pointer"
          >
            <FaTimes className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
