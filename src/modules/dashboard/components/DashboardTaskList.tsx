'use client';

import React from 'react';
import Link from 'next/link';
import {
  LuListTodo,
  LuPlus,
  LuCheck,
  LuClock,
  LuArrowRight,
  LuUser,
} from 'react-icons/lu';
import { FarmTask, TaskKpi } from '@/modules/plan/tasks/types';

interface DashboardTaskListProps {
  tasks: FarmTask[];
  taskKpi: TaskKpi | null;
  onOpenQuickTask: () => void;
  onMarkComplete: (taskId: string) => Promise<void>;
  isLoading?: boolean;
}

export const DashboardTaskList: React.FC<DashboardTaskListProps> = ({
  tasks,
  taskKpi,
  onOpenQuickTask,
  onMarkComplete,
  isLoading = false,
}) => {
  if (isLoading) {
    return (
      <div className="p-6 rounded-2xl border border-slate-800/80 bg-[#141A28] animate-pulse space-y-4">
        <div className="h-6 w-48 rounded bg-slate-800" />
        <div className="space-y-3">
          <div className="h-16 rounded-xl bg-slate-800/60" />
          <div className="h-16 rounded-xl bg-slate-800/60" />
        </div>
      </div>
    );
  }

  const displayTasks = tasks.slice(0, 5);

  return (
    <div className="p-6 rounded-2xl border border-slate-800/80 bg-[#141A28] flex flex-col justify-between shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <LuListTodo className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Tugas Lapangan Prioritas
            </h3>
            <p className="text-xs text-slate-400">
              Kanban & governance agronomi
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenQuickTask}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors shadow-sm"
        >
          <LuPlus className="w-3.5 h-3.5" />
          <span>+ Tugas</span>
        </button>
      </div>

      {/* Task KPI summary pills if available */}
      {taskKpi && (
        <div className="grid grid-cols-4 gap-2 mb-3 bg-[#0F1626] p-2 rounded-xl border border-slate-800/60 text-center">
          <div>
            <span className="text-[10px] text-slate-400 block">Total</span>
            <span className="text-xs font-bold text-white font-mono notranslate" translate="no">
              {taskKpi.total_tasks}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">Selesai</span>
            <span className="text-xs font-bold text-emerald-400 font-mono notranslate" translate="no">
              {taskKpi.completed_tasks}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">Overdue</span>
            <span
              className={`text-xs font-bold font-mono notranslate ${
                taskKpi.overdue_tasks > 0 ? 'text-rose-400' : 'text-slate-400'
              }`}
              translate="no"
            >
              {taskKpi.overdue_tasks}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">Velocity</span>
            <span className="text-xs font-bold text-indigo-400 font-mono notranslate" translate="no">
              {taskKpi.story_point_velocity_percent}%
            </span>
          </div>
        </div>
      )}

      {/* Tasks List */}
      <div className="space-y-2.5 my-1 flex-grow">
        {displayTasks.length === 0 ? (
          <div className="p-6 rounded-xl bg-[#0F1626] border border-slate-800 text-center">
            <p className="text-xs text-slate-400">Tidak ada tugas aktif tertunda.</p>
            <button
              type="button"
              onClick={onOpenQuickTask}
              className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-emerald-400 hover:underline"
            >
              + Tambah Tugas Cepat
            </button>
          </div>
        ) : (
          displayTasks.map((task) => (
            <div
              key={task.id}
              className="p-3 rounded-xl bg-[#0F1626] border border-slate-800/80 flex items-center justify-between gap-3 hover:border-slate-700 transition-colors"
            >
              <div className="min-w-0 flex-grow">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  {/* Priority Badge */}
                  <span
                    className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border notranslate ${
                      task.priority === 'High'
                        ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                        : task.priority === 'Medium'
                        ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                        : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                    }`}
                    translate="no"
                  >
                    {task.priority}
                  </span>

                  {/* Story Points */}
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 notranslate" translate="no">
                    {task.story_points} SP
                  </span>

                  {/* Overdue alert */}
                  {task.is_overdue && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-600/30 text-rose-300 border border-rose-500/50 animate-pulse">
                      OVERDUE
                    </span>
                  )}
                </div>

                <h4 className="text-xs font-semibold text-white truncate notranslate" translate="no">
                  {task.title}
                </h4>

                <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1">
                  <span className="flex items-center gap-1">
                    <LuClock className="w-3 h-3 text-slate-500" />
                    <span className="notranslate" translate="no">
                      {task.due_date ? new Date(task.due_date).toLocaleDateString('id-ID') : '-'}
                    </span>
                  </span>

                  {task.assigned_name && (
                    <span className="flex items-center gap-1 truncate">
                      <LuUser className="w-3 h-3 text-slate-500" />
                      <span className="truncate notranslate" translate="no">
                        {task.assigned_name}
                      </span>
                    </span>
                  )}
                </div>
              </div>

              {/* Complete Action Button */}
              <button
                type="button"
                onClick={() => onMarkComplete(task.id)}
                title="Tandai Selesai"
                className="w-8 h-8 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/25 border border-emerald-500/30 flex items-center justify-center text-emerald-400 transition-colors flex-shrink-0"
              >
                <LuCheck className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Footer Link */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
        <Link
          href="/plan/tasks"
          className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
        >
          <span>Buka Papan Kanban Lengkap</span>
          <LuArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};
