'use client';

import React, { useState } from 'react';
import { Modal } from '@/modules/core/components/ui';
import { extractErrorMessage } from '@/modules/core/api/axios';
import { UserItem } from '../types';
import { FaExclamationTriangle } from 'react-icons/fa';

interface DeleteUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  user: UserItem | null;
  isDeleting?: boolean;
}

export const DeleteUserModal = ({
  isOpen,
  onClose,
  onConfirm,
  user,
  isDeleting = false,
}: DeleteUserModalProps) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!user) return null;

  const handleClose = () => {
    setErrorMsg(null);
    onClose();
  };

  const handleConfirmClick = async () => {
    setErrorMsg(null);
    try {
      await onConfirm();
    } catch (err: unknown) {
      setErrorMsg(extractErrorMessage(err, 'Penghapusan ditolak oleh sistem keamanan.'));
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Konfirmasi Hapus Pengguna"
      size="sm"
      footer={
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleClose}
            disabled={isDeleting}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-50"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirmClick}
            disabled={isDeleting}
            className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 shadow-lg shadow-rose-600/25 transition-all cursor-pointer disabled:opacity-50"
          >
            {isDeleting ? 'Menghapus...' : 'Ya, Hapus Pengguna'}
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3.5 py-1 text-slate-300 text-sm">
          <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex-shrink-0 mt-0.5">
            <FaExclamationTriangle className="w-5 h-5" />
          </div>
          <div className="space-y-1.5">
            <p className="font-semibold text-white">
              Apakah Anda yakin ingin menghapus akun ini?
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Pengguna <span className="text-white font-medium">{user.name}</span> (@{user.username}) akan dihapus secara permanen dari sistem dan tidak dapat dipulihkan kembali.
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2.5 animate-in fade-in duration-150">
            <FaExclamationTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div className="flex-1 leading-relaxed">{errorMsg}</div>
          </div>
        )}
      </div>
    </Modal>
  );
};
