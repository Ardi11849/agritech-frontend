// agritech-frontend/src/modules/reports/ai-audit/components/AuditInsightCard.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { AiAuditInsight } from '../../types';
import { LuArrowRight, LuSparkles } from 'react-icons/lu';
import { FaExclamationCircle, FaExclamationTriangle, FaInfoCircle } from 'react-icons/fa';

interface AuditInsightCardProps {
  insight: AiAuditInsight;
}

export const AuditInsightCard: React.FC<AuditInsightCardProps> = ({ insight }) => {
  const formatRp = (val: number | undefined) => {
    if (val === undefined || isNaN(val) || val === 0) return null;
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 2,
    }).format(val);
  };

  const severity = (insight.type || '').toLowerCase();

  let borderColor = 'border-slate-800';
  let badgeClasses = 'bg-slate-500/10 text-slate-400 border-slate-500/30';
  let icon = <FaInfoCircle className="w-4 h-4 text-slate-400" />;

  if (severity === 'critical') {
    borderColor = 'border-rose-500/30';
    badgeClasses = 'bg-rose-500/10 text-rose-400 border-rose-500/30';
    icon = <FaExclamationCircle className="w-4 h-4 text-rose-400" />;
  } else if (severity === 'warning') {
    borderColor = 'border-amber-500/30';
    badgeClasses = 'bg-amber-500/10 text-amber-400 border-amber-500/30';
    icon = <FaExclamationTriangle className="w-4 h-4 text-amber-400" />;
  } else {
    borderColor = 'border-sky-500/30';
    badgeClasses = 'bg-sky-500/10 text-sky-400 border-sky-500/30';
    icon = <FaInfoCircle className="w-4 h-4 text-sky-400" />;
  }

  const impactFormatted = formatRp(insight.impact_value);

  return (
    <div
      className={`bg-[#141A28] border ${borderColor} rounded-xl p-4 transition-all hover:border-slate-700 shadow-sm flex flex-col justify-between space-y-3`}
    >
      <div className="space-y-2">
        {/* Header Kartu: Kategori & Severity Badge */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {icon}
            <span className="text-[11px] font-mono text-slate-400 font-semibold tracking-wider uppercase">
              {insight.category}
            </span>
          </div>
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${badgeClasses} uppercase font-mono tracking-wider`}
          >
            {severity}
          </span>
        </div>

        {/* Judul & Pesan Anomali */}
        <h4 className="text-sm font-semibold text-slate-200">{insight.title}</h4>
        <p className="text-xs text-slate-400 leading-relaxed">{insight.message}</p>

        {/* Saran Perbaikan AI (AI Recommendation Box) */}
        {insight.suggestion && (
          <div className="bg-[#0F1626] border border-slate-800 rounded-lg p-2.5 flex items-start gap-2 text-xs">
            <LuSparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
            <div className="text-slate-300">
              <span className="font-semibold text-indigo-300">Rekomendasi AI: </span>
              <span>{insight.suggestion}</span>
            </div>
          </div>
        )}
      </div>

      {/* Footer Kartu: Nilai Dampak & Deep Link */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
        <div>
          {impactFormatted ? (
            <div className="text-[11px]">
              <span className="text-slate-500">Estimasi Dampak: </span>
              <span translate="no" className="notranslate font-semibold text-emerald-400 font-mono">
                {impactFormatted}
              </span>
            </div>
          ) : (
            <span className="text-[11px] text-slate-500">Dampak Kualitatif / Efisiensi</span>
          )}
        </div>

        {insight.target_path && (
          <Link
            href={insight.target_path}
            className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <span>Tinjau di Modul</span>
            <LuArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
};
