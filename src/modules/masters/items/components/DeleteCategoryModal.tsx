'use client';

import React, { useState } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import { extractErrorMessage } from '@/modules/core/api/axios';
import { ItemCategoryItem } from '../types';
import { FaTrash, FaLock, FaExclamationTriangle } from 'react-icons/fa';

export interface DeleteCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  category?: ItemCategoryItem | null;
  isLoading?: boolean;
}

export const DeleteCategoryModal = ({
  isOpen,
  onClose,
  onConfirm,
  category,
  isLoading = false,
}: DeleteCategoryModalProps) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!category) return null;

  const hasItems = (category.item_count ?? 0) > 0;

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
      title={hasItems ? 'Kategori Tidak Dapat Dihapus' : 'Konfirmasi Hapus Kategori'}
      size="sm"
    >
      <div className="space-y-4">
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto ${
            hasItems
              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
              : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
          }`}
        >
          {hasItems ? <FaLock className="w-5 h-5" /> : <FaTrash className="w-5 h-5" />}
        </div>

        <div className="text-center space-y-1">
          <h4 className="text-sm font-semibold text-white">
            {hasItems ? 'Proteksi Integritas Relasi Data' : category.name}
          </h4>
          <p className="text-xs text-slate-400">
            {hasItems ? (
              <>
                Kategori <span className="font-semibold text-slate-200">&ldquo;{category.name}&rdquo;</span> masih
                memiliki <span className="text-amber-400 font-semibold">{category.item_count} barang</span> terdaftar.
                Anda harus memindahkan atau menghapus barang terkait terlebih dahulu sebelum menghapus kategori ini.
              </>
            ) : (
              <>
                Apakah Anda yakin ingin menghapus kategori{' '}
                <span className="font-semibold text-slate-200">&ldquo;{category.name}&rdquo;</span>? Tindakan ini
                tidak dapat dibatalkan.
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

        {hasItems && (
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-2.5 text-xs text-amber-300">
            <FaExclamationTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>
              Sistem mencegah penghapusan taksonomi aktif demi mencegah error referensi data transaksi/inventori.
            </span>
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium rounded-lg text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
            disabled={isLoading}
          >
            {hasItems ? 'Tutup' : 'Batal'}
          </button>
          {!hasItems && (
            <button
              type="button"
              onClick={handleConfirmClick}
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
                  <span>Ya, Hapus Kategori</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
};
