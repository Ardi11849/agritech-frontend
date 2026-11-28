'use client';

import React, { useState } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import { extractErrorMessage } from '@/modules/core/api/axios';
import { FaExclamationTriangle } from 'react-icons/fa';
import { RoleItem } from '../types';

export interface DeleteRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  role: RoleItem | null;
  isLoading?: boolean;
}

export const DeleteRoleModal = ({
  isOpen,
  onClose,
  onConfirm,
  role,
  isLoading = false,
}: DeleteRoleModalProps) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!role) return null;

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
      title="Konfirmasi Hapus Role"
      size="sm"
      footer={
        <div className="flex items-center justify-end gap-3 w-full">
          <button
            type="button"
            onClick={handleClose}
            disabled={isLoading}
            className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors disabled:opacity-50 cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirmClick}
            disabled={isLoading}
            className="px-5 py-2 rounded-xl text-sm font-semibold text-white bg-rose-600 hover:bg-rose-500 shadow-lg shadow-rose-600/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Menghapus...</span>
              </>
            ) : (
              <span>Ya, Hapus Role</span>
            )}
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm">
          <FaExclamationTriangle className="w-5 h-5 flex-shrink-0 text-rose-400 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-white">Tindakan ini tidak dapat dibatalkan!</p>
            <p className="text-xs text-rose-200/80 leading-relaxed">
              Role yang dihapus akan otomatis mencabut seluruh matriks hak akses terkait. Jika role ini masih digunakan oleh pengguna, penghapusan akan ditolak demi integritas sistem.
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2.5 animate-in fade-in duration-150">
            <FaExclamationTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div className="flex-1 leading-relaxed">{errorMsg}</div>
          </div>
        )}

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-2">
          <div className="text-xs text-slate-400">Role yang akan dihapus:</div>
          <div className="text-base font-bold text-white tracking-wide">{role.name}</div>
          <div className="text-[11px] font-mono text-slate-500">ID: {role.id}</div>
        </div>
      </div>
    </Modal>
  );
};
