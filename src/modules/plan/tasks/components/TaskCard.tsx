'use client';

import React from 'react';
import {
  FaUser,
  FaCalendarAlt,
  FaChevronLeft,
  FaChevronRight,
  FaEdit,
  FaTrash,
  FaBookOpen,
} from 'react-icons/fa';
import { FaWheatAwn } from 'react-icons/fa6';
import { FarmTask, TASK_STATUSES } from '../types';

interface TaskCardProps {
  task: FarmTask;
  onViewDetail: (task: FarmTask) => void;
  onEdit: (task: FarmTask) => void;
  onDelete: (task: FarmTask) => void;
  onQuickMove: (task: FarmTask, direction: 'prev' | 'next') => void;
}

const PRIORITY_BADGES: Record<string, { label: string; className: string }> = {
  High: {
    label: 'High',
    className: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
  },
  Medium: {
    label: 'Medium',
    className: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  },
  Low: {
    label: 'Low',
    className: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  },
};

export const TaskCard = ({
  task,
  onViewDetail,
  onEdit,
  onDelete,
  onQuickMove,
}: TaskCardProps) => {
  const currentIndex = TASK_STATUSES.indexOf(task.status);
  const canMovePrev = currentIndex > 0;
  const canMoveNext = currentIndex < TASK_STATUSES.length - 1;

  const priorityBadge = PRIORITY_BADGES[task.priority] || PRIORITY_BADGES.Medium;

  return (
    <div
      className={`bg-[#141A28] border rounded-xl p-3.5 flex flex-col justify-between shadow-xs hover:border-slate-700 transition-all group ${
        task.is_overdue
          ? 'border-rose-500/40 shadow-rose-950/20'
          : 'border-slate-800'
      }`}
    >
      <div>
        {/* Top Meta: Priority & Story Points & Overdue */}
        <div className="flex items-center justify-between gap-1.5 mb-2.5">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${priorityBadge.className}`}
            >
              {priorityBadge.label}
            </span>
            <span
              translate="no"
              className="notranslate text-[11px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300 border border-emerald-500/30 shadow-xs"
            >
              {task.story_points} SP
            </span>
          </div>

          {task.is_overdue && (
            <span className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-500/15 text-rose-400 border border-rose-500/40 animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
              <span>Overdue</span>
            </span>
          )}
        </div>

        {/* Title */}
        <h4
          onClick={() => onViewDetail(task)}
          className="text-xs sm:text-sm font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-2 cursor-pointer mb-1.5"
        >
          {task.title}
        </h4>

        {/* Description */}
        {task.description && (
          <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed mb-3">
            {task.description}
          </p>
        )}

        {/* Context Badges (Session & SOP) */}
        <div className="space-y-1 mb-3">
          {task.session_name && (
            <div
              translate="no"
              className="notranslate flex items-center gap-1.5 text-[10px] text-slate-300 bg-[#0F1626] px-2 py-1 rounded-md border border-slate-800/80 truncate"
              title={`Sesi Tanam: ${task.session_name}`}
            >
              <FaWheatAwn className="w-3 h-3 text-emerald-400 shrink-0" />
              <span className="truncate">{task.session_name}</span>
            </div>
          )}

          {task.sop_title && (
            <div
              className="flex items-center gap-1.5 text-[10px] text-slate-300 bg-[#0F1626] px-2 py-1 rounded-md border border-slate-800/80 truncate"
              title={`Referensi SOP: ${task.sop_title}`}
            >
              <FaBookOpen className="w-3 h-3 text-blue-400 shrink-0" />
              <span className="truncate">{task.sop_title}</span>
            </div>
          )}
        </div>
      </div>

      {/* Footer Info & Quick Move Controls */}
      <div className="pt-2.5 border-t border-slate-800/80 flex flex-col gap-2">
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          {/* Due date */}
          <div className="flex items-center gap-1">
            <FaCalendarAlt className="w-3 h-3 text-slate-500" />
            <span
              className={
                task.is_overdue
                  ? 'text-rose-400 font-semibold'
                  : 'text-slate-400'
              }
            >
              {task.due_date || 'No due date'}
            </span>
          </div>

          {/* Assigned Staff */}
          <div
            translate="no"
            className="notranslate flex items-center gap-1 text-[11px] text-slate-300 truncate max-w-[110px]"
            title={task.assigned_name || task.assigned_username || 'Unassigned'}
          >
            <FaUser className="w-2.5 h-2.5 text-slate-500 shrink-0" />
            <span className="truncate">
              {task.assigned_name || task.assigned_username || 'Unassigned'}
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onEdit(task)}
              className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              title="Edit Tugas"
            >
              <FaEdit className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(task)}
              className="p-1 rounded text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors cursor-pointer"
              title="Hapus Tugas"
            >
              <FaTrash className="w-3 h-3" />
            </button>
          </div>

          {/* Quick Kanban Move */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onQuickMove(task, 'prev')}
              disabled={!canMovePrev}
              className="p-1 rounded text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Pindah ke kolom sebelumnya"
            >
              <FaChevronLeft className="w-2.5 h-2.5" />
            </button>
            <button
              type="button"
              onClick={() => onQuickMove(task, 'next')}
              disabled={!canMoveNext}
              className="p-1 rounded text-xs bg-emerald-600/30 hover:bg-emerald-600 text-emerald-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Pindah ke kolom berikutnya"
            >
              <FaChevronRight className="w-2.5 h-2.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
