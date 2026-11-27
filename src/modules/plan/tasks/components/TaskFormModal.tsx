'use client';

import React, { useState } from 'react';
import { FaTimes, FaTasks } from 'react-icons/fa';
import {
  FarmTask,
  TaskStatus,
  TaskPriority,
  TASK_STATUSES,
  TASK_PRIORITIES,
  CreateTaskPayload,
  UpdateTaskPayload,
} from '../types';
import { DropdownUser, DropdownSession, DropdownSop } from '../hooks/useTasks';

interface TaskFormModalProps {
  isOpen: boolean;
  initialStatus: TaskStatus;
  task: FarmTask | null;
  users: DropdownUser[];
  sessions: DropdownSession[];
  sops: DropdownSop[];
  onClose: () => void;
  onSave: (payload: CreateTaskPayload | UpdateTaskPayload) => Promise<void>;
  isSubmitting: boolean;
}

interface TaskFormContentProps {
  initialStatus: TaskStatus;
  task: FarmTask | null;
  users: DropdownUser[];
  sessions: DropdownSession[];
  sops: DropdownSop[];
  onClose: () => void;
  onSave: (payload: CreateTaskPayload | UpdateTaskPayload) => Promise<void>;
  isSubmitting: boolean;
}

const TaskFormContent = ({
  initialStatus,
  task,
  users,
  sessions,
  sops,
  onClose,
  onSave,
  isSubmitting,
}: TaskFormContentProps) => {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [status, setStatus] = useState<TaskStatus>(task?.status || initialStatus);
  const [priority, setPriority] = useState<TaskPriority>(task?.priority || 'Medium');
  const [storyPoints, setStoryPoints] = useState<number>(task?.story_points ?? 0);
  const [dueDate, setDueDate] = useState<string>(task?.due_date || '');
  const [assignedTo, setAssignedTo] = useState<string>(task?.assigned_to || '');
  const [sessionId, setSessionId] = useState<string>(task?.session_id || '');
  const [sopId, setSopId] = useState<string>(task?.sop_id || '');
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setFormError('Judul tugas wajib diisi.');
      return;
    }
    if (trimmedTitle.length > 150) {
      setFormError('Judul tugas maksimal 150 karakter.');
      return;
    }

    if (storyPoints < 0 || storyPoints > 100) {
      setFormError('Story Points harus berada di rentang 0 sampai 100.');
      return;
    }

    const payload: CreateTaskPayload = {
      title: trimmedTitle,
      description: description.trim() || undefined,
      status,
      priority,
      story_points: storyPoints,
      due_date: dueDate || null,
      assigned_to: assignedTo || null,
      session_id: sessionId || null,
      sop_id: sopId || null,
    };

    try {
      await onSave(payload);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan tugas.';
      setFormError(msg);
    }
  };

  const isEditing = !!task;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-[#141A28] border border-slate-700 rounded-2xl w-full max-w-2xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-[#0F1626]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <FaTasks className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                {isEditing ? 'Perbarui Tugas Kebun' : 'Buat Tugas Baru'}
              </h2>
              <p className="text-xs text-slate-400">
                {isEditing
                  ? 'Ubah atribut, penugasan staf, atau referensi sesi dan SOP.'
                  : 'Daftarkan tugas operasional baru ke papan alur kerja Kanban.'}
              </p>
            </div>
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
          {formError && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-medium">
              {formError}
            </div>
          )}

          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Judul Tugas <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Kalibrasi Sensor pH Tandon Modul A1"
              maxLength={150}
              className="w-full bg-[#0F1626] border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Deskripsi / Instruksi Kerja (Opsional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan detail eksekusi atau parameter target..."
              rows={2}
              maxLength={2000}
              className="w-full bg-[#0F1626] border border-slate-700/80 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
            />
          </div>

          {/* Status, Priority, Story Points */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Kolom Status <span className="text-rose-400">*</span>
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
                className="w-full bg-[#0F1626] border border-slate-700/80 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
              >
                {TASK_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Prioritas <span className="text-rose-400">*</span>
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="w-full bg-[#0F1626] border border-slate-700/80 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
              >
                {TASK_PRIORITIES.map((pr) => (
                  <option key={pr} value={pr}>
                    {pr}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Story Points (0 - 100)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={storyPoints}
                onChange={(e) => setStoryPoints(parseInt(e.target.value, 10) || 0)}
                className="w-full bg-[#0F1626] border border-slate-700/80 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors font-mono"
              />
            </div>
          </div>

          {/* Due Date & Assigned User */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Tenggat Waktu (Due Date)
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full bg-[#0F1626] border border-slate-700/80 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Ditugaskan Kepada (Staf)
              </label>
              <select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                className="w-full bg-[#0F1626] border border-slate-700/80 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
              >
                <option value="">-- Belum Ditugaskan --</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} (@{u.username})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Linked Session & Linked SOP */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Terkait Sesi Tanam (Opsional)
              </label>
              <select
                value={sessionId}
                onChange={(e) => setSessionId(e.target.value)}
                className="w-full bg-[#0F1626] border border-slate-700/80 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
              >
                <option value="">-- Tanpa Tautan Sesi --</option>
                {sessions.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.session_name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Terkait Dokumen SOP (Opsional)
              </label>
              <select
                value={sopId}
                onChange={(e) => setSopId(e.target.value)}
                className="w-full bg-[#0F1626] border border-slate-700/80 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
              >
                <option value="">-- Tanpa Tautan SOP --</option>
                {sops.map((sop) => (
                  <option key={sop.id} value={sop.id}>
                    {sop.title} (v{sop.version})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-lg shadow-emerald-900/30 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? 'Menyimpan...' : isEditing ? 'Perbarui Tugas' : 'Simpan Tugas'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const TaskFormModal = (props: TaskFormModalProps) => {
  if (!props.isOpen) return null;

  return (
    <TaskFormContent
      key={props.task?.id ?? props.initialStatus}
      {...props}
    />
  );
};
