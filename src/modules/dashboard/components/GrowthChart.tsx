'use client';

import React, { useMemo } from 'react';
import { LuTrendingUp, LuArrowUpRight, LuArrowDownRight } from 'react-icons/lu';
import { MonthlyChartPoint } from '../types';

interface GrowthChartProps {
  data: MonthlyChartPoint[];
  isLoading?: boolean;
}

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const GrowthChart: React.FC<GrowthChartProps> = ({ data, isLoading = false }) => {
  const chartMetrics = useMemo(() => {
    if (!data || data.length === 0) {
      return {
        maxScale: 1000000,
        salesPoints: '',
        costsPoints: '',
        salesArea: '',
        costsArea: '',
        points: [],
      };
    }

    const allValues = data.flatMap((d) => [d.salesAmount, d.costsAmount]);
    const maxVal = Math.max(...allValues, 0);
    const maxScale = Math.max(maxVal * 1.15, 1000000); // 15% headroom

    const points = data.map((d, i) => {
      const x = (i * 100) / Math.max(data.length - 1, 1);
      const ySales = 100 - (d.salesAmount * 85) / maxScale - 5;
      const yCosts = 100 - (d.costsAmount * 85) / maxScale - 5;
      return {
        x: Number(x.toFixed(2)),
        ySales: Number(ySales.toFixed(2)),
        yCosts: Number(yCosts.toFixed(2)),
        data: d,
      };
    });

    const salesCoords = points.map((p) => `${p.x},${p.ySales}`).join(' ');
    const costsCoords = points.map((p) => `${p.x},${p.yCosts}`).join(' ');

    const salesArea = `0,100 ${salesCoords} 100,100`;
    const costsArea = `0,100 ${costsCoords} 100,100`;

    return {
      maxScale,
      salesPoints: salesCoords,
      costsPoints: costsCoords,
      salesArea,
      costsArea,
      points,
    };
  }, [data]);

  const currentMonth = data.length > 0 ? data[data.length - 1] : null;

  if (isLoading) {
    return (
      <div className="p-6 rounded-2xl border border-slate-800/80 bg-[#141A28] animate-pulse space-y-4">
        <div className="h-6 w-48 rounded bg-slate-800" />
        <div className="h-56 w-full rounded-xl bg-slate-800/60" />
        <div className="h-10 w-full rounded bg-slate-800/40" />
      </div>
    );
  }

  return (
    <div className="p-6 rounded-2xl border border-slate-800/80 bg-[#141A28] flex flex-col justify-between shadow-xl">
      {/* Header Widget */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <LuTrendingUp className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Tren Pertumbuhan Bisnis 6 Bulan
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Perbandingan Penjualan Bersih (Inflow) vs Biaya Pengadaan (Outflow)
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs font-medium">
          <div className="flex items-center gap-1.5 text-emerald-400">
            <span className="w-3 h-1.5 rounded-full bg-emerald-500" />
            <span>Penjualan</span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-400">
            <span className="w-3 h-1.5 rounded-full bg-rose-500" />
            <span>Biaya Pengadaan</span>
          </div>
        </div>
      </div>

      {/* SVG Canvas Area */}
      <div className="relative w-full h-52 sm:h-60 pt-2">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="w-full h-full overflow-visible"
        >
          <defs>
            <linearGradient id="emeraldGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="roseGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#F43F5E" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line x1="0" y1="20" x2="100" y2="20" stroke="#1E293B" strokeWidth="0.5" strokeDasharray="1,1" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="#1E293B" strokeWidth="0.5" strokeDasharray="1,1" />
          <line x1="0" y1="80" x2="100" y2="80" stroke="#1E293B" strokeWidth="0.5" strokeDasharray="1,1" />

          {/* Area Fills */}
          {chartMetrics.salesArea && (
            <polygon points={chartMetrics.salesArea} fill="url(#emeraldGradient)" />
          )}
          {chartMetrics.costsArea && (
            <polygon points={chartMetrics.costsArea} fill="url(#roseGradient)" />
          )}

          {/* Polyline Curves */}
          {chartMetrics.costsPoints && (
            <polyline
              fill="none"
              stroke="#F43F5E"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={chartMetrics.costsPoints}
            />
          )}
          {chartMetrics.salesPoints && (
            <polyline
              fill="none"
              stroke="#10B981"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={chartMetrics.salesPoints}
            />
          )}

          {/* Dot Markers */}
          {chartMetrics.points.map((pt, idx) => (
            <g key={idx}>
              <circle
                cx={pt.x}
                cy={pt.yCosts}
                r="1.8"
                className="fill-rose-500 stroke-[#141A28] stroke-1"
              />
              <circle
                cx={pt.x}
                cy={pt.ySales}
                r="2.2"
                className="fill-emerald-400 stroke-[#141A28] stroke-1"
              />
            </g>
          ))}
        </svg>

        {/* X-Axis Month Labels */}
        <div className="flex justify-between items-center text-[11px] font-mono text-slate-400 mt-2 px-1">
          {data.map((d, idx) => (
            <span key={idx} className="notranslate" translate="no">
              {d.label}
            </span>
          ))}
        </div>
      </div>

      {/* Summary Footer Widget (Bulan Berjalan) */}
      {currentMonth && (
        <div className="mt-5 pt-4 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#0F1626] p-3.5 rounded-xl border border-slate-800/60">
          <div>
            <span className="text-[10px] uppercase font-semibold text-slate-400 block">
              Penjualan Bulan Ini ({currentMonth.label})
            </span>
            <span className="text-xs sm:text-sm font-bold text-emerald-400 notranslate" translate="no">
              {formatCurrency(currentMonth.salesAmount)}
            </span>
          </div>

          <div>
            <span className="text-[10px] uppercase font-semibold text-slate-400 block">
              Biaya Pengadaan
            </span>
            <span className="text-xs sm:text-sm font-bold text-rose-400 notranslate" translate="no">
              {formatCurrency(currentMonth.costsAmount)}
            </span>
          </div>

          <div>
            <span className="text-[10px] uppercase font-semibold text-slate-400 block">
              Margin Bersih (Inflow - Outflow)
            </span>
            <span
              className={`text-xs sm:text-sm font-bold flex items-center gap-1 notranslate ${
                currentMonth.netAmount >= 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}
              translate="no"
            >
              {currentMonth.netAmount >= 0 ? (
                <LuArrowUpRight className="w-4 h-4" />
              ) : (
                <LuArrowDownRight className="w-4 h-4" />
              )}
              {formatCurrency(currentMonth.netAmount)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
