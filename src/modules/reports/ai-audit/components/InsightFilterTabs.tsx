// agritech-frontend/src/modules/reports/ai-audit/components/InsightFilterTabs.tsx
'use client';

import React from 'react';
import { AnomalyCategory, AnomalySeverity } from '../../types';
import { LuLayoutGrid, LuShoppingBag, LuTrendingUp, LuDollarSign, LuBoxes, LuFilter } from 'react-icons/lu';

interface InsightFilterTabsProps {
  activeCategory: AnomalyCategory | undefined;
  onSelectCategory: (cat: AnomalyCategory | undefined) => void;
  activeSeverity: AnomalySeverity | undefined;
  onSelectSeverity: (sev: AnomalySeverity | undefined) => void;
  categoryCounts?: Record<string, number>;
  severityCounts?: Record<string, number>;
}

export const InsightFilterTabs: React.FC<InsightFilterTabsProps> = ({
  activeCategory,
  onSelectCategory,
  activeSeverity,
  onSelectSeverity,
  categoryCounts = {},
  severityCounts = {},
}) => {
  const categoryTabs: { key: AnomalyCategory | undefined; label: string; icon: React.ElementType }[] = [
    { key: undefined, label: 'Semua Kategori', icon: LuLayoutGrid },
    { key: 'PURCHASE', label: 'Pengadaan Sarana', icon: LuShoppingBag },
    { key: 'HPP', label: 'Beban HPP & Produksi', icon: LuTrendingUp },
    { key: 'SALES', label: 'Penjualan & Margin', icon: LuDollarSign },
    { key: 'INVENTORY', label: 'Persediaan Gudang', icon: LuBoxes },
  ];

  const severityOptions: { key: AnomalySeverity | undefined; label: string; dotClass: string }[] = [
    { key: undefined, label: 'Semua Severity', dotClass: 'bg-slate-400' },
    { key: 'critical', label: 'Critical', dotClass: 'bg-rose-400' },
    { key: 'warning', label: 'Warning', dotClass: 'bg-amber-400' },
    { key: 'info', label: 'Info', dotClass: 'bg-sky-400' },
  ];

  return (
    <div className="space-y-3 border-b border-slate-800 pb-3">
      {/* Tab Kategori */}
      <div className="flex flex-wrap items-center gap-2">
        {categoryTabs.map((tab) => {
          const isActive = activeCategory === tab.key;
          const Icon = tab.icon;
          const count = tab.key ? categoryCounts[tab.key] ?? 0 : Object.values(categoryCounts).reduce((a, b) => a + b, 0);

          return (
            <button
              key={tab.label}
              onClick={() => onSelectCategory(tab.key)}
              type="button"
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                isActive
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              <span
                translate="no"
                className={`notranslate px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                  isActive ? 'bg-emerald-500/25 text-emerald-300' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter Severity Sesuai PRD §5.1 #3 & UI/UX §5.1 */}
      <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-800/60 text-xs">
        <span className="text-slate-400 flex items-center gap-1 text-[11px] font-medium mr-1">
          <LuFilter className="w-3 h-3 text-emerald-400" />
          <span>Tingkat Keparahan:</span>
        </span>
        {severityOptions.map((opt) => {
          const isActive = activeSeverity === opt.key;
          const count = opt.key ? severityCounts[opt.key] ?? 0 : Object.values(severityCounts).reduce((a, b) => a + b, 0);

          return (
            <button
              key={opt.label}
              onClick={() => onSelectSeverity(opt.key)}
              type="button"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                isActive
                  ? 'bg-slate-700/80 text-white border border-slate-600 shadow-sm'
                  : 'text-slate-400 hover:text-slate-300 hover:bg-slate-800/40 border border-transparent'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${opt.dotClass}`} />
              <span>{opt.label}</span>
              <span
                translate="no"
                className={`notranslate px-1 py-0.1 rounded text-[9px] font-mono ${
                  isActive ? 'bg-slate-600 text-slate-200' : 'bg-slate-800 text-slate-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
