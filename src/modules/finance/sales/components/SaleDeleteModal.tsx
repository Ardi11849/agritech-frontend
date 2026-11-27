import React, { useState } from 'react';
import { FaTrash, FaExclamationTriangle } from 'react-icons/fa';
import { SaleItem } from '../types';

interface SaleDeleteModalProps {
  sale: SaleItem | null;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  isSubmitting: boolean;
}

export const SaleDeleteModal: React.FC<SaleDeleteModalProps> = ({
  sale,
  onClose,
  onConfirm,
  isSubmitting,
}) => {
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [isDeletingLocal, setIsDeletingLocal] = useState(false);

  if (!sale) return null;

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
      const msg = err instanceof Error ? err.message : 'Gagal menghapus data penjualan';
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
            <h3 className="text-base font-bold text-white">Hapus Data Penjualan?</h3>
            <span translate="no" className="notranslate text-xs font-mono text-rose-400 font-semibold">
              {sale.sale_number}
            </span>
          </div>
        </div>

        {deleteError && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2">
            <FaExclamationTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-400" />
            <div className="flex-1">{deleteError}</div>
          </div>
        )}

        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 leading-relaxed space-y-1">
          <p>
            Apakah Anda yakin ingin menghapus data faktur penjualan ini? Seluruh riwayat transaksi omzet dan subsidi ongkir terkait akan dihapus permanen dari sistem.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-[#080D1A] border border-slate-800 text-xs space-y-1">
          <div className="flex justify-between text-slate-400">
            <span>Pelanggan:</span>
            <span className="text-slate-200 font-medium">{sale.customer_name || 'Pembeli Langsung'}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Sesi Tanam:</span>
            <span className="text-slate-200">{sale.session_name}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Volume Panen:</span>
            <span translate="no" className="notranslate font-mono text-white">
              {sale.quantity} {sale.unit}
            </span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Penerimaan Bersih Kas:</span>
            <span translate="no" className="notranslate font-mono font-semibold text-emerald-400">
              Rp {sale.net_proceeds?.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
            </span>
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
            <span>{isBusy ? 'Menghapus...' : 'Ya, Hapus Penjualan'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
