import React from 'react';
import { extractErrorMessage } from '@/modules/core/api/axios';
import { FiAlertTriangle, FiTrash2, FiX } from 'react-icons/fi';
import { DailyReadingItem } from '../types';

interface DeleteReadingModalProps {
  isOpen: boolean;
  reading: DailyReadingItem | null;
  isSessionLocked?: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

export function DeleteReadingModal({
  isOpen,
  reading,
  isSessionLocked = false,
  onClose,
  onConfirm,
}: DeleteReadingModalProps) {
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  if (!isOpen || !reading) return null;

  const handleConfirm = async () => {
    if (isSessionLocked) return;
    setIsDeleting(true);
    setError(null);
    try {
      await onConfirm();
      onClose();
    } catch (err: unknown) {
      setError(extractErrorMessage(err, 'Gagal menghapus catatan data harian'));
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-[#141A28] rounded-xl border border-slate-800 shadow-xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-rose-400 font-semibold text-base">
            <FiTrash2 className="w-5 h-5" />
            <span>Hapus Catatan Harian</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-3">
          {isSessionLocked ? (
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 text-sm flex gap-2">
              <FiAlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>
                Sesi tanam ini telah <strong>Selesai (Terkunci)</strong>. Riwayat data sensor harian bersifat permanen dan tidak dapat dihapus.
              </span>
            </div>
          ) : (
            <>
              <p className="text-sm text-slate-300">
                Apakah Anda yakin ingin menghapus catatan data sensor harian tanggal{' '}
                <strong className="text-white">
                  {new Date(reading.reading_date).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </strong>
                ?
              </p>

              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 space-y-1">
                <div>PPM Nutrisi: <strong>{reading.ppm}</strong></div>
                <div>pH Air: <strong>{reading.ph}</strong></div>
                <div>Suhu Udara: <strong>{reading.temperature_c}°C</strong></div>
                <div>Kelembapan: <strong>{reading.humidity_percent}%</strong></div>
              </div>

              {error && (
                <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2.5 animate-in fade-in duration-150">
                  <FiAlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div className="flex-1 leading-relaxed">{error}</div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="p-4 bg-slate-900/40 border-t border-slate-800 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-300 transition-colors"
          >
            {isSessionLocked ? 'Tutup' : 'Batal'}
          </button>
          {!isSessionLocked && (
            <button
              onClick={handleConfirm}
              disabled={isDeleting}
              className="px-4 py-2 text-sm rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold transition-colors disabled:opacity-50"
            >
              {isDeleting ? 'Menghapus...' : 'Ya, Hapus Data'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
