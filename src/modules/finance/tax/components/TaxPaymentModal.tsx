'use client';

import React, { useState } from 'react';
import { FaTimes, FaCheck, FaReceipt } from 'react-icons/fa';
import { PayTaxPayload, TaxCurrentPeriod } from '../types';

interface TaxPaymentModalProps {
  isOpen: boolean;
  currentPeriod: TaxCurrentPeriod;
  onClose: () => void;
  onConfirm: (payload: PayTaxPayload) => Promise<void>;
  isSubmitting: boolean;
}

type TaxPaymentContentProps = Omit<TaxPaymentModalProps, 'isOpen'>;

const TaxPaymentContent: React.FC<TaxPaymentContentProps> = ({
  currentPeriod,
  onClose,
  onConfirm,
  isSubmitting,
}) => {
  const [billingCode, setBillingCode] = useState(currentPeriod.billing_code || '');
  const [paymentDate, setPaymentDate] = useState(
    currentPeriod.payment_date
      ? new Date(currentPeriod.payment_date).toISOString().split('T')[0]
      : new Date().toISOString().split('T')[0]
  );
  const [notes, setNotes] = useState(currentPeriod.notes || '');
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!billingCode.trim()) {
      setFormError('Kode billing / NTPN penyetoran pajak wajib diisi.');
      return;
    }

    try {
      await onConfirm({
        period_month: currentPeriod.period_month,
        period_year: currentPeriod.period_year,
        billing_code: billingCode.trim(),
        payment_date: paymentDate ? new Date(paymentDate).toISOString() : undefined,
        notes: notes.trim() || undefined,
      });
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : 'Gagal mencatat pelunasan pajak');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#141A28] border border-slate-800 rounded-2xl w-full max-w-md flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-[#111827]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <FaReceipt className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Catat Pelunasan Pajak Bulanan</h3>
              <p className="text-xs text-slate-400">
                Masa Pajak: Bulan {currentPeriod.period_month} / {currentPeriod.period_year}
              </p>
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

          {/* Tagihan Summary */}
          <div className="p-3.5 rounded-xl bg-[#080D1A] border border-slate-800 space-y-1.5 text-xs font-mono">
            <div className="flex justify-between text-slate-400 font-sans">
              <span>Omzet Bruto Periode:</span>
              <span translate="no" className="notranslate font-semibold text-slate-200 font-mono">
                Rp {currentPeriod.total_revenue.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
              </span>
            </div>
            {currentPeriod.taxpayer_type === 'Individual' &&
              currentPeriod.taxable_revenue < currentPeriod.total_revenue && (
                <div className="flex justify-between text-slate-400 font-sans">
                  <span>
                    Dasar Kena Pajak (<span translate="no" className="notranslate">DPP</span>):
                  </span>
                  <span translate="no" className="notranslate font-semibold text-amber-300 font-mono">
                    Rp {currentPeriod.taxable_revenue.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              )}
            <div className="flex justify-between border-t border-slate-800/80 pt-1.5 font-bold text-emerald-400">
              <span className="font-sans">Nominal Pajak ({currentPeriod.tax_rate_percent}%):</span>
              <span translate="no" className="notranslate text-sm">
                Rp {currentPeriod.estimated_tax_amount.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          <div>
            <label htmlFor="tax-billing-code" className="block text-[11px] font-medium text-slate-400 mb-1">
              Kode Billing / NTPN Setor *:
            </label>
            <input
              id="tax-billing-code"
              name="billingCode"
              type="text"
              required
              value={billingCode}
              onChange={(e) => setBillingCode(e.target.value)}
              placeholder="Contoh: NTPN-89123891283912"
              className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
            />
          </div>

          <div>
            <label htmlFor="tax-payment-date" className="block text-[11px] font-medium text-slate-400 mb-1">
              Tanggal Pembayaran:
            </label>
            <input
              id="tax-payment-date"
              name="paymentDate"
              type="date"
              value={paymentDate}
              onChange={(e) => setPaymentDate(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
            />
          </div>

          <div>
            <label htmlFor="tax-notes" className="block text-[11px] font-medium text-slate-400 mb-1">
              Catatan / Saluran Bayar (Opsional):
            </label>
            <textarea
              id="tax-notes"
              name="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Disetor via Bank Persepsi Mandiri / Pos Indonesia / ATM"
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
              <FaCheck className="w-3.5 h-3.5" />
              <span>{isSubmitting ? 'Menyimpan...' : 'Simpan Pelunasan'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const TaxPaymentModal: React.FC<TaxPaymentModalProps> = (props) => {
  if (!props.isOpen) return null;
  return (
    <TaxPaymentContent
      key={`tax-pay-${props.currentPeriod.period_month}-${props.currentPeriod.period_year}`}
      {...props}
    />
  );
};
