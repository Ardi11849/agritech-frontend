'use client';

import React, { useState } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import { extractErrorMessage } from '@/modules/core/api/axios';
import { SessionItem } from '../types';
import { FaTrash, FaLock, FaExclamationTriangle } from 'react-icons/fa';

export interface DeleteSessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  session?: SessionItem | null;
  isLoading?: boolean;
}

export const DeleteSessionModal = ({
  isOpen,
  onClose,
  onConfirm,
  session,
  isLoading = false,
}: DeleteSessionModalProps) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!session) return null;

  const isLocked = session.is_locked || session.status === 'Completed';

  const handleClose = () => {
    setErrorMsg(null);
    onClose();
  };

  const handleConfirm = async () => {
    if (isLocked) return;
    setErrorMsg(null);
    try {
      await onConfirm();
      handleClose();
    } catch (err: unknown) {
      setErrorMsg(extractErrorMessage(err, 'Gagal menghapus sesi tanam'));
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isLocked ? 'Sesi Terkunci Tidak Dapat Dihapus' : 'Konfirmasi Hapus Sesi Tanam'}
      size="sm"
    >
      <div className="space-y-4">
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto ${
            isLocked
              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
              : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
          }`}
        >
          {isLocked ? <FaLock className="w-5 h-5" /> : <FaTrash className="w-5 h-5" />}
        </div>

        <div className="text-center space-y-1">
          <h4 className="text-sm font-semibold text-white">{session.session_name}</h4>
          <p className="text-xs text-slate-400">
            {isLocked ? (
              <>
                Sesi tanam ini sudah selesai dipanen dan terkunci secara permanen demi menjaga keabsahan data audit historis.
              </>
            ) : (
              <>
                Apakah Anda yakin ingin menghapus sesi tanam ini? Seluruh log pembacaan harian yang terkait dengan sesi ini akan ikut terhapus.
              </>
            )}
          </p>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2.5 animate-in fade-in duration-150">
            <FaExclamationTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div className="flex-1 leading-relaxed">{errorMsg}</div>
          </div>
        )}

        {!isLocked && (
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5 text-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span>Varietas:</span>
              <span className="text-slate-200 font-medium">{session.plant_name}</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Lokasi:</span>
              <span className="text-slate-200 font-medium">{session.location_name}</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Populasi:</span>
              <span className="text-slate-200 font-mono font-medium">{session.total_holes} Lubang</span>
            </div>
          </div>
        )}

        {isLocked && (
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-2 text-xs text-amber-300">
            <FaExclamationTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>Sesi produksi yang telah ditutup tidak dapat dihapus untuk mencegah manipulasi data agronomi.</span>
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium rounded-lg text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
            disabled={isLoading}
          >
            {isLocked ? 'Tutup' : 'Batal'}
          </button>
          {!isLocked && (
            <button
              type="button"
              onClick={handleConfirm}
              disabled={isLoading}
              className="px-4 py-2 text-xs font-medium rounded-lg text-white bg-rose-600 hover:bg-rose-500 focus:ring-2 focus:ring-rose-500/50 transition-colors disabled:opacity-50 flex items-center gap-2 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Menghapus...</span>
                </>
              ) : (
                <>
                  <FaTrash className="w-3.5 h-3.5" />
                  <span>Ya, Hapus Sesi</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
};
