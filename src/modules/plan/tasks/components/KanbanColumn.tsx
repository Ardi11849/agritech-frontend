'use client';

import React from 'react';
import { FaPlus } from 'react-icons/fa';
import { FarmTask, TaskStatus } from '../types';
import { TaskCard } from './TaskCard';

interface KanbanColumnProps {
  status: TaskStatus;
  tasks: FarmTask[];
  onOpenCreate: (status: TaskStatus) => void;
  onViewDetail: (task: FarmTask) => void;
  onEdit: (task: FarmTask) => void;
  onDelete: (task: FarmTask) => void;
  onQuickMove: (task: FarmTask, direction: 'prev' | 'next') => void;
}

const COLUMN_THEMES: Record<
  TaskStatus,
  { indicator: string; border: string; bg: string; title: string }
> = {
  Open: {
    indicator: 'bg-slate-400',
    border: 'border-slate-800',
    bg: 'bg-slate-900/30',
    title: 'Open',
  },
  'Set Story Point': {
    indicator: 'bg-purple-400',
    border: 'border-purple-500/20',
    bg: 'bg-purple-950/10',
    title: 'Set Story Point',
  },
  'In Progress': {
    indicator: 'bg-blue-400',
    border: 'border-blue-500/20',
    bg: 'bg-blue-950/10',
    title: 'In Progress',
  },
  Resolve: {
    indicator: 'bg-amber-400',
    border: 'border-amber-500/20',
    bg: 'bg-amber-950/10',
    title: 'Resolve',
  },
  'In Review': {
    indicator: 'bg-indigo-400',
    border: 'border-indigo-500/20',
    bg: 'bg-indigo-950/10',
    title: 'In Review',
  },
  Complete: {
    indicator: 'bg-emerald-400',
    border: 'border-emerald-500/20',
    bg: 'bg-emerald-950/10',
    title: 'Complete',
  },
};

export const KanbanColumn = ({
  status,
  tasks,
  onOpenCreate,
  onViewDetail,
  onEdit,
  onDelete,
  onQuickMove,
}: KanbanColumnProps) => {
  const theme = COLUMN_THEMES[status];
  const totalSp = tasks.reduce((sum, t) => sum + t.story_points, 0);

  return (
    <div
      className={`flex flex-col min-w-[280px] max-w-[320px] shrink-0 bg-[#141A28] border ${theme.border} rounded-2xl overflow-hidden shadow-xs`}
    >
      {/* Column Header */}
      <div className="p-3.5 border-b border-slate-800/80 bg-[#0F1626] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${theme.indicator}`} />
          <h3 className="text-xs font-bold text-white">{theme.title}</h3>
          <span className="text-[11px] font-semibold text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
            {tasks.length}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span
            translate="no"
            className="notranslate text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded"
          >
            {totalSp} SP
          </span>
          <button
            type="button"
            onClick={() => onOpenCreate(status)}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title={`Tambah tugas di kolom ${status}`}
          >
            <FaPlus className="w-2.5 h-2.5" />
          </button>
        </div>
      </div>

      {/* Cards List Container */}
      <div className="p-3 space-y-3 overflow-y-auto max-h-[calc(100vh-320px)] min-h-[160px] flex-1">
        {tasks.length === 0 ? (
          <div className="h-32 border border-dashed border-slate-800/80 rounded-xl flex flex-col items-center justify-center p-4 text-center">
            <p className="text-[11px] text-slate-500 mb-2">Belum ada tugas</p>
            <button
              type="button"
              onClick={() => onOpenCreate(status)}
              className="text-[11px] font-medium text-emerald-400 hover:text-emerald-300 cursor-pointer"
            >
              + Tambah Tugas
            </button>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onViewDetail={onViewDetail}
              onEdit={onEdit}
              onDelete={onDelete}
              onQuickMove={onQuickMove}
            />
          ))
        )}
      </div>
    </div>
  );
};
