'use client';

import React from 'react';
import { FaListOl, FaUser, FaEdit, FaTrash, FaEye } from 'react-icons/fa';
import { SopItem } from '../types';

interface SOPCardProps {
  sop: SopItem;
  onViewDetail: (sop: SopItem) => void;
  onEdit: (sop: SopItem) => void;
  onDelete: (sop: SopItem) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  Nutrisi: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Hama: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  Panen: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Maintenance: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Pembibitan: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  Umum: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
};

const STATUS_BADGES: Record<string, { label: string; className: string }> = {
  Published: {
    label: 'Published',
    className: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  },
  Draft: {
    label: 'Draft',
    className: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  },
  Archived: {
    label: 'Archived',
    className: 'bg-slate-700/40 text-slate-400 border-slate-600/30',
  },
};

export const SOPCard = ({ sop, onViewDetail, onEdit, onDelete }: SOPCardProps) => {
  const categoryStyle = CATEGORY_COLORS[sop.category] || CATEGORY_COLORS.Umum;
  const statusBadge = STATUS_BADGES[sop.status] || STATUS_BADGES.Draft;

  return (
    <div className="bg-[#141A28] border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all flex flex-col justify-between shadow-xs group">
      <div>
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`px-2.5 py-0.5 rounded-lg text-xs font-semibold border ${categoryStyle}`}
          >
            {sop.category}
          </span>
          <div className="flex items-center gap-2">
            <span
              translate="no"
              className="notranslate text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800/80 text-emerald-300 border border-emerald-500/30 shadow-xs"
            >
              v{sop.version}
            </span>
            <span
              className={`px-2 py-0.5 rounded text-[11px] font-medium border ${statusBadge.className}`}
            >
              {statusBadge.label}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors line-clamp-2">
          {sop.title}
        </h3>

        {/* Description */}
        <p className="text-xs text-slate-400 mb-4 line-clamp-2 leading-relaxed">
          {sop.description || 'Tidak ada deskripsi tambahan.'}
        </p>
      </div>

      {/* Meta Footer & Actions */}
      <div>
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 mb-4">
          <span className="flex items-center gap-1.5 font-medium">
            <FaListOl className="w-3.5 h-3.5 text-slate-500" />
            <span>{sop.step_count} Langkah Prosedur</span>
          </span>
          <span
            translate="no"
            className="notranslate flex items-center gap-1.5 text-slate-400 text-[11px]"
          >
            <FaUser className="w-3 h-3 text-slate-500" />
            <span className="truncate max-w-[100px]">{sop.created_by}</span>
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => onViewDetail(sop)}
            className="col-span-1 flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold bg-emerald-600/15 text-emerald-400 hover:bg-emerald-600 hover:text-white border border-emerald-500/30 transition-all cursor-pointer"
            title="Baca Checklist Langkah Kerja"
          >
            <FaEye className="w-3.5 h-3.5" />
            <span>Baca</span>
          </button>
          <button
            type="button"
            onClick={() => onEdit(sop)}
            className="col-span-1 flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60 transition-all cursor-pointer"
            title="Edit SOP"
          >
            <FaEdit className="w-3.5 h-3.5" />
            <span>Edit</span>
          </button>
          <button
            type="button"
            onClick={() => onDelete(sop)}
            className="col-span-1 flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold bg-rose-500/10 text-rose-400 hover:bg-rose-600 hover:text-white border border-rose-500/20 transition-all cursor-pointer"
            title="Hapus SOP"
          >
            <FaTrash className="w-3.5 h-3.5" />
            <span>Hapus</span>
          </button>
        </div>
      </div>
    </div>
  );
};
