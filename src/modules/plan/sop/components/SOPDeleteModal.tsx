'use client';

import React, { useState } from 'react';
import { extractErrorMessage } from '@/modules/core/api/axios';
import { FaExclamationTriangle, FaTimes } from 'react-icons/fa';
import { SopItem } from '../types';

interface SOPDeleteModalProps {
  sop: SopItem | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  isSubmitting?: boolean;
}

export const SOPDeleteModal = ({
  sop,
  isOpen,
  onClose,
  onConfirm,
  isSubmitting = false,
}: SOPDeleteModalProps) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen || !sop) return null;

  const handleClose = () => {
    setErrorMsg(null);
    onClose();
  };

  const handleConfirmClick = async () => {
    setErrorMsg(null);
    try {
      await onConfirm();
    } catch (err: unknown) {
      setErrorMsg(extractErrorMessage(err, 'Gagal menghapus SOP'));
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-[#141A28] border border-rose-500/30 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden p-6 animate-in zoom-in-95 duration-200">
        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
            <FaExclamationTriangle className="w-5 h-5" />
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Tutup"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        </div>

        <h3 className="text-base font-bold text-white mb-2">
          Hapus Dokumen SOP?
        </h3>

        <p className="text-xs text-slate-300 leading-relaxed mb-4">
          Apakah Anda yakin ingin menghapus SOP{' '}
          <strong className="text-white">&ldquo;{sop.title}&rdquo;</strong> (
          <span translate="no" className="notranslate font-mono">
            v{sop.version}
          </span>
          )? Seluruh {sop.step_count} langkah prosedur kerja di dalamnya akan
          dihapus permanen dari sistem.
        </p>

        {errorMsg && (
          <div className="mb-4 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2.5 animate-in fade-in duration-150">
            <FaExclamationTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div className="flex-1 leading-relaxed">{errorMsg}</div>
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirmClick}
            disabled={isSubmitting}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white transition-all cursor-pointer shadow-sm shadow-rose-600/30 disabled:opacity-60"
          >
            {isSubmitting ? 'Menghapus...' : 'Ya, Hapus SOP'}
          </button>
        </div>
      </div>
    </div>
  );
};
