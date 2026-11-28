'use client';

import React, { useState } from 'react';
import { extractErrorMessage } from '@/modules/core/api/axios';
import { FaTrash, FaExclamationTriangle } from 'react-icons/fa';
import { FarmTask } from '../types';

interface TaskDeleteModalProps {
  task: FarmTask | null;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  isSubmitting: boolean;
}

export const TaskDeleteModal = ({
  task,
  onClose,
  onConfirm,
  isSubmitting,
}: TaskDeleteModalProps) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!task) return null;

  const handleClose = () => {
    setErrorMsg(null);
    onClose();
  };

  const handleConfirmClick = async () => {
    setErrorMsg(null);
    try {
      await onConfirm();
    } catch (err: unknown) {
      setErrorMsg(extractErrorMessage(err, 'Gagal menghapus tugas'));
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-[#141A28] border border-rose-900/40 rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0">
            <FaExclamationTriangle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white mb-1">Hapus Tugas Ini?</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Tindakan ini tidak dapat dibatalkan. Tugas akan dihapus dari papan Kanban dan rekapitulasi poin tim.
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2.5 animate-in fade-in duration-150">
            <FaExclamationTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div className="flex-1 leading-relaxed">{errorMsg}</div>
          </div>
        )}

        <div className="p-3.5 rounded-xl bg-[#0F1626] border border-slate-800 mb-5">
          <div className="flex items-center gap-2 mb-1">
            <span
              translate="no"
              className="notranslate text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-emerald-300 border border-emerald-500/30"
            >
              {task.story_points} SP
            </span>
            <span className="text-xs text-slate-400 font-medium">[{task.status}]</span>
          </div>
          <p className="text-sm font-semibold text-white truncate">{task.title}</p>
        </div>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirmClick}
            disabled={isSubmitting}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-rose-600 hover:bg-rose-500 text-white transition-all shadow-lg shadow-rose-900/30 cursor-pointer disabled:opacity-50"
          >
            <FaTrash className="w-3.5 h-3.5" />
            <span>{isSubmitting ? 'Menghapus...' : 'Ya, Hapus'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
