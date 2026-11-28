'use client';

import React, { useState } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import { extractErrorMessage } from '@/modules/core/api/axios';
import { MasterItem } from '../types';
import { FaTrash, FaBox, FaExclamationTriangle } from 'react-icons/fa';

export interface DeleteItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  item?: MasterItem | null;
  isLoading?: boolean;
}

export const DeleteItemModal = ({
  isOpen,
  onClose,
  onConfirm,
  item,
  isLoading = false,
}: DeleteItemModalProps) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!item) return null;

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
      title="Konfirmasi Hapus Barang"
      size="sm"
    >
      <div className="space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
          <FaTrash className="w-5 h-5" />
        </div>

        <div className="text-center space-y-1">
          <h4 className="text-sm font-semibold text-white">{item.name}</h4>
          <p className="text-xs text-slate-400">
            Apakah Anda yakin ingin menghapus barang ini dari katalog master data?
          </p>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2.5 animate-in fade-in duration-150">
            <FaExclamationTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div className="flex-1 leading-relaxed">{errorMsg}</div>
          </div>
        )}

        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5 text-xs">
          <div className="flex items-center justify-between text-slate-400">
            <span>Kategori:</span>
            <span className="text-slate-200 font-medium">{item.category_name}</span>
          </div>
          <div className="flex items-center justify-between text-slate-400">
            <span>Satuan Dasar:</span>
            <span className="text-slate-200 font-mono font-medium">{item.default_unit}</span>
          </div>
          <div className="flex items-center justify-between text-slate-400">
            <span>Ambang Stok:</span>
            <span className="text-slate-200 font-mono font-medium">
              {Number(item.min_stock_level).toFixed(2)} {item.default_unit}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium rounded-lg text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
            disabled={isLoading}
          >
            Batal
          </button>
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
                <FaBox className="w-3.5 h-3.5" />
                <span>Ya, Hapus Barang</span>
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
};
