'use client';

import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

interface PrintPortalProps {
  orientation?: 'portrait' | 'landscape';
  children: React.ReactNode;
}

const PRINT_STYLE_ID = 'agri-print-page-style';

/**
 * Isolated White-Paper Print Portal
 * Merender dokumen cetak langsung ke document.body di dalam #agri-print-root,
 * menyuntikkan orientasi @page (A4 portrait / landscape), dan selalu membersihkan
 * <style> orientasi saat unmount (Spec Review MINOR-2).
 */
export const PrintPortal: React.FC<PrintPortalProps> = ({
  orientation = 'portrait',
  children,
}) => {
  useEffect(() => {
    if (typeof document === 'undefined') return;

    let styleEl = document.getElementById(PRINT_STYLE_ID) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = PRINT_STYLE_ID;
      document.head.appendChild(styleEl);
    }

    const margin = orientation === 'landscape' ? '10mm' : '12mm';
    styleEl.textContent = `@page { size: A4 ${orientation}; margin: ${margin}; }`;

    return () => {
      const existing = document.getElementById(PRINT_STYLE_ID);
      if (existing) {
        existing.remove();
      }
    };
  }, [orientation]);

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div id="agri-print-root" className="bg-white text-slate-900">
      {children}
    </div>,
    document.body
  );
};
