'use client';

import React, { useState, useMemo } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import { SessionItem, CompleteHarvestPayload } from '../types';
import { validateCompleteHarvest, HarvestFormErrors } from '../validations/session.validation';
import { extractErrorMessage, formatDecimal } from '@/modules/core/utils';
import { FaTractor, FaExclamationTriangle, FaLock, FaCheckCircle } from 'react-icons/fa';

export interface HarvestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CompleteHarvestPayload) => Promise<void>;
  session?: SessionItem | null;
  isLoading?: boolean;
}

interface HarvestContentProps {
  session: SessionItem;
  onSubmit: (payload: CompleteHarvestPayload) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const HarvestContent = ({
  session,
  onSubmit,
  onClose,
  isLoading = false,
}: HarvestContentProps) => {
  const todayStr = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const [harvestDate, setHarvestDate] = useState<string>(todayStr);
  const [actualYieldKg, setActualYieldKg] = useState<string>('');
  const [saleableCount, setSaleableCount] = useState<string>(
    String(Math.max(0, session.total_holes - (session.total_daily_mortality || 0)))
  );
  const [mortalityCount, setMortalityCount] = useState<string>(
    String(session.total_daily_mortality || 0)
  );
  const [harvestNotes, setHarvestNotes] = useState<string>('');
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);

  const [errors, setErrors] = useState<HarvestFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const numActualYield = Number(actualYieldKg) || 0;
  const numMortality = Number(mortalityCount) || 0;

  // Live Calculations
  const yieldAchievementPercent = useMemo(() => {
    if (!session.target_yield_kg || session.target_yield_kg <= 0) return 0;
    return (numActualYield / Number(session.target_yield_kg)) * 100;
  }, [numActualYield, session.target_yield_kg]);

  const survivalRatePercent = useMemo(() => {
    if (!session.total_holes || session.total_holes <= 0) return 0;
    const surviving = Math.max(0, session.total_holes - numMortality);
    return (surviving / session.total_holes) * 100;
  }, [numMortality, session.total_holes]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!actualYieldKg.trim() || isNaN(Number(actualYieldKg)) || Number(actualYieldKg) <= 0) {
      setErrors({ actual_yield_kg: 'Total berat hasil panen (Kg) wajib diisi dan harus lebih besar dari 0' });
      return;
    }

    if (!isConfirmed) {
      setSubmitError('Anda wajib mengonfirmasi bahwa data panen sudah benar untuk mengunci sesi');
      return;
    }

    const payload: CompleteHarvestPayload = {
      harvest_date: harvestDate,
      actual_yield_kg: numActualYield,
      saleable_count: Number(saleableCount),
      mortality_count: numMortality,
      harvest_notes: harvestNotes.trim(),
    };

