'use client';

import React from 'react';
import { HppSessionItem } from '../types';

interface RHPPFormulaCardProps {
  summary: HppSessionItem;
}

export const RHPPFormulaCard: React.FC<RHPPFormulaCardProps> = ({ summary }) => {
  const isProfit = summary.net_profit >= 0;

  return (
    <div className="bg-[#141A28] border border-slate-800 rounded-2xl p-5 shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <span>📐 Logika Rumus Finansial & Unit Economics Sesi (RHPP)</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Perhitungan berpresisi tinggi deterministik berbasis alokasi rasio lubang tanam harian
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-slate-800 text-slate-300 border border-slate-700 w-fit">
          Durasi Sesi: {summary.duration_days} Hari
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Rumus 1: Akumulasi HPP */}
        <div className="p-4 rounded-xl bg-[#080D1A] border border-slate-800 space-y-2">
          <span className="text-[11px] font-bold text-rose-400 uppercase tracking-wider block">
            1. Akumulasi Total HPP
          </span>
          <div className="text-xs text-slate-400 font-mono">
            HPP = Biaya Langsung + Biaya Alokasi Prorata
          </div>
          <div className="pt-2 border-t border-slate-800/80 flex items-baseline justify-between font-mono text-xs">
            <span translate="no" className="notranslate text-slate-400">
              Rp {summary.direct_costs.toLocaleString('id-ID')} + Rp {summary.allocated_costs.toLocaleString('id-ID')}
            </span>
            <span translate="no" className="notranslate font-bold text-rose-400 text-sm">
              = Rp {summary.total_hpp.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* Rumus 2: Biaya Pokok Produksi / Kg */}
        <div className="p-4 rounded-xl bg-[#080D1A] border border-slate-800 space-y-2">
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block">
            2. Biaya Pokok Produksi / Kg
          </span>
          <div className="text-xs text-slate-400 font-mono">
            Cost/Kg = Total HPP / Volume Panen Efektif (Kg)
          </div>
          <div className="pt-2 border-t border-slate-800/80 flex items-baseline justify-between font-mono text-xs">
            <span translate="no" className="notranslate text-slate-400">
              Rp {summary.total_hpp.toLocaleString('id-ID')} / {summary.effective_yield_kg} Kg
            </span>
            <span translate="no" className="notranslate font-bold text-amber-400 text-sm">
              = Rp {summary.cost_per_kg.toLocaleString('id-ID', { maximumFractionDigits: 0 })}/Kg
            </span>
          </div>
        </div>

        {/* Rumus 3: Margin Laba / Kg */}
        <div className="p-4 rounded-xl bg-[#080D1A] border border-slate-800 space-y-2">
          <span className={`text-[11px] font-bold uppercase tracking-wider block ${isProfit ? 'text-emerald-400' : 'text-rose-400'}`}>
            3. Margin Laba Bersih / Kg
          </span>
          <div className="text-xs text-slate-400 font-mono">
            Laba/Kg = Harga Jual Bersih/Kg - HPP/Kg
          </div>
          <div className="pt-2 border-t border-slate-800/80 flex items-baseline justify-between font-mono text-xs">
            <span translate="no" className="notranslate text-slate-400">
              Rp {summary.net_revenue_per_kg.toLocaleString('id-ID')} - Rp {summary.cost_per_kg.toLocaleString('id-ID')}
            </span>
            <span translate="no" className={`notranslate font-bold text-sm ${isProfit ? 'text-emerald-400' : 'text-rose-400'}`}>
              = {isProfit ? '+' : ''}Rp {summary.profit_per_kg.toLocaleString('id-ID', { maximumFractionDigits: 0 })}/Kg
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
