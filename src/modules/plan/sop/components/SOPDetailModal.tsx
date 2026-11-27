'use client';

import React, { useState } from 'react';
import { FaTimes, FaBookOpen, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { SopItem } from '../types';

interface SOPDetailModalProps {
  sop: SopItem | null;
  onClose: () => void;
}

export const SOPDetailModal = ({ sop, onClose }: SOPDetailModalProps) => {
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});

  if (!sop) return null;

  const toggleStep = (stepNumber: number) => {
    setCheckedSteps((prev) => ({
      ...prev,
      [stepNumber]: !prev[stepNumber],
    }));
  };

  const totalSteps = sop.steps.length;
  const completedCount = Object.values(checkedSteps).filter(Boolean).length;
  const progressPercent = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-[#141A28] border border-slate-700 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-start justify-between bg-[#0F1626]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                {sop.category}
              </span>
              <span
                translate="no"
                className="notranslate text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-emerald-300 border border-emerald-500/30"
              >
                v{sop.version}
              </span>
              <span className="text-xs text-slate-400">
                Status: <strong className="text-slate-200">{sop.status}</strong>
              </span>
            </div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <FaBookOpen className="text-emerald-400 flex-shrink-0" />
              <span>{sop.title}</span>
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
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-slate-300">
          {/* Summary / Description */}
          {sop.description && (
            <div className="p-4 rounded-xl bg-[#0F1626] border border-slate-800/80">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Ringkasan & Tujuan Prosedur:
              </h4>
              <p className="text-slate-200 leading-relaxed text-xs sm:text-sm">
                {sop.description}
              </p>
            </div>
          )}

          {/* Steps List */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Daftar Langkah Kerja Berurutan ({totalSteps} Langkah):
              </h4>
              <span className="text-xs text-emerald-400 font-medium">
                {completedCount} dari {totalSteps} Selesai ({progressPercent}%)
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-slate-800 rounded-full mb-5 overflow-hidden">
              <div
                className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="space-y-4">
              {sop.steps.map((step) => {
                const isChecked = !!checkedSteps[step.step_number];

                return (
                  <div
                    key={step.id || step.step_number}
                    onClick={() => toggleStep(step.step_number)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer select-none ${
                      isChecked
                        ? 'bg-emerald-950/20 border-emerald-500/40 shadow-xs'
                        : 'bg-[#0F1626] border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="pt-0.5">
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                            isChecked
                              ? 'bg-emerald-600 border-emerald-500 text-white'
                              : 'border-slate-600 bg-slate-800'
                          }`}
                        >
                          {isChecked && <FaCheckCircle className="w-3.5 h-3.5" />}
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span
                            className={`text-xs font-bold uppercase tracking-wider ${
                              isChecked ? 'text-emerald-400' : 'text-slate-400'
                            }`}
                          >
                            Langkah #{step.step_number}
                          </span>
                        </div>

                        <p
                          className={`text-xs sm:text-sm leading-relaxed ${
                            isChecked ? 'line-through text-slate-400' : 'text-slate-100 font-medium'
                          }`}
                        >
                          {step.instruction}
                        </p>

                        {/* Special Note / Warning */}
                        {step.notes && (
                          <div className="mt-2.5 p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 flex items-start gap-2">
                            <FaExclamationTriangle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                            <span>{step.notes}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#0F1626] flex items-center justify-between">
          <span className="text-xs text-slate-400">
            Centang langkah untuk memandu pelaksanaan kerja lapangan.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all cursor-pointer shadow-sm shadow-emerald-600/30"
          >
            Selesai Membaca
          </button>
        </div>
      </div>
    </div>
  );
};
