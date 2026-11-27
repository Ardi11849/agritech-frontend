'use client';

import React, { useState } from 'react';
import { FaCog, FaTimes, FaSave } from 'react-icons/fa';
import { TaxSettings, UpdateTaxSettingsPayload } from '../types';

interface TaxSettingsModalProps {
  isOpen: boolean;
  settings: TaxSettings;
  onClose: () => void;
  onSave: (payload: UpdateTaxSettingsPayload) => Promise<void>;
  isSubmitting: boolean;
}

type TaxSettingsContentProps = Omit<TaxSettingsModalProps, 'isOpen'>;

const TaxSettingsContent: React.FC<TaxSettingsContentProps> = ({
  settings,
  onClose,
  onSave,
  isSubmitting,
}) => {
  const [schemeName, setSchemeName] = useState(settings.scheme_name);
  const [ratePercent, setRatePercent] = useState<number | ''>(settings.rate_percent);
  const [description, setDescription] = useState(settings.description);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!schemeName.trim()) {
      setFormError('Nama skema pajak wajib diisi.');
      return;
    }

    if (ratePercent === '' || ratePercent < 0 || ratePercent > 100) {
      setFormError('Tarif pajak harus berada di antara 0% dan 100%.');
      return;
    }

    const decimalRate = Math.round((Number(ratePercent) / 100) * 10000) / 10000;

    try {
      await onSave({
        scheme_name: schemeName.trim(),
        rate: decimalRate,
        description: description.trim() || undefined,
      });
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : 'Gagal memperbarui konfigurasi pajak');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#141A28] border border-slate-800 rounded-2xl w-full max-w-md flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-[#111827]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <FaCog className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Konfigurasi Tarif Pajak Sistem</h3>
              <p className="text-xs text-slate-400">Pengaturan skema dan persentase pajak operasional</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg cursor-pointer"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {formError && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
              <span>⚠️</span>
              <span>{formError}</span>
            </div>
          )}

          <div>
            <label htmlFor="tax-scheme-name" className="block text-[11px] font-medium text-slate-400 mb-1">
              Nama Skema Perpajakan *:
            </label>
            <input
              id="tax-scheme-name"
              name="schemeName"
              type="text"
              required
              value={schemeName}
              onChange={(e) => setSchemeName(e.target.value)}
              placeholder="PPh Final UMKM (PP 23/2018 & PP 55/2022)"
              className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label htmlFor="tax-rate-percent" className="block text-[11px] font-medium text-slate-400 mb-1">
              Tarif Pajak (%) *:
            </label>
            <div className="relative">
              <input
                id="tax-rate-percent"
                name="ratePercent"
                type="number"
                step="0.01"
                min="0"
                max="100"
                required
                value={ratePercent}
                onChange={(e) => {
                  const val = e.target.value;
                  setRatePercent(val === '' ? '' : parseFloat(val) || 0);
                }}
                placeholder="0.5"
                className="w-full px-3 py-2 pr-8 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-mono">
                %
              </span>
            </div>
            <span className="text-[10px] text-slate-500 mt-1 block">
              Default PPh Final UMKM: 0,5% (pecahan desimal: 0.0050)
            </span>
          </div>

          <div>
            <label htmlFor="tax-description" className="block text-[11px] font-medium text-slate-400 mb-1">
              Keterangan Skema Pajak:
            </label>
            <textarea
              id="tax-description"
              name="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Dasar hukum / ketentuan peredaran bruto omzet tahunan"
              rows={2}
              className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 resize-none"
            />
          </div>

          {/* Footer Submit */}
          <div className="pt-3 border-t border-slate-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-md shadow-emerald-900/30 cursor-pointer disabled:opacity-50"
            >
              <FaSave className="w-3.5 h-3.5" />
              <span>{isSubmitting ? 'Menyimpan...' : 'Simpan Pengaturan'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const TaxSettingsModal: React.FC<TaxSettingsModalProps> = (props) => {
  if (!props.isOpen) return null;
  return (
    <TaxSettingsContent
      key={`tax-settings-${props.settings.modify_at}-${props.settings.rate}`}
      {...props}
    />
  );
};
