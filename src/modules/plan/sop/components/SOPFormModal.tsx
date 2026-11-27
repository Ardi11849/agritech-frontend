'use client';

import React, { useState } from 'react';
import { FaTimes, FaPlus, FaTrash, FaArrowUp, FaArrowDown, FaSave } from 'react-icons/fa';
import {
  SopItem,
  SopCategory,
  SopStatus,
  SopStepInput,
  CreateSopPayload,
  UpdateSopPayload,
  SOP_CATEGORIES,
  SOP_STATUSES,
} from '../types';

interface SOPFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (payload: CreateSopPayload | UpdateSopPayload) => Promise<void>;
  initialData?: SopItem | null;
}

interface SOPFormContentProps {
  onClose: () => void;
  onSave: (payload: CreateSopPayload | UpdateSopPayload) => Promise<void>;
  initialData?: SopItem | null;
}

const SOPFormContent = ({
  onClose,
  onSave,
  initialData,
}: SOPFormContentProps) => {
  const [title, setTitle] = useState(initialData?.title || '');
  const [category, setCategory] = useState<SopCategory>(initialData?.category || 'Umum');
  const [status, setStatus] = useState<SopStatus>(initialData?.status || 'Published');
  const [description, setDescription] = useState(initialData?.description || '');
  const [steps, setSteps] = useState<SopStepInput[]>(() => {
    if (initialData?.steps && initialData.steps.length > 0) {
      return initialData.steps.map((s) => ({
        instruction: s.instruction,
        notes: s.notes || '',
      }));
    }
    return [{ instruction: '', notes: '' }];
  });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddStep = () => {
    if (steps.length >= 100) return;
    setSteps((prev) => [...prev, { instruction: '', notes: '' }]);
  };

  const handleRemoveStep = (index: number) => {
    if (steps.length <= 1) {
      setError('SOP wajib memiliki minimal 1 langkah prosedur');
      return;
    }
    setSteps((prev) => prev.filter((_, i) => i !== index));
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    setSteps((prev) => {
      const copy = [...prev];
      const temp = copy[index - 1];
      copy[index - 1] = copy[index];
      copy[index] = temp;
      return copy;
    });
  };

  const handleMoveDown = (index: number) => {
    if (index >= steps.length - 1) return;
    setSteps((prev) => {
      const copy = [...prev];
      const temp = copy[index + 1];
      copy[index + 1] = copy[index];
      copy[index] = temp;
      return copy;
    });
  };

  const handleStepChange = (
    index: number,
    field: 'instruction' | 'notes',
    value: string
  ) => {
    setSteps((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('Judul SOP wajib diisi');
      return;
    }

    if (steps.length === 0) {
      setError('SOP wajib memiliki minimal 1 langkah prosedur');
      return;
    }

    for (let i = 0; i < steps.length; i++) {
      if (!steps[i].instruction.trim()) {
        setError(`Instruksi pada langkah #${i + 1} tidak boleh kosong`);
        return;
      }
    }

    setIsSubmitting(true);
    try {
      await onSave({
        title: trimmedTitle,
        category,
        status,
        description: description.trim() || undefined,
        steps: steps.map((s) => ({
          instruction: s.instruction.trim(),
          notes: s.notes?.trim() || undefined,
        })),
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan SOP';
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const expectedVersion = initialData ? initialData.version + 1 : 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-[#141A28] border border-slate-700 rounded-2xl w-full max-w-3xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-[#0F1626]">
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <span>{initialData ? 'Edit SOP' : 'Buat SOP Baru'}</span>
            <span
              translate="no"
              className="notranslate text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-emerald-300 border border-emerald-500/30"
            >
              v{expectedVersion}
            </span>
          </h2>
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
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col overflow-hidden">
          <div className="p-6 overflow-y-auto space-y-5 flex-1">
            {error && (
              <div className="p-3 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl">
                {error}
              </div>
            )}

            {/* Master SOP Fields */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-1">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Kategori *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as SopCategory)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {SOP_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-1">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Status *
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as SopStatus)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {SOP_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-1">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Versi Dokumen
                </label>
                <div
                  translate="no"
                  className="notranslate px-3 py-2.5 rounded-xl border border-slate-800 bg-slate-900/60 text-slate-400 text-xs font-mono"
                >
                  v{expectedVersion} (Auto-Increment)
                </div>
              </div>

              <div className="md:col-span-3">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Judul SOP *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: SOP Pencampuran Nutrisi AB Mix"
                  maxLength={150}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="md:col-span-3">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Ringkasan / Deskripsi SOP
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tuliskan tujuan dan penjelasan umum prosedur kerja ini..."
                  rows={2}
                  maxLength={2000}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                />
              </div>
            </div>

            {/* Dynamic Step Builder Header */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                  Langkah-Langkah Prosedur ({steps.length} Langkah)
                </h3>
                <p className="text-[11px] text-slate-400">
                  Urutan nomor langkah akan otomatis dinormalisasi menjadi 1, 2, 3...
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddStep}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-600/15 text-emerald-400 hover:bg-emerald-600 hover:text-white border border-emerald-500/30 transition-all cursor-pointer"
              >
                <FaPlus className="w-3 h-3" />
                <span>Tambah Langkah</span>
              </button>
            </div>

            {/* Dynamic Steps List */}
            <div className="space-y-4">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#0F1626] border border-slate-800/90 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-wide">
                      Langkah #{idx + 1}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleMoveUp(idx)}
                        disabled={idx === 0}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                        title="Geser Naik"
                      >
                        <FaArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveDown(idx)}
                        disabled={idx === steps.length - 1}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                        title="Geser Turun"
                      >
                        <FaArrowDown className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveStep(idx)}
                        disabled={steps.length <= 1}
                        className="p-1.5 rounded-lg text-rose-400 hover:text-white hover:bg-rose-600 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer ml-1"
                        title="Hapus Langkah Ini"
                      >
                        <FaTrash className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">
                      Instruksi Kerja *
                    </label>
                    <textarea
                      required
                      value={step.instruction}
                      onChange={(e) =>
                        handleStepChange(idx, 'instruction', e.target.value)
                      }
                      placeholder={`Jelaskan instruksi teknis langkah ke-${idx + 1}...`}
                      rows={2}
                      maxLength={2000}
                      className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 placeholder-slate-600 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">
                      Catatan / Peringatan Penting (Opsional)
                    </label>
                    <input
                      type="text"
                      value={step.notes || ''}
                      onChange={(e) =>
                        handleStepChange(idx, 'notes', e.target.value)
                      }
                      placeholder="Contoh: Pastikan EC air baku < 0.2 mS/cm"
                      maxLength={1000}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 placeholder-slate-600 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-slate-800 bg-[#0F1626] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all cursor-pointer shadow-sm shadow-emerald-600/30 disabled:opacity-60"
            >
              <FaSave className="w-3.5 h-3.5" />
              <span>
                {isSubmitting
                  ? 'Menyimpan...'
                  : `Simpan SOP (v${expectedVersion})`}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const SOPFormModal = ({
  isOpen,
  onClose,
  onSave,
  initialData,
}: SOPFormModalProps) => {
  if (!isOpen) return null;

  return (
    <SOPFormContent
      key={initialData?.id ?? 'create'}
      onClose={onClose}
      onSave={onSave}
      initialData={initialData}
    />
  );
};