    const validationErrors = validateCompleteHarvest(payload, session.total_holes);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await onSubmit(payload);
      onClose();
    } catch (err: unknown) {
      setSubmitError(extractErrorMessage(err));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {submitError && (
        <div className="p-3 text-xs rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300">
          {submitError}
        </div>
      )}

      {/* Ringkasan Target Sesi */}
      <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Sesi & Varietas:</span>
          <span className="font-semibold text-white">
            {session.session_name} ({session.plant_name})
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Target Panen Awal:</span>
          <span className="font-mono text-emerald-400 font-semibold">
            {formatDecimal(session.target_yield_kg)} Kg ({session.total_holes} Lubang)
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Akumulasi Mortalitas Log Harian:</span>
          <span className="font-mono text-amber-300 font-semibold">
            {session.total_daily_mortality || 0} Lubang Mati
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Tanggal Panen */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Tanggal Panen Riil <span className="text-rose-400">*</span>
          </label>
          <input
            type="date"
            value={harvestDate}
            onChange={(e) => setHarvestDate(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
            disabled={isLoading}
          />
        </div>

        {/* Hasil Panen Riil (Kg) */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Total Hasil Panen Basah (Kg) <span className="text-rose-400">*</span>
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={actualYieldKg}
            onChange={(e) => {
              setActualYieldKg(e.target.value);
              if (errors.actual_yield_kg) setErrors((prev) => ({ ...prev, actual_yield_kg: undefined }));
            }}
            placeholder="Contoh: 92.50"
            className={`w-full px-3 py-2 text-xs font-mono font-bold bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
              errors.actual_yield_kg
                ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
                : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
            }`}
            disabled={isLoading}
          />
          {errors.actual_yield_kg && (
            <p className="text-[11px] text-rose-400 mt-1">{errors.actual_yield_kg}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Tanaman Layak Jual */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Tanaman Layak Jual (Grade A/B) <span className="text-rose-400">*</span>
          </label>
          <input
            type="number"
            min="0"
            value={saleableCount}
            onChange={(e) => {
              setSaleableCount(e.target.value);
              if (errors.saleable_count) setErrors((prev) => ({ ...prev, saleable_count: undefined }));
            }}
            placeholder="Contoh: 370"
            className={`w-full px-3 py-2 text-xs font-mono bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
              errors.saleable_count
                ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
                : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
            }`}
            disabled={isLoading}
          />
          {errors.saleable_count && (
            <p className="text-[11px] text-rose-400 mt-1">{errors.saleable_count}</p>
          )}
        </div>

        {/* Mortalitas Akhir */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Total Mortalitas / Afkir Panen <span className="text-rose-400">*</span>
          </label>
          <input
            type="number"
            min="0"
            value={mortalityCount}
            onChange={(e) => {
              setMortalityCount(e.target.value);
              if (errors.mortality_count) setErrors((prev) => ({ ...prev, mortality_count: undefined }));
            }}
            placeholder="Contoh: 24"
            className={`w-full px-3 py-2 text-xs font-mono bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
              errors.mortality_count
                ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
                : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
            }`}
            disabled={isLoading}
          />
          {errors.mortality_count && (
            <p className="text-[11px] text-rose-400 mt-1">{errors.mortality_count}</p>
          )}
        </div>
      </div>

      {/* Live Preview Efisiensi Panen */}
      <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 grid grid-cols-2 gap-3 text-xs">
        <div>
          <span className="text-slate-400">Pencapaian Target Yield:</span>
          <div className="text-base font-bold font-mono text-emerald-400 flex items-center gap-1.5 mt-0.5">
            <FaCheckCircle className="w-3.5 h-3.5" />
            <span>{yieldAchievementPercent.toFixed(1)}%</span>
          </div>
        </div>

        <div>
          <span className="text-slate-400">Survival Rate (Kelangsungan Hidup):</span>
          <div className="text-base font-bold font-mono text-cyan-400 flex items-center gap-1.5 mt-0.5">
            <FaCheckCircle className="w-3.5 h-3.5" />
            <span>{survivalRatePercent.toFixed(1)}%</span>
          </div>
        </div>
      </div>

      {/* Catatan Panen */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Catatan / Berita Acara Panen
        </label>
        <textarea
          value={harvestNotes}
          onChange={(e) => setHarvestNotes(e.target.value)}
          rows={2}
          placeholder="Keterangan mutu bobot daun, perakaran, atau respon pasar..."
          className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
          disabled={isLoading}
        />
      </div>

      {/* Peringatan & Konfirmasi Penguncian Sesi */}
      <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs space-y-2.5">
        <div className="flex items-start gap-2.5">
          <FaExclamationTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-white">Sesi Akan Terkunci Permanen</span>
            <p className="text-[11px] text-amber-300/90 mt-0.5">
              Menyimpan panen akan mengubah status sesi menjadi <span className="font-semibold text-white">Completed</span>{' '}
              dan menguncinya (<span className="font-mono">is_locked = true</span>). Log data harian tidak dapat ditambahkan lagi setelah sesi selesai.
            </p>
          </div>
        </div>
        <label className="flex items-center gap-2.5 pt-2 border-t border-amber-500/20 cursor-pointer select-none text-slate-200">
          <input
            type="checkbox"
            checked={isConfirmed}
            onChange={(e) => setIsConfirmed(e.target.checked)}
            className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-emerald-500 cursor-pointer"
          />
          <span className="text-xs font-medium text-white">
            Saya yakin data panen sudah benar dan sesi ini akan dikunci permanen *
          </span>
        </label>
      </div>

      {/* Footer Buttons */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800/80">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-xs font-medium rounded-lg text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
          disabled={isLoading}
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={isLoading || !isConfirmed}
          className="px-4 py-2 text-xs font-medium rounded-lg text-white bg-emerald-600 hover:bg-emerald-500 focus:ring-2 focus:ring-emerald-500/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
        >
          {isLoading ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Menyimpan Panen...</span>
            </>
          ) : (
            <>
              <FaLock className="w-3 h-3" />
              <span>Selesaikan & Kunci Sesi</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export const HarvestModal = ({
  isOpen,
  onClose,
  onSubmit,
  session,
  isLoading = false,
}: HarvestModalProps) => {
  if (!session) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Pencatatan Panen & Penutupan Sesi Tanam"
      size="md"
    >
      <div className="flex items-center gap-3 p-3 mb-4 rounded-xl bg-slate-800/40 border border-slate-800 text-xs text-slate-400">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-400">
          <FaTractor className="w-4 h-4" />
        </div>
        <div>
          <span className="font-medium text-slate-200">
            Penutupan Siklus Panen
          </span>
          <p className="text-[11px] text-slate-500">
            Pencatatan hasil panen akhir menghitung rasio keberhasilan panen dan survival rate populasi secara otomatis.
          </p>
        </div>
      </div>

      <HarvestContent
        key={`${session.id}-${isOpen}`}
        session={session}
        onSubmit={onSubmit}
        onClose={onClose}
        isLoading={isLoading}
      />
    </Modal>
  );
};
