'use client';

import React from 'react';
import { StockHealthStatus } from '../types';
import { FaScroll } from 'react-icons/fa';

export interface StockHealthBadgeProps {
  status: StockHealthStatus;
  onClick?: () => void;
  interactive?: boolean;
  size?: 'sm' | 'md';
}

export const StockHealthBadge = ({
  status,
  onClick,
  interactive = true,
  size = 'sm',
}: StockHealthBadgeProps) => {
  let bgClass = 'bg-slate-800 text-slate-300 border-slate-700';
  let dotClass = 'bg-slate-400';
  let label = 'Tidak Diketahui';

  switch (status) {
    case 'SAFE':
      bgClass = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      dotClass = 'bg-emerald-400';
      label = 'Stok Aman';
      break;
    case 'LOW_STOCK':
      bgClass = 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      dotClass = 'bg-amber-400 animate-pulse';
      label = 'Stok Menipis';
      break;
    case 'OUT_OF_STOCK':
      bgClass = 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      dotClass = 'bg-rose-400';
      label = 'Stok Habis';
      break;
  }

  const paddingClass = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';

  if (!interactive || !onClick) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${bgClass} ${paddingClass}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      title="Klik untuk melihat riwayat Kartu Stok"
      className={`inline-flex items-center gap-1.5 font-medium rounded-full border transition-all cursor-pointer hover:ring-2 hover:ring-emerald-500/30 hover:scale-105 ${bgClass} ${paddingClass}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
      <span>{label}</span>
      <FaScroll className="w-2.5 h-2.5 opacity-60 hover:opacity-100 ml-0.5" />
    </button>
  );
};
