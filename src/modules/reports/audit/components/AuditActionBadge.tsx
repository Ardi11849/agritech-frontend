// agritech-frontend/src/modules/reports/audit/components/AuditActionBadge.tsx
'use client';

import React from 'react';
import { AuditAction } from '../../types';

interface AuditActionBadgeProps {
  action: AuditAction | string;
}

export const AuditActionBadge: React.FC<AuditActionBadgeProps> = ({ action }) => {
  const normalized = (action || '').toUpperCase();

  let badgeClasses = 'bg-slate-500/10 text-slate-400 border-slate-500/30';
  let dotColor = 'bg-slate-400';

  if (normalized === 'CREATE' || normalized === 'INSERT') {
    badgeClasses = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    dotColor = 'bg-emerald-400';
  } else if (normalized === 'UPDATE') {
    badgeClasses = 'bg-sky-500/10 text-sky-400 border-sky-500/30';
    dotColor = 'bg-sky-400';
  } else if (normalized === 'DELETE') {
    badgeClasses = 'bg-rose-500/10 text-rose-400 border-rose-500/30';
    dotColor = 'bg-rose-400';
  } else if (normalized === 'ADJUST') {
    badgeClasses = 'bg-amber-500/10 text-amber-400 border-amber-500/30';
    dotColor = 'bg-amber-400';
  } else if (normalized === 'LOCK') {
    badgeClasses = 'bg-purple-500/10 text-purple-400 border-purple-500/30';
    dotColor = 'bg-purple-400';
  } else if (normalized === 'LOGIN') {
    badgeClasses = 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30';
    dotColor = 'bg-indigo-400';
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badgeClasses} tracking-wide font-mono`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
      <span>{normalized}</span>
    </span>
  );
};
