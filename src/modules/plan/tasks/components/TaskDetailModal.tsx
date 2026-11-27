'use client';

import React from 'react';
import {
  FaTimes,
  FaTasks,
  FaCalendarAlt,
  FaUser,
  FaBookOpen,
} from 'react-icons/fa';
import { FaWheatAwn } from 'react-icons/fa6';
import { FarmTask } from '../types';

interface TaskDetailModalProps {
  task: FarmTask | null;
  onClose: () => void;
  onEdit: (task: FarmTask) => void;
}

export const TaskDetailModal = ({ task, onClose, onEdit }: TaskDetailModalProps) => {
  if (!task) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-[#141A28] border border-slate-700 rounded-2xl w-full max-w-xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-start justify-between bg-[#0F1626]">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                {task.status}
              </span>
              <span className="px-2 py-0.5 rounded text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                Prioritas: {task.priority}
              </span>
              <span
                translate="no"
                className="notranslate text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-emerald-300 border border-emerald-500/30"
              >
                {task.story_points} SP
              </span>
              {task.is_overdue && (
                <span className="text-xs font-bold text-rose-400 bg-rose-500/15 border border-rose-500/40 px-2 py-0.5 rounded">
                  Terlambat / Overdue
                </span>
              )}
            </div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <FaTasks className="text-emerald-400 shrink-0" />
              <span>{task.title}</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Tutup"
          >
            <FaTimes className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1 text-xs sm:text-sm text-slate-300">
          {/* Description */}
          {task.description ? (
            <div className="p-4 rounded-xl bg-[#0F1626] border border-slate-800">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Deskripsi & Catatan Tugas:
              </h4>
              <p className="text-slate-200 leading-relaxed whitespace-pre-wrap">
                {task.description}
              </p>
            </div>
          ) : (
            <p className="text-slate-500 italic">Tidak ada deskripsi rinci.</p>
          )}

          {/* Meta Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-[#0F1626] border border-slate-800/80 space-y-1">
              <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                <FaUser className="w-3 h-3 text-slate-500" />
                <span>Penanggung Jawab:</span>
              </span>
              <p
                translate="no"
                className="notranslate font-semibold text-white text-xs sm:text-sm"
              >
                {task.assigned_name || task.assigned_username || 'Belum ditugaskan'}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0F1626] border border-slate-800/80 space-y-1">
              <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                <FaCalendarAlt className="w-3 h-3 text-slate-500" />
                <span>Tenggat Waktu:</span>
              </span>
              <p
                className={`font-semibold text-xs sm:text-sm ${
                  task.is_overdue ? 'text-rose-400' : 'text-white'
                }`}
              >
                {task.due_date || 'Tidak ditentukan'}
              </p>
            </div>

            {task.session_name && (
              <div className="p-3.5 rounded-xl bg-[#0F1626] border border-slate-800/80 space-y-1 sm:col-span-2">
                <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <FaWheatAwn className="w-3 h-3 text-emerald-400" />
                  <span>Sesi Tanam Terkait:</span>
                </span>
                <p
                  translate="no"
                  className="notranslate font-semibold text-white text-xs sm:text-sm"
                >
                  {task.session_name}
                </p>
              </div>
            )}

            {task.sop_title && (
              <div className="p-3.5 rounded-xl bg-[#0F1626] border border-slate-800/80 space-y-1 sm:col-span-2">
                <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <FaBookOpen className="w-3 h-3 text-blue-400" />
                  <span>Referensi Prosedur SOP:</span>
                </span>
                <p className="font-semibold text-white text-xs sm:text-sm">
                  {task.sop_title}
                </p>
              </div>
            )}
          </div>

          {/* Audit trail */}
          <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-500 space-y-1">
            <p>
              Dibuat oleh <strong translate="no" className="notranslate text-slate-400">{task.created_by}</strong> pada{' '}
              {new Date(task.created_at).toLocaleString('id-ID')}
            </p>
            {task.completed_at && (
              <p className="text-emerald-400">
                Diselesaikan pada: {new Date(task.completed_at).toLocaleString('id-ID')}
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#0F1626] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onEdit(task);
            }}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-md shadow-emerald-950/20 cursor-pointer"
          >
            Edit Tugas Ini
          </button>
        </div>
      </div>
    </div>
  );
};
