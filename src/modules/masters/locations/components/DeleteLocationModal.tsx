'use client';

import React from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import { FaExclamationTriangle, FaLock } from 'react-icons/fa';
import { LocationItem } from '../types';

export interface DeleteLocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  location: LocationItem | null;
  isLoading?: boolean;
}

export const DeleteLocationModal = ({
  isOpen,
  onClose,
  onConfirm,
  location,
  isLoading = false,
}: DeleteLocationModalProps) => {
  if (!location) return null;

  const hasInstallations = Number(location.installation_count || 0) > 0;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={hasInstallations ? 'Lokasi Tidak Dapat Dihapus' : 'Hapus Lokasi Kebun'}
      size="sm"
    >
      <div className="space-y-4">
        {hasInstallations ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300">
              <FaLock className="w-5 h-5 flex-shrink-0 text-amber-400" />
              <p className="text-xs leading-relaxed">
                Lokasi <strong className="text-white">{location.name}</strong> masih menampung{' '}
                <strong className="text-amber-400 font-bold">{location.installation_count} unit instalasi</strong>{' '}
                terdaftar.
              </p>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Demi menjaga integritas aset kebun dan histori sesi tanam, Anda wajib memindahkan atau menghapus seluruh unit instalasi di lokasi ini terlebih dahulu.
            </p>
            <div className="flex justify-end pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
              >
                Mengerti & Tutup
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300">
              <FaExclamationTriangle className="w-5 h-5 flex-shrink-0 text-rose-400" />
              <p className="text-xs leading-relaxed">
                Apakah Anda yakin ingin menghapus lokasi kebun{' '}
                <strong className="text-white">{location.name}</strong>?
              </p>
            </div>
            <p className="text-xs text-slate-400">
              Tindakan ini permanen dan akan menghapus data lokasi kebun dari sistem.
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
                onClick={onConfirm}
                disabled={isLoading}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 shadow-md shadow-rose-600/20 transition-all cursor-pointer disabled:opacity-50"
              >
                {isLoading ? 'Menghapus...' : 'Ya, Hapus'}
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
