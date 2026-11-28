'use client';

import React, { useState } from 'react';
import { LuPlus } from 'react-icons/lu';
import { Modal } from '@/modules/core/components/ui/Modal';
import { CreateTaskPayload } from '@/modules/plan/tasks/types';
import { SessionItem } from '@/modules/production/sessions/types';

interface QuickTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateTaskPayload) => Promise<void>;
  sessions: SessionItem[];
  isSubmitting?: boolean;
}

export const QuickTaskModal: React.FC<QuickTaskModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  sessions,
  isSubmitting = false,
}) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [storyPoints, setStoryPoints] = useState<number>(3);
  const [dueDate, setDueDate] = useState('');
  const [sessionId, setSessionId] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleClose = () => {
    setErrorMsg(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Judul tugas wajib diisi.');
      return;
    }

    setErrorMsg(null);
    try {
      const targetDate = dueDate || new Date(Date.now() + 86400000).toISOString().split('T')[0];
      await onSubmit({
        title: title.trim(),
        priority,
        story_points: Number(storyPoints) || 0,
        due_date: targetDate,
        status: 'Open',
        session_id: sessionId || undefined,
      });
      // Reset form
      setTitle('');
      setPriority('Medium');
      setStoryPoints(3);
      setDueDate('');
      setSessionId('');
    } catch {
      // Error handled by parent / toast
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="⚡ Tambah Tugas Lapangan Cepat"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {errorMsg && (
          <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
            {errorMsg}
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Judul Tugas Singkat <span className="text-rose-400">*</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Contoh: Kalibrasi Sensor pH Meja Aeroponik A1"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Prioritas <span className="text-rose-400">*</span>
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as 'High' | 'Medium' | 'Low')}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700/80 text-white text-sm focus:outline-none focus:border-emerald-500"
            >
              <option value="High">🔴 High</option>
              <option value="Medium">🟡 Medium</option>
              <option value="Low">🟢 Low</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Story Points (SP) <span className="text-rose-400">*</span>
            </label>
            <div className="relative">
              <input
                type="number"
                min="0"
                max="100"
                value={storyPoints}
                onChange={(e) => setStoryPoints(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700/80 text-white text-sm focus:outline-none focus:border-emerald-500"
                required
              />
              <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-mono">
                SP
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Tenggat Waktu <span className="text-rose-400">*</span>
            </label>
            <div className="relative">
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700/80 text-white text-sm focus:outline-none focus:border-emerald-500"
                required
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Terkait Sesi Tanam <span className="text-slate-500 text-[11px]">(Opsional)</span>
          </label>
          <select
            value={sessionId}
            onChange={(e) => setSessionId(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white text-sm focus:outline-none focus:border-emerald-500"
          >
            <option value="">-- Tidak Terkait Sesi Khusus --</option>
            {sessions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.session_name} ({s.plant_name} - {s.location_name})
              </option>
            ))}
          </select>
        </div>

        <div className="pt-3 border-t border-slate-800 flex justify-end items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-600/30 disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Menyimpan...</span>
            ) : (
              <>
                <LuPlus className="w-4 h-4" />
                <span>Simpan Tugas Cepat</span>
              </>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};
