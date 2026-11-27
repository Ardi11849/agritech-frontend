import React, { useState } from 'react';
import { FiX, FiCopy, FiDroplet, FiThermometer, FiWind, FiActivity, FiAlertCircle, FiStar } from 'react-icons/fi';
import { CreateDailyReadingPayload, DailyReadingItem } from '../types';
import { ActiveMetricTargets } from '@/modules/production/sessions/types';
import { validateDailyReading, DailyReadingValidationErrors } from '../validations/daily-reading.validation';
import { MetricDiagnosticBadge, evaluateDiagnosticLevel } from './MetricDiagnosticBadge';

interface DailyReadingFormModalProps {
  isOpen: boolean;
  sessionId: string;
  sessionName: string;
  isSessionLocked?: boolean;
  activeTargets?: ActiveMetricTargets;
  lastReading?: Partial<DailyReadingItem> | null;
  onClose: () => void;
  onSubmit: (payload: CreateDailyReadingPayload) => Promise<void>;
}

function InnerDailyReadingForm({
  sessionId,
  sessionName,
  isSessionLocked,
  activeTargets,
  lastReading,
  onClose,
  onSubmit,
}: Omit<DailyReadingFormModalProps, 'isOpen'>) {
  const todayStr = new Date().toISOString().split('T')[0];
  const nowTimeStr = new Date().toTimeString().slice(0, 5);

  const [formData, setFormData] = useState<CreateDailyReadingPayload>({
    session_id: sessionId,
    reading_date: todayStr,
    reading_time: nowTimeStr,
    ppm: lastReading?.ppm ?? (activeTargets ? Math.round((activeTargets.ppm_ideal_min + activeTargets.ppm_ideal_max) / 2) : 1000),
    ph: lastReading?.ph ?? (activeTargets ? Number(((activeTargets.ph_ideal_min + activeTargets.ph_ideal_max) / 2).toFixed(1)) : 6.0),
    temperature_c: lastReading?.temperature_c ?? 26.5,
    humidity_percent: lastReading?.humidity_percent ?? 70,
    water_temp_c: lastReading?.water_temp_c,
    water_level: lastReading?.water_level || 'Normal',
    plant_height_cm: lastReading?.plant_height_cm,
    leaf_count: lastReading?.leaf_count,
    mortality_count: 0,
    action_taken: '',
    notes: '',
  });

  const [errors, setErrors] = useState<DailyReadingValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  // Live copy last reading button handler
  const handleCopyLastReading = () => {
    if (!lastReading) return;
    setFormData((prev) => ({
      ...prev,
      ppm: lastReading.ppm ?? prev.ppm,
      ph: lastReading.ph ?? prev.ph,
      temperature_c: lastReading.temperature_c ?? prev.temperature_c,
      humidity_percent: lastReading.humidity_percent ?? prev.humidity_percent,
      water_temp_c: lastReading.water_temp_c ?? prev.water_temp_c,
      water_level: lastReading.water_level ?? prev.water_level,
    }));
  };

  const handleChange = (field: keyof CreateDailyReadingPayload, value: unknown) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof DailyReadingValidationErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSessionLocked) return;

    const validationErrors = validateDailyReading(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setServerError(null);

    try {
      await onSubmit(formData);
      onClose();
    } catch (err: unknown) {
      setServerError(err instanceof Error ? err.message : 'Gagal menyimpan catatan harian');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Live evaluated diagnostics
  const ppmLevel = evaluateDiagnosticLevel(
    Number(formData.ppm),
    activeTargets?.ppm_ideal_min,
    activeTargets?.ppm_ideal_max,
    activeTargets?.ppm_tol_min,
    activeTargets?.ppm_tol_max
  );

  const phLevel = evaluateDiagnosticLevel(
    Number(formData.ph),
    activeTargets?.ph_ideal_min,
    activeTargets?.ph_ideal_max,
    activeTargets?.ph_tol_min,
    activeTargets?.ph_tol_max
  );

  const tempLevel = evaluateDiagnosticLevel(
    Number(formData.temperature_c),
    activeTargets?.temp_env_ideal_min ?? 20,
    activeTargets?.temp_env_ideal_max ?? 30
  );

  const humidityLevel = evaluateDiagnosticLevel(
    Number(formData.humidity_percent),
    activeTargets?.hum_ideal_min ?? 50,
    activeTargets?.hum_ideal_max ?? 80
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-[#141A28] rounded-xl border border-slate-800 shadow-xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-white text-base">
              Input Data Telemetri Harian
            </h3>
            <p className="text-xs text-slate-400">
              Sesi: <span className="font-medium text-emerald-400">{sessionName}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4 overflow-y-auto flex-1 text-sm">
          {serverError && (
            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2">
              <FiAlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{serverError}</span>
            </div>
          )}

          {isSessionLocked && (
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs">
              Sesi ini berstatus Selesai (Terkunci). Input data baru tidak diizinkan.
            </div>
          )}

          {/* Quick Action: Copy last reading */}
          {lastReading && !isSessionLocked && (
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <FiStar className="w-3.5 h-3.5 text-amber-400" />
                <span>Ada data pembacaan sebelumnya</span>
              </div>
              <button
                type="button"
                onClick={handleCopyLastReading}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700 transition-colors shadow-2xs"
              >
                <FiCopy className="w-3.5 h-3.5 text-slate-400" />
                Salin Data Terakhir
              </button>
            </div>
          )}

          {/* Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Tanggal Pengukuran <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                value={formData.reading_date}
                onChange={(e) => handleChange('reading_date', e.target.value)}
                className={`w-full px-3 py-2 text-sm rounded-lg border ${
                  errors.reading_date ? 'border-rose-500' : 'border-slate-700'
                } bg-slate-900 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500`}
              />
              {errors.reading_date && <p className="text-xs text-rose-500 mt-1">{errors.reading_date}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Waktu Pengukuran
              </label>
              <input
                type="time"
                value={formData.reading_time || ''}
                onChange={(e) => handleChange('reading_time', e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-700 bg-slate-900 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Primary Telemetry Metrics with Live Diagnostic Preview */}
          <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/60 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Parameter Air & Lingkungan
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* PPM Nutrisi */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                    <FiActivity className="w-3.5 h-3.5 text-emerald-400" />
                    Nutrisi (PPM) <span className="text-rose-500">*</span>
                  </label>
                  <MetricDiagnosticBadge
                    level={ppmLevel}
                    value={Number(formData.ppm) || 0}
                    unit="ppm"
                    idealMin={activeTargets?.ppm_ideal_min}
                    idealMax={activeTargets?.ppm_ideal_max}
                  />
                </div>
                <input
                  type="number"
                  min="0"
                  max="5000"
                  value={formData.ppm}
                  onChange={(e) => handleChange('ppm', Number(e.target.value))}
                  className={`w-full px-3 py-2 text-sm rounded-lg border ${
                    errors.ppm ? 'border-rose-500' : 'border-slate-700'
                  } bg-slate-900 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                  placeholder="e.g. 1050"
                />
                {errors.ppm && <p className="text-xs text-rose-500 mt-1">{errors.ppm}</p>}
              </div>

              {/* pH Air */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                    <FiDroplet className="w-3.5 h-3.5 text-blue-400" />
                    pH Air <span className="text-rose-500">*</span>
                  </label>
                  <MetricDiagnosticBadge
                    level={phLevel}
                    value={Number(formData.ph) || 0}
                    idealMin={activeTargets?.ph_ideal_min}
                    idealMax={activeTargets?.ph_ideal_max}
                  />
                </div>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="14"
                  value={formData.ph}
                  onChange={(e) => handleChange('ph', Number(e.target.value))}
                  className={`w-full px-3 py-2 text-sm rounded-lg border ${
                    errors.ph ? 'border-rose-500' : 'border-slate-700'
                  } bg-slate-900 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                  placeholder="e.g. 6.2"
                />
                {errors.ph && <p className="text-xs text-rose-500 mt-1">{errors.ph}</p>}
              </div>

              {/* Suhu Udara (°C) */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                    <FiThermometer className="w-3.5 h-3.5 text-amber-400" />
                    Suhu Udara (°C) <span className="text-rose-500">*</span>
                  </label>
                  <MetricDiagnosticBadge
                    level={tempLevel}
                    value={Number(formData.temperature_c) || 0}
                    unit="°C"
                    idealMin={activeTargets?.temp_env_ideal_min ?? 20}
                    idealMax={activeTargets?.temp_env_ideal_max ?? 30}
                  />
                </div>
                <input
                  type="number"
                  step="0.1"
                  min="-10"
                  max="60"
                  value={formData.temperature_c}
                  onChange={(e) => handleChange('temperature_c', Number(e.target.value))}
                  className={`w-full px-3 py-2 text-sm rounded-lg border ${
                    errors.temperature_c ? 'border-rose-500' : 'border-slate-700'
                  } bg-slate-900 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                  placeholder="e.g. 27.5"
                />
                {errors.temperature_c && <p className="text-xs text-rose-500 mt-1">{errors.temperature_c}</p>}
              </div>

              {/* Kelembapan (%) */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                    <FiWind className="w-3.5 h-3.5 text-cyan-400" />
                    Kelembapan (%) <span className="text-rose-500">*</span>
                  </label>
                  <MetricDiagnosticBadge
                    level={humidityLevel}
                    value={Number(formData.humidity_percent) || 0}
                    unit="%"
                    idealMin={activeTargets?.hum_ideal_min ?? 50}
                    idealMax={activeTargets?.hum_ideal_max ?? 80}
                  />
                </div>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={formData.humidity_percent}
                  onChange={(e) => handleChange('humidity_percent', Number(e.target.value))}
                  className={`w-full px-3 py-2 text-sm rounded-lg border ${
                    errors.humidity_percent ? 'border-rose-500' : 'border-slate-700'
                  } bg-slate-900 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                  placeholder="e.g. 70"
                />
                {errors.humidity_percent && (
                  <p className="text-xs text-rose-500 mt-1">{errors.humidity_percent}</p>
                )}
              </div>
            </div>
          </div>

          {/* Plant Health & Optional Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Tinggi Rata-rata (cm)
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                value={formData.plant_height_cm ?? ''}
                onChange={(e) => handleChange('plant_height_cm', e.target.value ? Number(e.target.value) : undefined)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-700 bg-slate-900 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="e.g. 15.4"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Jumlah Daun Rata-rata
              </label>
              <input
                type="number"
                min="0"
                value={formData.leaf_count ?? ''}
                onChange={(e) => handleChange('leaf_count', e.target.value ? Number(e.target.value) : undefined)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-700 bg-slate-900 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="e.g. 6"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Mortalitas Hari Ini (Lubang)
              </label>
              <input
                type="number"
                min="0"
                value={formData.mortality_count ?? 0}
                onChange={(e) => handleChange('mortality_count', Number(e.target.value))}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-700 bg-slate-900 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="0"
              />
            </div>
          </div>

          {/* Action & Notes */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Tindakan Koreksi / Maintenance
              </label>
              <input
                type="text"
                value={formData.action_taken || ''}
                onChange={(e) => handleChange('action_taken', e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-700 bg-slate-900 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="e.g. Tambah 100ml pekatan Nutrisi A/B, kalibrasi pH Down"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Catatan Tambahan
              </label>
              <textarea
                rows={2}
                value={formData.notes || ''}
                onChange={(e) => handleChange('notes', e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-700 bg-slate-900 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="e.g. Pertumbuhan daun merata, akar bersih keputihan."
              />
            </div>
          </div>

          {/* Footer buttons */}
          <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-300 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting || isSessionLocked}
              className="px-4 py-2 text-sm rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Menyimpan...' : 'Simpan Log Harian'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function DailyReadingFormModal(props: DailyReadingFormModalProps) {
  if (!props.isOpen) return null;
  return (
    <InnerDailyReadingForm
      key={`${props.sessionId}-${props.lastReading?.id || 'new'}`}
      {...props}
    />
  );
}
