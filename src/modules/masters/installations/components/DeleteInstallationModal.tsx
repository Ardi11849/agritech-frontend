'use client';

import React, { useState } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import { extractErrorMessage } from '@/modules/core/api/axios';
import { FaExclamationTriangle } from 'react-icons/fa';
import { InstallationItem } from '../types';

export interface DeleteInstallationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  installation: InstallationItem | null;
  isLoading?: boolean;
}

export const DeleteInstallationModal = ({
  isOpen,
  onClose,
  onConfirm,
  installation,
  isLoading = false,
}: DeleteInstallationModalProps) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!installation) return null;

  const handleClose = () => {
    setErrorMsg(null);
    onClose();
  };

  const handleConfirmClick = async () => {
    setErrorMsg(null);
    try {
      await onConfirm();
    } catch (err: unknown) {
      setErrorMsg(extractErrorMessage(err, 'Operasi ditolak oleh sistem.'));
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Hapus Unit Instalasi"
      size="sm"
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300">
          <FaExclamationTriangle className="w-5 h-5 flex-shrink-0 text-rose-400" />
          <p className="text-xs leading-relaxed">
            Apakah Anda yakin ingin menghapus unit instalasi{' '}
            <strong className="text-white">{installation.name}</strong> di lokasi{' '}
            <strong className="text-white">{installation.location_name}</strong>?
          </p>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2.5 animate-in fade-in duration-150">
            <FaExclamationTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div className="flex-1 leading-relaxed">{errorMsg}</div>
          </div>
        )}

        <p className="text-xs text-slate-400">
          Unit instalasi yang sedang aktif dalam Sesi Tanam tidak dapat dihapus. Tindakan ini akan menghapus aset instalasi secara permanen.
        </p>

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-50"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirmClick}
            disabled={isLoading}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 shadow-md shadow-rose-600/20 transition-all cursor-pointer disabled:opacity-50"
          >
            {isLoading ? 'Menghapus...' : 'Ya, Hapus'}
          </button>
        </div>
      </div>
    </Modal>
  );
};
