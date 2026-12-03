'use client';

import React from 'react';
import Link from 'next/link';
import {
  LuTriangleAlert,
  LuCircleCheck,
  LuFlame,
  LuPackageX,
  LuClock,
  LuArrowRight,
  LuReceipt,
} from 'react-icons/lu';
import { UnreportedSessionItem } from '@/modules/production/daily-readings/types';
import { CriticalStockAlert, ExpiringAllocationAlert, TaxObligationAlert } from '../types';

interface OperationalAlertsProps {
  unreportedSessions: UnreportedSessionItem[];
  criticalStockItems: CriticalStockAlert[];
  expiringAllocations: ExpiringAllocationAlert[];
  taxAlert?: TaxObligationAlert | null;
  isLoading?: boolean;
}

export const OperationalAlerts: React.FC<OperationalAlertsProps> = ({
  unreportedSessions,
  criticalStockItems,
  expiringAllocations,
  taxAlert,
  isLoading = false,
}) => {
  const activeTaxAlert =
    taxAlert &&
    taxAlert.alert_status !== 'EXEMPT' &&
    taxAlert.alert_status !== 'PAID' &&
    taxAlert.estimated_tax_amount > 0
      ? taxAlert
      : null;

  const totalAlerts =
    unreportedSessions.length +
    criticalStockItems.length +
    expiringAllocations.length +
    (activeTaxAlert ? 1 : 0);

  if (isLoading) {
    return (
      <div className="p-6 rounded-2xl border border-slate-800/80 bg-[#141A28] animate-pulse space-y-4">
        <div className="h-6 w-40 rounded bg-slate-800" />
        <div className="space-y-3">
          <div className="h-16 rounded-xl bg-slate-800/60" />
          <div className="h-16 rounded-xl bg-slate-800/60" />
          <div className="h-16 rounded-xl bg-slate-800/60" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 rounded-2xl border border-slate-800/80 bg-[#141A28] flex flex-col justify-between shadow-xl">
      {/* Header Widget */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              totalAlerts > 0
                ? 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
                : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
            }`}
          >
            {totalAlerts > 0 ? (
              <LuTriangleAlert className="w-4 h-4" />
            ) : (
              <LuCircleCheck className="w-4 h-4" />
            )}
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Peringatan Operasional
            </h3>
            <p className="text-xs text-slate-400">
              Sensor harian, ketersediaan stok, & alokasi aset
            </p>
          </div>
        </div>

        {totalAlerts > 0 ? (
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-500/15 text-rose-400 border border-rose-500/30">
            {totalAlerts} Butuh Atensi
          </span>
        ) : (
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
            Prima
          </span>
        )}
      </div>

      {/* Content List */}
      <div className="space-y-3 my-2 flex-grow overflow-y-auto max-h-[320px] pr-1">
        {totalAlerts === 0 ? (
          <div className="p-5 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex items-center gap-3">
            <LuCircleCheck className="w-6 h-6 text-emerald-400 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-emerald-300">
                Seluruh Operasional Kebun Berjalan Prima
              </p>
              <p className="text-xs text-emerald-400/80 mt-0.5">
                Tidak ada keterlambatan lapor sensor, stok gudang aman, dan seluruh alokasi biaya masih mencukupi.
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* 1. Sesi Belum Lapor Hari Ini */}
            {unreportedSessions.map((s) => (
              <div
                key={`unrep-${s.session_id}`}
                className="p-3.5 rounded-xl bg-[#0F1626] border-l-4 border-l-rose-500 border border-slate-800 flex items-center justify-between gap-3 hover:border-slate-700 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <LuFlame className="w-4 h-4 text-rose-400 flex-shrink-0" />
                    <span className="text-xs font-bold text-white truncate notranslate" translate="no">
                      {s.session_name}
                    </span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30 notranslate" translate="no">
                      HST {s.current_hst}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 truncate">
                    {s.location_name || 'Lokasi tidak diketahui'} • Belum input sensor hari ini
                  </p>
                </div>

                <Link
                  href={`/production/daily-readings/${s.session_id}`}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 transition-all flex-shrink-0"
                >
                  <span>Input Sensor</span>
                  <LuArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}

            {/* 2. Stok Gudang Kritis */}
            {criticalStockItems.map((item) => (
              <div
                key={`stock-${item.item_id}`}
                className="p-3.5 rounded-xl bg-[#0F1626] border-l-4 border-l-amber-500 border border-slate-800 flex items-center justify-between gap-3 hover:border-slate-700 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <LuPackageX className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span className="text-xs font-bold text-white truncate notranslate" translate="no">
                      {item.item_name}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded border notranslate ${
                        item.stock_health === 'OUT_OF_STOCK'
                          ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                          : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                      }`}
                      translate="no"
                    >
                      {item.stock_health === 'OUT_OF_STOCK' ? 'HABIS' : 'MENIPIS'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 truncate">
                    Sisa: <span className="font-semibold text-slate-200 notranslate" translate="no">{item.current_stock} {item.default_unit}</span> (Min: <span className="notranslate" translate="no">{item.min_stock} {item.default_unit}</span>)
                  </p>
                </div>

                <Link
                  href="/production/inventory"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 transition-all flex-shrink-0"
                >
                  <span>Buka Gudang</span>
                  <LuArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}

            {/* 3. Alokasi Biaya Shared/Asset Menjelang Habis */}
            {expiringAllocations.map((alloc) => (
              <div
                key={`alloc-${alloc.id}`}
                className="p-3.5 rounded-xl bg-[#0F1626] border-l-4 border-l-blue-500 border border-slate-800 flex items-center justify-between gap-3 hover:border-slate-700 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <LuClock className="w-4 h-4 text-blue-400 flex-shrink-0" />
                    <span className="text-xs font-bold text-white truncate notranslate" translate="no">
                      {alloc.item_name}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded border notranslate ${
                        alloc.remaining_days <= 7
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/30 animate-pulse'
                          : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                      }`}
                      translate="no"
                    >
                      Sisa {alloc.remaining_days} Hari
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 truncate">
                    Alokasi <span className="notranslate" translate="no">{alloc.allocation_type}</span> • Inv: <span className="notranslate" translate="no">{alloc.invoice_number}</span>
                  </p>
                </div>

                <Link
                  href="/finance/purchases"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-400 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 transition-all flex-shrink-0"
                >
                  <span>Cek Pembelian</span>
                  <LuArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}

            {/* 4. Kewajiban Pajak UMKM (PPh Final) */}
            {activeTaxAlert && (
              <div
                className={`p-3.5 rounded-xl bg-[#0F1626] border-l-4 ${
                  activeTaxAlert.alert_status === 'OVERDUE'
                    ? 'border-l-rose-600'
                    : activeTaxAlert.alert_status === 'WARNING_H7'
                    ? 'border-l-amber-500'
                    : 'border-l-emerald-500'
                } border border-slate-800 flex items-center justify-between gap-3 hover:border-slate-700 transition-colors`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <LuReceipt
                      className={`w-4 h-4 flex-shrink-0 ${
                        activeTaxAlert.alert_status === 'OVERDUE'
                          ? 'text-rose-400'
                          : activeTaxAlert.alert_status === 'WARNING_H7'
                          ? 'text-amber-400'
                          : 'text-emerald-400'
                      }`}
                    />
                    <span className="text-xs font-bold text-white truncate notranslate" translate="no">
                      PPh Final UMKM ({activeTaxAlert.tax_rate_percent}%)
                    </span>
                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {activeTaxAlert.taxpayer_type === 'Corporate' ? 'WP Badan' : 'WP OP'}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded border notranslate ${
                        activeTaxAlert.alert_status === 'OVERDUE'
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                          : activeTaxAlert.alert_status === 'WARNING_H7'
                          ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      }`}
                      translate="no"
                    >
                      {activeTaxAlert.alert_status === 'OVERDUE'
                        ? 'LEWAT TEMPO'
                        : `Sisa ${activeTaxAlert.days_remaining} Hari`}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 truncate">
                    Estimasi Pajak:{' '}
                    <span className="font-semibold text-rose-300 notranslate" translate="no">
                      Rp {activeTaxAlert.estimated_tax_amount.toLocaleString('id-ID')}
                    </span>{' '}
                    • Jatuh tempo {activeTaxAlert.deadline_date}
                  </p>
                </div>

                <Link
                  href="/finance/tax"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 transition-all flex-shrink-0"
                >
                  <span>Bayar Pajak</span>
                  <LuArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </>
        )}
      </div>

      {/* Footer Info */}
      <div className="pt-3 border-t border-slate-800/80 text-center">
        <p className="text-[11px] text-slate-500">
          Disinkronisasi secara real-time dari modul Produksi, Inventaris Gudang, & Pengadaan Keuangan.
        </p>
      </div>
    </div>
  );
};
