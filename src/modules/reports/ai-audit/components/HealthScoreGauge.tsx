// agritech-frontend/src/modules/reports/ai-audit/components/HealthScoreGauge.tsx
'use client';

import React from 'react';

interface HealthScoreGaugeProps {
  score: number; // 0..100
  totalAnomalies: number;
}

export const HealthScoreGauge: React.FC<HealthScoreGaugeProps> = ({ score, totalAnomalies }) => {
  // Clamp score
  const safeScore = Math.max(0, Math.min(100, Math.round(score)));

  // SVG circular properties
  const radius = 62;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (safeScore / 100) * circumference;

  let scoreColorClass = 'text-emerald-400';
  let strokeColor = '#10B981'; // emerald-500
  let badgeLabel = 'Sistem Sehat & Prima';
  let badgeBg = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';

  if (safeScore < 60) {
    scoreColorClass = 'text-rose-400';
    strokeColor = '#F43F5E'; // rose-500
    badgeLabel = 'Tindakan Kritis Diperlukan';
    badgeBg = 'bg-rose-500/10 text-rose-400 border-rose-500/30';
  } else if (safeScore < 80) {
    scoreColorClass = 'text-amber-400';
    strokeColor = '#F59E0B'; // amber-500
    badgeLabel = 'Perlu Perhatian & Verifikasi';
    badgeBg = 'bg-amber-500/10 text-amber-400 border-amber-500/30';
  }

  return (
    <div className="bg-[#141A28] border border-slate-800 rounded-xl p-5 flex flex-col sm:flex-row items-center gap-6 shadow-sm">
      {/* Gauge Melingkar */}
      <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 144 144">
          {/* Background circle */}
          <circle
            cx="72"
            cy="72"
            r={radius}
            stroke="#1E293B"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Progress circle */}
          <circle
            cx="72"
            cy="72"
            r={radius}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span translate="no" className={`notranslate text-3xl font-extrabold ${scoreColorClass}`}>
            {safeScore}%
          </span>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">
            Health Score
          </span>
        </div>
      </div>

      {/* Deskripsi & Ringkasan Gauge */}
      <div className="space-y-2 text-center sm:text-left">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
          <h3 className="text-base font-semibold text-slate-200">Indeks Integritas & Kesehatan Kebun</h3>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${badgeBg}`}>
            {badgeLabel}
          </span>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed max-w-lg">
          Skor kalkulasi otomatis berbasis deviasi harga pengadaan, margin penjualan, rasio HPP aktual, serta batas persediaan minimum gudang. Dihitung secara deterministik tanpa manipulasi data.
        </p>
        <div className="text-xs text-slate-300 pt-1">
          <span>Terdeteksi </span>
          <strong translate="no" className="notranslate text-emerald-400 font-semibold font-mono">
            {totalAnomalies}
          </strong>
          <span> temuan indikasi yang memerlukan tinjauan manajemen operasional.</span>
        </div>
      </div>
    </div>
  );
};
