import React from 'react';

export type StatusVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

export interface StatusBadgeProps {
  status: StatusVariant;
  label: string;
  dot?: boolean;
  size?: 'sm' | 'md';
}

const variantStyles: Record<StatusVariant, { bg: string; text: string; border: string; dotColor: string }> = {
  success: {
    bg: 'bg-emerald-500/12',
    text: 'text-emerald-400',
    border: 'border-emerald-500/30',
    dotColor: 'bg-emerald-400',
  },
  warning: {
    bg: 'bg-amber-500/12',
    text: 'text-amber-400',
    border: 'border-amber-500/30',
    dotColor: 'bg-amber-400',
  },
  danger: {
    bg: 'bg-rose-500/12',
    text: 'text-rose-400',
    border: 'border-rose-500/30',
    dotColor: 'bg-rose-400',
  },
  info: {
    bg: 'bg-sky-500/12',
    text: 'text-sky-400',
    border: 'border-sky-500/30',
    dotColor: 'bg-sky-400',
  },
  neutral: {
    bg: 'bg-slate-500/12',
    text: 'text-slate-300',
    border: 'border-slate-500/30',
    dotColor: 'bg-slate-400',
  },
};

export const StatusBadge = ({
  status,
  label,
  dot = true,
  size = 'md',
}: StatusBadgeProps) => {
  const current = variantStyles[status] || variantStyles.neutral;
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${current.bg} ${current.text} ${current.border} ${sizeClasses} tracking-wide`}
    >
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full ${current.dotColor} animate-pulse`} />
      )}
      <span>{label}</span>
    </span>
  );
};
