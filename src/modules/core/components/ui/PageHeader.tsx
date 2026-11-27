import React from 'react';
import Link from 'next/link';
import { FaChevronRight } from 'react-icons/fa';

export interface PageHeaderAction {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  loading?: boolean;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageHeaderProps {
  title: string;
  description?: string;
  badge?: React.ReactNode;
  actions?: PageHeaderAction[];
  breadcrumbItems?: BreadcrumbItem[];
}

export const PageHeader = ({
  title,
  description,
  badge,
  actions = [],
  breadcrumbItems,
}: PageHeaderProps) => {
  return (
    <div className="space-y-3 pb-2 border-b border-slate-800/40 mb-6">
      {/* Optional Breadcrumb Trail */}
      {breadcrumbItems && breadcrumbItems.length > 0 && (
        <nav className="flex items-center space-x-1.5 text-xs text-slate-500">
          {breadcrumbItems.map((item, index) => {
            const isLast = index === breadcrumbItems.length - 1;
            return (
              <React.Fragment key={index}>
                {index > 0 && <FaChevronRight className="w-2.5 h-2.5 text-slate-600" />}
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className={isLast ? 'text-slate-300 font-medium' : ''}>
                    {item.label}
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      )}

      {/* Title & Actions Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-[#F8FAFC] tracking-tight">
              {title}
            </h1>
            {badge && <div>{badge}</div>}
          </div>
          {description && (
            <p className="mt-1 text-sm text-[#94A3B8] leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        {actions.length > 0 && (
          <div className="flex items-center flex-wrap gap-2.5">
            {actions.map((action, idx) => {
              const variant = action.variant || 'primary';
              const variantClasses =
                variant === 'primary'
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20'
                  : variant === 'danger'
                  ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/20'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/60';

              return (
                <button
                  key={idx}
                  onClick={action.onClick}
                  disabled={action.disabled || action.loading}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${variantClasses}`}
                >
                  {action.loading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    action.icon
                  )}
                  <span>{action.loading ? 'Memproses...' : action.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
