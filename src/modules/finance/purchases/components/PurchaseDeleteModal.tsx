import React, { useState } from 'react';
import { FaTrash, FaExclamationTriangle } from 'react-icons/fa';
import { PurchaseHeaderItem } from '../types';

interface PurchaseDeleteModalProps {
  purchase: PurchaseHeaderItem | null;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  isSubmitting: boolean;
}

export const PurchaseDeleteModal: React.FC<PurchaseDeleteModalProps> = ({
  purchase,
  onClose,
  onConfirm,
  isSubmitting,
}) => {
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [isDeletingLocal, setIsDeletingLocal] = useState(false);

  if (!purchase) return null;

  const handleClose = () => {
    setDeleteError(null);
    onClose();
  };

  const handleConfirm = async () => {
    setDeleteError(null);
    setIsDeletingLocal(true);
    try {
      await onConfirm();
      onClose();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menghapus nota pembelian';
      setDeleteError(msg);
    } finally {
      setIsDeletingLocal(false);
    }
  };

  const isBusy = isSubmitting || isDeletingLocal;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#141A28] border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-5 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
            <FaExclamationTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Hapus Nota Pembelian?</h3>
            <span translate="no" className="notranslate text-xs font-mono text-rose-400 font-semibold">
              {purchase.invoice_number}
            </span>
          </div>
        </div>

        {deleteError && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2">
            <FaExclamationTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-400" />
            <div className="flex-1">{deleteError}</div>
          </div>
        )}

        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 leading-relaxed space-y-2">
          <p>
            <strong>Peringatan Safe Inventory Reversal:</strong> Menghapus nota pembelian ini akan membalikkan mutasi stok masuk di gudang dengan mencatatkan entri kompensasi <strong className="font-mono">RETURN_OUT</strong>.
          </p>
          <p className="text-[11px] text-rose-200/80">
            Penghapusan akan ditolak otomatis oleh sistem jika stok fisik saat ini sudah terpakai kurang dari jumlah pembelian, atau jika sesi tanam alokasi telah selesai/terkunci.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-[#080D1A] border border-slate-800 text-xs space-y-1">
          <div className="flex justify-between text-slate-400">
            <span>Pemasok:</span>
            <span className="text-slate-200 font-medium">{purchase.supplier_name || '-'}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Total Nilai Nota:</span>
            <span translate="no" className="notranslate font-mono font-semibold text-white">
              Rp {purchase.total_amount?.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Jumlah Item:</span>
            <span className="text-slate-200">{purchase.item_count || purchase.items?.length || 0} Barang</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={handleClose}
            disabled={isBusy}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-50"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isBusy}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white transition-all shadow-lg shadow-rose-900/30 cursor-pointer disabled:opacity-50"
          >
            <FaTrash className="w-3 h-3" />
            <span>{isBusy ? 'Memproses...' : 'Hapus & Balikkan Stok'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
