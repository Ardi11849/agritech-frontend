import React from 'react';
import { FaArrowUp, FaArrowDown } from 'react-icons/fa';

export interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
    label?: string;
  };
  status?: 'optimal' | 'warning' | 'danger' | 'info';
  subtext?: string;
  loading?: boolean;
}

export const StatCard = ({
  title,
  value,
  icon,
  trend,
  status,
  subtext,
  loading = false,
}: StatCardProps) => {
  if (loading) {
    return (
      <div className="p-6 rounded-2xl border border-slate-800/60 bg-[#141A28] animate-pulse space-y-4">
        <div className="flex items-center justify-between">
          <div className="w-11 h-11 rounded-xl bg-slate-800/80" />
          <div className="w-16 h-5 rounded-full bg-slate-800/60" />
        </div>
        <div className="space-y-2">
          <div className="w-24 h-3 rounded bg-slate-800/60" />
          <div className="w-36 h-7 rounded bg-slate-800/80" />
        </div>
      </div>
    );
  }

  const statusBorder =
    status === 'warning'
      ? 'border-amber-500/30'
      : status === 'danger'
      ? 'border-rose-500/30'
      : 'border-slate-800/60';

  return (
    <div
      className={`p-6 rounded-2xl border ${statusBorder} bg-[#141A28] flex flex-col justify-between transition-all duration-300 hover:border-slate-700 hover:shadow-lg hover:shadow-black/20 group`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform duration-300">
          {icon}
        </div>

        {trend && (
          <div
            className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
              trend.isPositive
                ? 'text-emerald-400 bg-emerald-500/10'
                : 'text-rose-400 bg-rose-500/10'
            }`}
          >
            {trend.isPositive ? (
              <FaArrowUp className="w-2.5 h-2.5" />
            ) : (
              <FaArrowDown className="w-2.5 h-2.5" />
            )}
            <span>
              {trend.isPositive ? '+' : ''}
              {trend.value}%
            </span>
          </div>
        )}
      </div>

      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 truncate" title={title}>
          {title}
        </p>
        <h3 translate="no" className="notranslate text-2xl md:text-3xl font-extrabold text-white tracking-tight whitespace-nowrap overflow-hidden text-ellipsis" title={String(value)}>
          {value}
        </h3>
        {(trend?.label || subtext) && (
          <p className="text-xs text-slate-500 mt-1 truncate">
            {trend?.label ? `${trend.label}` : subtext}
          </p>
        )}
      </div>
    </div>
  );
};
