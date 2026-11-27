// agritech-frontend/src/modules/reports/ai-audit/components/ScanTriggerHeader.tsx
'use client';

import React from 'react';
import { LuPlay, LuSparkles, LuClock } from 'react-icons/lu';

interface ScanTriggerHeaderProps {
  onRunScan: () => void;
  isScanning: boolean;
  scannedAt: string | undefined;
}

export const ScanTriggerHeader: React.FC<ScanTriggerHeaderProps> = ({
  onRunScan,
  isScanning,
  scannedAt,
}) => {
  const formatScannedTime = (isoStr: string | undefined) => {
    if (!isoStr) return 'Belum pernah dipindai';
    try {
      const d = new Date(isoStr);
      return (
        d.toLocaleString('id-ID', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }) + ' WIB'
      );
    } catch {
      return isoStr;
    }
  };

  return (
    <div className="bg-[#141A28] border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
      <div className="flex items-center gap-3 text-center sm:text-left">
        <div className="p-3 bg-indigo-500/10 border border-indigo-500/30 rounded-xl text-indigo-400 shrink-0">
          <LuSparkles className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-200">AI Audit & Diagnostic Engine</h3>
          <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5 justify-center sm:justify-start">
            <LuClock className="w-3.5 h-3.5 text-slate-500" />
            <span>Pemindaian Terakhir: </span>
            <span translate="no" className="notranslate font-mono text-slate-300">
              {formatScannedTime(scannedAt)}
            </span>
          </p>
        </div>
      </div>

      <button
        onClick={onRunScan}
        disabled={isScanning}
        type="button"
        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-semibold rounded-lg shadow transition-all disabled:opacity-50"
      >
        <LuPlay className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
        <span>{isScanning ? 'Memindai Seluruh Modul...' : 'Jalankan Pindai Ulang AI'}</span>
      </button>
    </div>
  );
};
