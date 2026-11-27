'use client';

import React from 'react';
import { renderIconElement, hasValidIcon } from '@/modules/core/utils/icon';

export interface IconPreviewProps {
  iconName: string;
  className?: string;
  showBadge?: boolean;
}

export const IconPreview = ({
  iconName,
  className = 'w-5 h-5 text-emerald-400',
  showBadge = false,
}: IconPreviewProps) => {
  const isValid = hasValidIcon(iconName);

  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700/60 flex items-center justify-center flex-shrink-0 shadow-inner">
        {renderIconElement(iconName, className)}
      </div>

      {showBadge && (
        <div className="text-xs">
          <div className="font-semibold text-slate-200">
            {iconName ? iconName : '(Tanpa Ikon)'}
          </div>
          <div className={isValid ? 'text-emerald-400 text-[11px]' : 'text-slate-500 text-[11px]'}>
            {isValid ? '✓ Ikon Valid & Terverifikasi' : '⚠️ Fallback standar (FaCircle)'}
          </div>
        </div>
      )}
    </div>
  );
};

export { renderIconElement, hasValidIcon };
