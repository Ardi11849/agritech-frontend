'use client';

import React from 'react';
import { HppSessionItem } from '../types';

interface RHPPVisualsProps {
  summary: HppSessionItem;
}

export const RHPPVisuals: React.FC<RHPPVisualsProps> = ({ summary }) => {
  const directPct = summary.total_hpp > 0 ? (summary.direct_costs / summary.total_hpp) * 100 : 0;
  const sharedPct = summary.total_hpp > 0 ? (summary.allocated_shared_costs / summary.total_hpp) * 100 : 0;
  const assetPct = summary.total_hpp > 0 ? (summary.allocated_asset_costs / summary.total_hpp) * 100 : 0;

  return (
    <div className="bg-[#141A28] border border-slate-800 rounded-2xl p-5 shadow-xs space-y-4">
      <h3 className="text-sm font-bold text-slate-100">
        📊 Visualisasi Komposisi Biaya HPP & Keseimbangan Pendapatan
      </h3>

      <div className="space-y-2">
        <div className="flex justify-between text-xs text-slate-300 font-mono">
          <span>
            Struktur Biaya HPP (Rp {summary.total_hpp.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })})
          </span>
          <div className="flex gap-4 text-[11px]">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>Direct: {directPct.toFixed(1)}%</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              <span>Shared: {sharedPct.toFixed(1)}%</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span>Asset: {assetPct.toFixed(1)}%</span>
            </span>
          </div>
        </div>

        {/* Progress Bar Multi-Segment */}
        <div className="w-full h-3.5 rounded-full bg-slate-900 border border-slate-800 overflow-hidden flex">
          <div
            style={{ width: `${directPct}%` }}
            className="bg-emerald-500 hover:opacity-90 transition-all"
            title={`Biaya Langsung: Rp ${summary.direct_costs.toLocaleString('id-ID')} (${directPct.toFixed(1)}%)`}
          />
          <div
            style={{ width: `${sharedPct}%` }}
            className="bg-indigo-500 hover:opacity-90 transition-all"
            title={`Biaya Bersama (Shared): Rp ${summary.allocated_shared_costs.toLocaleString('id-ID')} (${sharedPct.toFixed(1)}%)`}
          />
          <div
            style={{ width: `${assetPct}%` }}
            className="bg-amber-500 hover:opacity-90 transition-all"
            title={`Penyusutan Aset: Rp ${summary.allocated_asset_costs.toLocaleString('id-ID')} (${assetPct.toFixed(1)}%)`}
          />
        </div>
      </div>
    </div>
  );
};
