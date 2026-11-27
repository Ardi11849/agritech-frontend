// agritech-frontend/src/modules/reports/audit/components/AuditDetailModal.tsx
'use client';

import React from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import { AuditLogItem } from '../../types';
import { AuditActionBadge } from './AuditActionBadge';
import { LuUser, LuClock, LuLayers, LuHash, LuGlobe } from 'react-icons/lu';

interface AuditDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: AuditLogItem | null;
}

export const AuditDetailModal: React.FC<AuditDetailModalProps> = ({ isOpen, onClose, item }) => {
  if (!item) return null;

  const formatDate = (isoStr: string) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }) + ' WIB';
    } catch {
      return isoStr;
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Detail Inspeksi Jejak Audit"
      size="xl"
    >
      <div className="space-y-4 text-xs">
        {/* METADATA BARIS AUDIT */}
        <div className="bg-[#0F1626] border border-slate-800 rounded-lg p-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          <div>
            <span className="text-slate-400 block mb-0.5 flex items-center gap-1">
              <LuLayers className="w-3.5 h-3.5 text-emerald-400" />
              <span>Aksi & Modul:</span>
            </span>
            <div className="flex items-center gap-2 mt-1">
              <AuditActionBadge action={item.action} />
              <span className="font-mono font-medium text-slate-200">{item.module}</span>
            </div>
          </div>

          <div>
            <span className="text-slate-400 block mb-0.5 flex items-center gap-1">
              <LuUser className="w-3.5 h-3.5 text-emerald-400" />
              <span>Operator:</span>
            </span>
            <span className="font-medium text-slate-200">{item.username || 'system'}</span>
          </div>

          <div>
            <span className="text-slate-400 block mb-0.5 flex items-center gap-1">
              <LuClock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Waktu Kejadian:</span>
            </span>
            <span translate="no" className="notranslate text-slate-300 font-mono">
              {formatDate(item.created_at)}
            </span>
          </div>

          <div>
            <span className="text-slate-400 block mb-0.5 flex items-center gap-1">
              <LuHash className="w-3.5 h-3.5 text-emerald-400" />
              <span>ID Rekaman Target:</span>
            </span>
            <span translate="no" className="notranslate font-mono text-emerald-400 break-all">
              {item.target_id || '-'}
            </span>
          </div>

          <div>
            <span className="text-slate-400 block mb-0.5 flex items-center gap-1">
              <LuGlobe className="w-3.5 h-3.5 text-emerald-400" />
              <span>Alamat IP:</span>
            </span>
            <span translate="no" className="notranslate font-mono text-slate-300">
              {item.ip_address || '-'}
            </span>
          </div>

          <div>
            <span className="text-slate-400 block mb-0.5">Deskripsi Singkat:</span>
            <span className="text-slate-200 break-words">{item.description}</span>
          </div>
        </div>

        {/* SIDE-BY-SIDE JSON DIFF */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Data Lama (Sebelum Mutasi) */}
          <div className="bg-[#0B1121] border border-rose-500/20 rounded-lg p-3">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-rose-500/20 text-rose-400 font-semibold text-xs">
              <span>Data Lama (old_data)</span>
              <span className="text-[10px] bg-rose-500/10 px-2 py-0.5 rounded text-rose-300">
                Sebelum Mutasi
              </span>
            </div>
            <pre
              translate="no"
              className="notranslate text-[11px] font-mono text-slate-300 bg-[#0F1626] p-2 rounded overflow-x-auto max-h-80 border border-slate-800"
            >
              {item.old_data
                ? JSON.stringify(item.old_data, null, 2)
                : '// (Kosong / Data Baru Pertama Kali Dibuat)'}
            </pre>
          </div>

          {/* Data Baru (Sesudah Mutasi) */}
          <div className="bg-[#0B1121] border border-emerald-500/20 rounded-lg p-3">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-emerald-500/20 text-emerald-400 font-semibold text-xs">
              <span>Data Baru (new_data)</span>
              <span className="text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded text-emerald-300">
                Sesudah Mutasi
              </span>
            </div>
            <pre
              translate="no"
              className="notranslate text-[11px] font-mono text-slate-300 bg-[#0F1626] p-2 rounded overflow-x-auto max-h-80 border border-slate-800"
            >
              {item.new_data
                ? JSON.stringify(item.new_data, null, 2)
                : '// (Kosong / Data Telah Dihapus)'}
            </pre>
          </div>
        </div>

        {/* FOOTER ACTION */}
        <div className="flex justify-end pt-2 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </Modal>
  );
};
