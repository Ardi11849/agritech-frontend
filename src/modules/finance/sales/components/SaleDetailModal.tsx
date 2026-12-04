'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { FaTimes, FaFileInvoiceDollar, FaPrint, FaTruck } from 'react-icons/fa';
import { SaleItem } from '../types';
import { PrintPortal } from '@/modules/core/components/print/PrintPortal';
import { companyService } from '@/modules/masters/company/services/company.service';
import {
  CompanyProfile,
  DEFAULT_COMPANY_PROFILE,
} from '@/modules/masters/company/types';
import { SalesPrintDocument, SalesPrintMode } from './SalesPrintDocument';

interface SaleDetailModalProps {
  sale: SaleItem | null;
  onClose: () => void;
}

export const SaleDetailModal: React.FC<SaleDetailModalProps> = ({ sale, onClose }) => {
  const [printMode, setPrintMode] = useState<SalesPrintMode | null>(null);
  const [companyProfile, setCompanyProfile] = useState<CompanyProfile | null>(null);
  const [isPreparingPrint, setIsPreparingPrint] = useState(false);

  const handlePrintMode = useCallback(
    async (mode: SalesPrintMode) => {
      setIsPreparingPrint(true);
      let resolvedCompany = companyProfile;
      if (!resolvedCompany) {
        try {
          const res = await companyService.getCompanyProfile();
          resolvedCompany = res.data || DEFAULT_COMPANY_PROFILE;
        } catch {
          resolvedCompany = DEFAULT_COMPANY_PROFILE;
        }
        setCompanyProfile(resolvedCompany);
      }

      setPrintMode(mode);
      setIsPreparingPrint(false);
    },
    [companyProfile]
  );

  useEffect(() => {
    if (!printMode) return;

    let cancelled = false;
    const onAfterPrint = () => {
      if (!cancelled) {
        setPrintMode(null);
      }
    };

    window.addEventListener('afterprint', onAfterPrint, { once: true });

    const raf1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!cancelled) {
          window.print();
        }
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf1);
      window.removeEventListener('afterprint', onAfterPrint);
    };
  }, [printMode]);

  if (!sale) return null;

  const fulfillmentColor =
    sale.fulfillment_rate_percent >= 90
      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
      : sale.fulfillment_rate_percent >= 70
      ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
      : 'bg-rose-500/10 text-rose-400 border-rose-500/30';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#141A28] border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111827]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <FaFileInvoiceDollar className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">Detail Faktur Penjualan:</h3>
                <span translate="no" className="notranslate font-mono font-bold text-emerald-400 text-sm">
                  {sale.sale_number}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Audit transaksi hasil panen, pemenuhan kuantitas, dan subsidi ongkir
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {/* Metadata Card */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-[#080D1A] border border-slate-800/80 text-xs">
            <div>
              <span className="text-slate-400 block mb-0.5">Tanggal Penjualan:</span>
              <span className="text-slate-200 font-medium">
                {new Date(sale.sale_date).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Pelanggan (Customer):</span>
              <span className="text-slate-200 font-medium">{sale.customer_name || 'Pembeli Langsung'}</span>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Kanal Penjualan:</span>
              <span className="text-slate-200 font-medium">{sale.sales_channel || 'Direct'}</span>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Sesi Tanam:</span>
              <span translate="no" className="notranslate text-emerald-400 font-medium truncate block" title={sale.session_name}>
                {sale.session_name}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Varietas Tanaman:</span>
              <span className="text-slate-200">{sale.plant_name || '-'}</span>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Lokasi Gudang Asal:</span>
              <span className="text-slate-200">{sale.location_name || '-'}</span>
            </div>
          </div>

          {/* Fulfillment Rate Card */}
          <div className="p-3.5 rounded-xl bg-[#080D1A] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <span className="text-slate-400 block font-medium">Tingkat Pemenuhan Pesanan (Fulfillment Rate):</span>
              <div className="text-slate-200 flex items-center gap-2">
                <span>Dipesan: <strong translate="no" className="notranslate text-white">{sale.requested_quantity || sale.quantity} {sale.unit}</strong></span>
                <span>•</span>
                <span>Terkirim: <strong translate="no" className="notranslate text-emerald-400">{sale.quantity} {sale.unit}</strong></span>
              </div>
            </div>
            <div className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold self-start sm:self-auto ${fulfillmentColor}`}>
              <span translate="no" className="notranslate">{sale.fulfillment_rate_percent}% Terpenuhi</span>
            </div>
          </div>

          {/* Financial Breakdown Card */}
          <div className="p-4 rounded-xl bg-[#080D1A] border border-slate-800 space-y-3 text-xs font-mono">
            <h4 className="font-sans font-semibold text-slate-300 uppercase tracking-wider text-[11px]">
              Kalkulasi Pendapatan & Penerimaan Bersih Kas
            </h4>

            <div className="space-y-1.5 text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-400 font-sans">
                  Omzet Kotor ({sale.quantity} {sale.unit} × Rp {sale.price_per_unit?.toLocaleString('id-ID')}):
                </span>
                <span translate="no" className="notranslate">
                  Rp {sale.gross_revenue?.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                </span>
              </div>

              {sale.discount > 0 && (
                <div className="flex justify-between text-rose-400">
                  <span className="font-sans">Potongan Diskon Penjualan:</span>
                  <span translate="no" className="notranslate">
                    -Rp {sale.discount?.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              )}

              <div className="flex justify-between border-t border-slate-800/80 pt-1 font-semibold text-slate-100">
                <span className="font-sans">Total Omzet Penjualan (Revenue):</span>
                <span translate="no" className="notranslate">
                  Rp {sale.total_revenue?.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                </span>
              </div>

              <div className="flex justify-between text-slate-400 text-[11px]">
                <span className="font-sans flex items-center gap-1.5">
                  <FaTruck className="w-3 h-3 text-slate-500" />
                  <span>Ongkos Kirim (Ditanggung {sale.shipping_borne_by}):</span>
                </span>
                <span translate="no" className="notranslate">
                  Rp {sale.shipping_cost?.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                </span>
              </div>

              {sale.seller_shipping_subsidy > 0 && (
                <div className="flex justify-between text-rose-400">
                  <span className="font-sans">Subsidi Ongkir Beban Penjual:</span>
                  <span translate="no" className="notranslate">
                    -Rp {sale.seller_shipping_subsidy?.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              )}

              <div className="flex justify-between border-t border-emerald-500/30 pt-2 text-sm font-bold bg-emerald-500/10 p-2.5 rounded-lg text-emerald-400">
                <span className="font-sans">Penerimaan Kas Bersih (Net Proceeds):</span>
                <span translate="no" className="notranslate">
                  Rp {sale.net_proceeds?.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          {/* Status & Payment Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[#080D1A] border border-slate-800 space-y-1">
              <span className="text-slate-400 block">Status Transaksi Panen:</span>
              <span
                className={`inline-block px-2.5 py-1 rounded-lg text-xs font-semibold ${
                  sale.status === 'Realized'
                    ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                    : 'bg-blue-500/10 text-blue-300 border border-blue-500/30'
                }`}
              >
                {sale.status === 'Realized' ? '✓ Realized (Telah Dikirim / Selesai)' : '⏳ Order (Pesanan Masuk)'}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#080D1A] border border-slate-800 space-y-1">
              <span className="text-slate-400 block">Status Pembayaran:</span>
              <div className="flex items-center gap-2">
                <span
                  className={`inline-block px-2.5 py-1 rounded-lg text-xs font-semibold ${
                    sale.payment_status === 'Lunas'
                      ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                      : 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                  }`}
                >
                  {sale.payment_status === 'Lunas' ? '✓ Lunas' : '⏳ Piutang Dagang'}
                </span>
                {sale.paid_at && (
                  <span className="text-[11px] text-slate-400 font-mono">
                    Lunas: {new Date(sale.paid_at).toLocaleDateString('id-ID')}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Catatan */}
          {sale.notes && (
            <div className="p-3 rounded-xl bg-[#080D1A] border border-slate-800 text-xs">
              <span className="text-slate-400 block mb-1 font-medium">Catatan / Keterangan Penjualan:</span>
              <p className="text-slate-300 leading-relaxed">{sale.notes}</p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-800 bg-[#111827] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <button
              type="button"
              disabled={isPreparingPrint}
              onClick={() => handlePrintMode('invoice')}
              className="min-h-[44px] sm:min-h-0 flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors cursor-pointer shadow-sm shadow-emerald-900/30 disabled:opacity-50"
            >
              <FaPrint className="w-3.5 h-3.5" />
              <span>Cetak Invoice</span>
            </button>
            <button
              type="button"
              disabled={isPreparingPrint}
              onClick={() => handlePrintMode('delivery_note')}
              className="min-h-[44px] sm:min-h-0 flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-sky-300 bg-sky-600/20 hover:bg-sky-600/30 border border-sky-500/30 transition-colors cursor-pointer disabled:opacity-50"
            >
              <FaTruck className="w-3.5 h-3.5" />
              <span>Cetak Surat Jalan</span>
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] sm:min-h-0 px-5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>

      {/* Isolated White-Paper Print Portal (A4 Portrait) */}
      {printMode && (
        <PrintPortal orientation="portrait">
          <SalesPrintDocument
            sale={sale}
            company={companyProfile || DEFAULT_COMPANY_PROFILE}
            mode={printMode}
          />
        </PrintPortal>
      )}
    </div>
  );
};
