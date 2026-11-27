'use client';

import React from 'react';
import { Modal } from '@/modules/core/components/ui';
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
  if (!user) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Konfirmasi Hapus Pengguna"
      size="sm"
      footer={
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-50"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 shadow-lg shadow-rose-600/25 transition-all cursor-pointer disabled:opacity-50"
          >
            {isDeleting ? 'Menghapus...' : 'Ya, Hapus Pengguna'}
          </button>
        </div>
      }
    >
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
    </Modal>
  );
};
