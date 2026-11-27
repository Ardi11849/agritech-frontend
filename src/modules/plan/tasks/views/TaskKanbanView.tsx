'use client';

import React from 'react';
import {
  FaTasks,
  FaCheckCircle,
  FaExclamationCircle,
  FaBolt,
  FaPlus,
  FaSearch,
  FaColumns,
  FaTable,
  FaEye,
  FaEdit,
  FaTrash,
} from 'react-icons/fa';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { StatCard } from '@/modules/core/components/ui/StatCard';
import { DataTable, ColumnDef } from '@/modules/core/components/ui/DataTable';
import { useTasks } from '../hooks/useTasks';
import { KanbanBoard } from '../components/KanbanBoard';
import { TaskFormModal } from '../components/TaskFormModal';
import { TaskDetailModal } from '../components/TaskDetailModal';
import { TaskDeleteModal } from '../components/TaskDeleteModal';
import { FarmTask, TaskPriority, TASK_PRIORITIES } from '../types';

export function TaskKanbanView() {
  const {
    tasks,
    kpi,
    isLoading,
    error,
    priorityFilter,
    setPriorityFilter,
    assignedToFilter,
    setAssignedToFilter,
    sessionIdFilter,
    setSessionIdFilter,
    overdueOnly,
    setOverdueOnly,
    searchQuery,
    setSearchQuery,
    viewMode,
    setViewMode,
    isFormOpen,
    initialStatusForNewTask,
    editingTask,
    detailTask,
    setDetailTask,
    deletingTask,
    setDeletingTask,
    isSubmitting,
    users,
    sessions,
    sops,
    handleQuickMove,
    handleOpenCreate,
    handleOpenEdit,
    handleCloseForm,
    handleSaveTask,
    handleConfirmDelete,
  } = useTasks();

  const columns: ColumnDef<FarmTask>[] = [
    {
      header: 'Judul Tugas & Status',
      cell: (item: FarmTask) => (
        <div className="flex flex-col gap-1 min-w-[200px]">
          <span className="font-semibold text-white">{item.title}</span>
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
              {item.status}
            </span>
            <span
              translate="no"
              className="notranslate text-xs font-mono font-bold px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300 border border-emerald-500/30"
            >
              {item.story_points} SP
            </span>
            {item.is_overdue && (
              <span className="text-[10px] font-bold text-rose-400 bg-rose-500/15 border border-rose-500/40 px-1.5 py-0.5 rounded">
                Overdue
              </span>
            )}
          </div>
        </div>
      ),
    },
    {
      header: 'Prioritas',
      cell: (item: FarmTask) => {
        const style =
          item.priority === 'High'
            ? 'bg-rose-500/15 text-rose-400 border-rose-500/30'
            : item.priority === 'Medium'
            ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
            : 'bg-blue-500/15 text-blue-400 border-blue-500/30';
        return (
          <span className={`px-2 py-0.5 rounded text-xs font-bold border ${style}`}>
            {item.priority}
          </span>
        );
      },
    },
    {
      header: 'Tenggat',
      cell: (item: FarmTask) => (
        <span
          className={`text-xs ${
            item.is_overdue ? 'text-rose-400 font-bold' : 'text-slate-300'
          }`}
        >
          {item.due_date || '-'}
        </span>
      ),
    },
    {
      header: 'Staf Bertugas',
      cell: (item: FarmTask) => (
        <span translate="no" className="notranslate text-xs text-slate-300">
          {item.assigned_name || item.assigned_username || '-'}
        </span>
      ),
    },
    {
      header: 'Sesi Tanam',
      cell: (item: FarmTask) => (
        <span translate="no" className="notranslate text-xs text-slate-400">
          {item.session_name || '-'}
        </span>
      ),
    },
    {
      header: 'Aksi',
      cell: (item: FarmTask) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setDetailTask(item)}
            className="p-1.5 rounded-lg text-emerald-400 hover:bg-emerald-500/10 transition-colors cursor-pointer"
            title="Lihat Detail"
          >
            <FaEye className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleOpenEdit(item)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Edit Tugas"
          >
            <FaEdit className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeletingTask(item)}
            className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors cursor-pointer"
            title="Hapus Tugas"
          >
            <FaTrash className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Tugas & Kanban Kebun"
        description="Papan alur kerja cerdas 6 kolom dengan estimasi bobot Story Points dan deteksi keterlambatan"
        breadcrumbItems={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Plan', href: '/plan/sop' },
          { label: 'Tasks' },
        ]}
        actions={[
          {
            label: 'Buat Tugas Baru',
            icon: <FaPlus className="w-3.5 h-3.5" />,
            onClick: () => handleOpenCreate('Open'),
            variant: 'primary',
          },
        ]}
      />

      {/* StatCards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Tugas Aktif"
          value={`${kpi.total_tasks} Tugas`}
          icon={<FaTasks className="w-5 h-5 text-emerald-400" />}
          subtext={`${kpi.total_story_points} Total Story Points`}
          loading={isLoading}
        />
        <StatCard
          title="Tugas Selesai (Complete)"
          value={`${kpi.completed_tasks} Tugas`}
          icon={<FaCheckCircle className="w-5 h-5 text-emerald-400" />}
          subtext={`Tingkat penyelesaian ${kpi.completion_rate_percent}%`}
          loading={isLoading}
        />
        <StatCard
          title="Tugas Terlambat (Overdue)"
          value={`${kpi.overdue_tasks} Tugas`}
          icon={<FaExclamationCircle className="w-5 h-5 text-rose-400" />}
          subtext="Melewati tenggat waktu"
          loading={isLoading}
        />
        <StatCard
          title="Velocity Story Points"
          value={`${kpi.story_point_velocity_percent}%`}
          icon={<FaBolt className="w-5 h-5 text-amber-400" />}
          subtext={`${kpi.completed_story_points} dari ${kpi.total_story_points} SP selesai`}
          loading={isLoading}
        />
      </div>

      {/* Filter Bar */}
      <div className="bg-[#141A28] border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between shadow-xs">
        <div className="flex-1 flex flex-col md:flex-row gap-3 items-stretch md:items-center flex-wrap">
          {/* Search Input */}
          <div className="relative min-w-[200px] flex-1">
            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-3.5 h-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari judul, staf, sesi, atau SOP..."
              className="w-full bg-[#0F1626] border border-slate-700/80 rounded-xl pl-9 pr-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          {/* Priority Filter */}
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as TaskPriority | 'Semua')}
            className="bg-[#0F1626] border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
          >
            <option value="Semua">Semua Prioritas</option>
            {TASK_PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          {/* Staff Filter */}
          <select
            value={assignedToFilter}
            onChange={(e) => setAssignedToFilter(e.target.value)}
            className="bg-[#0F1626] border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer max-w-[160px]"
          >
            <option value="Semua">Semua Staf</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>

          {/* Session Filter */}
          <select
            value={sessionIdFilter}
            onChange={(e) => setSessionIdFilter(e.target.value)}
            className="bg-[#0F1626] border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer max-w-[160px]"
          >
            <option value="Semua">Semua Sesi</option>
            {sessions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.session_name}
              </option>
            ))}
          </select>

          {/* Overdue Checkbox */}
          <label className="flex items-center gap-2 text-xs text-slate-300 font-medium cursor-pointer select-none">
            <input
              type="checkbox"
              checked={overdueOnly}
              onChange={(e) => setOverdueOnly(e.target.checked)}
              className="rounded bg-[#0F1626] border-slate-700 text-emerald-500 focus:ring-emerald-500"
            />
            <span>Hanya Terlambat</span>
          </label>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-1 bg-[#0F1626] border border-slate-800 p-1 rounded-xl self-end md:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('kanban')}
            className={`p-1.5 rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
              viewMode === 'kanban'
                ? 'bg-emerald-600 text-white font-medium'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Tampilan Papan Kanban"
          >
            <FaColumns className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Kanban</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('table')}
            className={`p-1.5 rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
              viewMode === 'table'
                ? 'bg-emerald-600 text-white font-medium'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Tampilan Tabel Data"
          >
            <FaTable className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tabel</span>
          </button>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs sm:text-sm">
          {error}
        </div>
      )}

      {/* Main Content */}
      {isLoading ? (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {[1, 2, 3, 4, 5, 6].map((col) => (
            <div
              key={col}
              className="min-w-[280px] max-w-[320px] h-96 bg-[#141A28] border border-slate-800 rounded-2xl animate-pulse"
            />
          ))}
        </div>
      ) : tasks.length === 0 ? (
        <div className="bg-[#141A28] border border-slate-800 rounded-2xl p-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-800/60 border border-slate-700 mx-auto flex items-center justify-center text-slate-500 mb-4">
            <FaTasks className="w-8 h-8" />
          </div>
          <h3 className="text-base font-bold text-white mb-1">Papan Tugas Masih Kosong</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto mb-5">
            Belum ada tugas kebun yang terdaftar. Buat tugas baru untuk mulai mengelola alur kerja tim.
          </p>
          <button
            type="button"
            onClick={() => handleOpenCreate('Open')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all cursor-pointer"
          >
            <FaPlus className="w-3 h-3" />
            <span>Buat Tugas Pertama</span>
          </button>
        </div>
      ) : viewMode === 'kanban' ? (
        <KanbanBoard
          tasks={tasks}
          onOpenCreate={handleOpenCreate}
          onViewDetail={(t) => setDetailTask(t)}
          onEdit={(t) => handleOpenEdit(t)}
          onDelete={(t) => setDeletingTask(t)}
          onQuickMove={handleQuickMove}
        />
      ) : (
        <div className="bg-[#141A28] border border-slate-800 rounded-2xl overflow-hidden shadow-xs">
          <DataTable data={tasks} columns={columns} />
        </div>
      )}

      {/* Modals */}
      <TaskFormModal
        isOpen={isFormOpen}
        initialStatus={initialStatusForNewTask}
        task={editingTask}
        users={users}
        sessions={sessions}
        sops={sops}
        onClose={handleCloseForm}
        onSave={handleSaveTask}
        isSubmitting={isSubmitting}
      />

      <TaskDetailModal
        task={detailTask}
        onClose={() => setDetailTask(null)}
        onEdit={(t) => handleOpenEdit(t)}
      />

      <TaskDeleteModal
        task={deletingTask}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleConfirmDelete}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
