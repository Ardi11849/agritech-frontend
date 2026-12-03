'use client';

import React, { useState } from 'react';
import { FaCog, FaTimes, FaSave, FaUser, FaBuilding, FaInfoCircle } from 'react-icons/fa';
import { TaxSettings, TaxpayerType, UpdateTaxSettingsPayload } from '../types';

interface TaxSettingsModalProps {
  isOpen: boolean;
  settings: TaxSettings;
  onClose: () => void;
  onSave: (payload: UpdateTaxSettingsPayload) => Promise<void>;
  isSubmitting: boolean;
}

type TaxSettingsContentProps = Omit<TaxSettingsModalProps, 'isOpen'>;

const DEFAULT_THRESHOLD = 500000000;
const MAX_THRESHOLD = 99999999999999.99;

const TaxSettingsContent: React.FC<TaxSettingsContentProps> = ({
  settings,
  onClose,
  onSave,
  isSubmitting,
}) => {
  const [taxpayerType, setTaxpayerType] = useState<TaxpayerType>(
    settings.taxpayer_type || 'Individual'
  );
  const [taxFreeThreshold, setTaxFreeThreshold] = useState<number | ''>(
    settings.taxpayer_type === 'Corporate'
      ? 0
      : Number(settings.tax_free_threshold) || DEFAULT_THRESHOLD
  );
  const [schemeName, setSchemeName] = useState(settings.scheme_name);
  const [ratePercent, setRatePercent] = useState<number | ''>(settings.rate_percent);
  const [description, setDescription] = useState(settings.description);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSelectTaxpayerType = (nextType: TaxpayerType) => {
    setTaxpayerType(nextType);
    if (nextType === 'Individual') {
      if (taxFreeThreshold === '' || Number(taxFreeThreshold) <= 0) {
        setTaxFreeThreshold(DEFAULT_THRESHOLD);
      }
    }
  };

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

    if (taxpayerType === 'Individual') {
      if (
        taxFreeThreshold === '' ||
        Number(taxFreeThreshold) < 0 ||
        Number(taxFreeThreshold) > MAX_THRESHOLD
      ) {
        setFormError('Batas bebas pajak tahunan harus berada di antara Rp 0 dan Rp 99.999.999.999.999,99.');
        return;
      }
    }

    const decimalRate = Math.round((Number(ratePercent) / 100) * 10000) / 10000;
    const resolvedThreshold =
      taxpayerType === 'Corporate' ? 0 : Math.max(0, Number(taxFreeThreshold) || 0);

    try {
      await onSave({
        scheme_name: schemeName.trim(),
        rate: decimalRate,
        taxpayer_type: taxpayerType,
        tax_free_threshold: resolvedThreshold,
        description: description.trim() || undefined,
      });
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : 'Gagal memperbarui konfigurasi pajak');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#141A28] border border-slate-800 rounded-2xl w-full max-w-lg max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-[#111827] flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <FaCog className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">
                Konfigurasi Tarif &amp; Status Wajib Pajak
              </h3>
              <p className="text-xs text-slate-400">
                Sesuaikan jenis wajib pajak, batas bebas omzet, dan tarif PPh Final UMKM
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="p-1.5 text-slate-400 hover:text-white rounded-lg cursor-pointer"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto">
          {formError && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
              <span>⚠️</span>
              <span>{formError}</span>
            </div>
          )}

          {/* Radio Card Jenis Wajib Pajak */}
          <div className="space-y-2">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Jenis Wajib Pajak (Status Usaha) *:
            </span>

            {/* Opsi 1: Individual */}
            <button
              type="button"
              onClick={() => handleSelectTaxpayerType('Individual')}
              className={`w-full min-h-[56px] text-left p-3.5 rounded-xl border transition-all duration-150 cursor-pointer flex items-start gap-3 ${
                taxpayerType === 'Individual'
                  ? 'bg-emerald-500/10 border-emerald-500/50 ring-1 ring-emerald-500/30'
                  : 'bg-[#080D1A] border-slate-800 hover:border-slate-700'
              }`}
            >
              <span
                className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                  taxpayerType === 'Individual'
                    ? 'border-emerald-400'
                    : 'border-slate-600'
                }`}
              >
                {taxpayerType === 'Individual' && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                )}
              </span>
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center flex-wrap gap-2">
                  <FaUser className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
                  <span className="text-xs font-bold text-white">
                    Wajib Pajak Orang Pribadi (Perorangan / UMKM Pemula)
                  </span>
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    Direkomendasikan
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Bebas PPh Final 0,5% hingga omzet kumulatif{' '}
                  <span translate="no" className="notranslate font-mono text-teal-300">
                    Rp 500 Juta
                  </span>{' '}
                  / tahun sesuai{' '}
                  <span translate="no" className="notranslate">UU 7/2021</span> &amp;{' '}
                  <span translate="no" className="notranslate">PP 55/2022</span>.
                </p>
              </div>
            </button>

            {/* Opsi 2: Corporate */}
            <button
              type="button"
              onClick={() => handleSelectTaxpayerType('Corporate')}
              className={`w-full min-h-[56px] text-left p-3.5 rounded-xl border transition-all duration-150 cursor-pointer flex items-start gap-3 ${
                taxpayerType === 'Corporate'
                  ? 'bg-emerald-500/10 border-emerald-500/50 ring-1 ring-emerald-500/30'
                  : 'bg-[#080D1A] border-slate-800 hover:border-slate-700'
              }`}
            >
              <span
                className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                  taxpayerType === 'Corporate'
                    ? 'border-emerald-400'
                    : 'border-slate-600'
                }`}
              >
                {taxpayerType === 'Corporate' && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                )}
              </span>
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <FaBuilding className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                  <span className="text-xs font-bold text-white">
                    Wajib Pajak Badan Usaha (CV / PT / Koperasi / Firma)
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  PPh Final 0,5% dikenakan langsung sejak Rupiah pertama omzet (tanpa fasilitas batas bebas pajak Rp 500 Juta).
                </p>
              </div>
            </button>
          </div>

          {/* Kondisional Batas Omzet Bebas Pajak */}
          {taxpayerType === 'Individual' ? (
            <div>
              <label
                htmlFor="tax-free-threshold"
                className="block text-[11px] font-medium text-slate-400 mb-1"
              >
                Batas Omzet Bebas Pajak Tahunan (PTKP Omzet - Rp) *:
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-mono">
                  Rp
                </span>
                <input
                  id="tax-free-threshold"
                  name="taxFreeThreshold"
                  type="number"
                  step="1000000"
                  min="0"
                  max={MAX_THRESHOLD}
                  required
                  value={taxFreeThreshold}
                  onChange={(e) => {
                    const val = e.target.value;
                    setTaxFreeThreshold(val === '' ? '' : Math.max(0, parseFloat(val) || 0));
                  }}
                  placeholder="500000000"
                  className="notranslate w-full pl-9 pr-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mt-1 text-[10px]">
                <span className="text-slate-500">
                  Default regulasi UU HPP: Rp 500.000.000 / tahun.
                </span>
                <span translate="no" className="notranslate font-mono text-teal-400">
                  Setara: Rp{' '}
                  {(Number(taxFreeThreshold) || 0).toLocaleString('id-ID', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
              <FaInfoCircle className="w-3.5 h-3.5 text-indigo-400 mt-0.5 flex-shrink-0" />
              <span>
                Fasilitas batas bebas pajak Rp 500 Juta tidak berlaku untuk Badan Usaha (
                <span translate="no" className="notranslate font-mono text-slate-300">Rp 0</span>).
              </span>
            </div>
          )}

          <div className="border-t border-slate-800/80 pt-3 space-y-4">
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
                placeholder="PPh Final UMKM (UU HPP & PP 55/2022)"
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
                  className="notranslate w-full px-3 py-2 pr-8 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-mono">
                  %
                </span>
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block">
                Default PPh Final UMKM:{' '}
                <span translate="no" className="notranslate font-mono">0,5%</span> (pecahan desimal:{' '}
                <span translate="no" className="notranslate font-mono">0.0050</span>)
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
      key={`tax-settings-${props.settings.modify_at}-${props.settings.rate}-${props.settings.taxpayer_type}-${props.settings.tax_free_threshold}`}
      {...props}
    />
  );
};
