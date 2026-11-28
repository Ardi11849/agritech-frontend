'use client';

import React, { useState } from 'react';
import { FaLock, FaTimes, FaExclamationTriangle } from 'react-icons/fa';
import { HppSessionItem } from '../types';
import { extractErrorMessage } from '@/modules/core/utils/error';

interface RHPPSnapshotModalProps {
  isOpen: boolean;
  summary: HppSessionItem;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  isSubmitting: boolean;
}

export const RHPPSnapshotModal: React.FC<RHPPSnapshotModalProps> = ({
  isOpen,
  summary,
  onClose,
  onConfirm,
  isSubmitting,
}) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLocalSubmitting, setIsLocalSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    setErrorMsg(null);
    onClose();
  };

  const handleConfirmClick = async () => {
    setErrorMsg(null);
    setIsLocalSubmitting(true);
    try {
      await onConfirm();
    } catch (err: unknown) {
      setErrorMsg(extractErrorMessage(err, 'Gagal mengunci snapshot finansial sesi.'));
    } finally {
      setIsLocalSubmitting(false);
    }
  };

  const isBusy = isSubmitting || isLocalSubmitting;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#141A28] border border-slate-800 rounded-2xl w-full max-w-md flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-[#111827]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <FaLock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Kunci Snapshot Finansial HPP</h3>
              <p className="text-xs text-slate-400">Tutup Buku Sesi Tanam</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg cursor-pointer"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 text-xs text-slate-300">
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2.5 animate-in fade-in duration-150">
              <FaExclamationTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div className="flex-1 leading-relaxed">{errorMsg}</div>
            </div>
          )}

          <p>
            Apakah Anda yakin ingin mengunci snapshot finansial untuk sesi{' '}
            <strong className="text-white">{summary.session_name}</strong>?
          </p>

          <div className="p-3.5 rounded-xl bg-[#080D1A] border border-slate-800 space-y-2 font-mono">
            <div className="flex justify-between">
              <span className="font-sans text-slate-400">Final HPP:</span>
              <span translate="no" className="notranslate font-semibold text-rose-400">
                Rp {summary.total_hpp.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-sans text-slate-400">Final Omzet:</span>
              <span translate="no" className="notranslate font-semibold text-slate-200">
                Rp {summary.total_revenue.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-sans text-slate-400">Final Laba Bersih:</span>
              <span
                translate="no"
                className={`notranslate font-bold ${summary.net_profit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}
              >
                Rp {summary.net_profit.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          <p className="text-amber-400/90 text-[11px] leading-relaxed">
            ⚠️ <strong>Perhatian:</strong> Setelah dikunci, angka di atas akan dibekukan secara
            permanen di basis data untuk kebutuhan audit akuntansi dan tidak akan berubah lagi
            meskipun ada alokasi biaya bersama di masa depan.
          </p>
        </div>

        {/* Actions */}
        <div className="p-4 border-t border-slate-800 flex justify-end gap-3 bg-[#111827]">
          <button
            type="button"
            onClick={handleClose}
            disabled={isBusy}
            className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirmClick}
            disabled={isBusy}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-md shadow-emerald-900/30 cursor-pointer disabled:opacity-50"
          >
            <FaLock className="w-3.5 h-3.5" />
            <span>{isBusy ? 'Mengunci...' : 'Kunci Snapshot'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
