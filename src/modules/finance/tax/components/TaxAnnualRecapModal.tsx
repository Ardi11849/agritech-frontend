'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  FaTimes,
  FaTable,
  FaDownload,
  FaPrint,
  FaSync,
  FaUser,
  FaBuilding,
} from 'react-icons/fa';
import { taxService } from '../services/tax.service';
import { TaxAnnualRecapResponse, TaxAnnualMonthRow } from '../types';
import { exportSptAnnualRecapCsv } from '../utils/exportSptCsv';
import { TaxAnnualPrintDocument } from './TaxAnnualPrintDocument';
import { PrintPortal } from '@/modules/core/components/print/PrintPortal';
import { companyService } from '@/modules/masters/company/services/company.service';
import {
  CompanyProfile,
  DEFAULT_COMPANY_PROFILE,
} from '@/modules/masters/company/types';
import { extractErrorMessage } from '@/modules/core/utils/error';
import { triggerGlobalToast } from '@/modules/core/context/ToastContext';

interface TaxAnnualRecapModalProps {
  isOpen: boolean;
  initialYear: number;
  onClose: () => void;
}

const formatIdr = (amount: number): string =>
  `Rp ${(Number(amount) || 0).toLocaleString('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const renderStatusPill = (row: TaxAnnualMonthRow) => {
  if (row.status === 'Paid') {
    return (
      <span
        translate="no"
        className="notranslate inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
      >
        PAID
      </span>
    );
  }
  if (row.is_tax_exempt) {
    return (
      <span
        translate="no"
        className="notranslate inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-teal-500/15 text-teal-300 border border-teal-500/30"
      >
        EXEMPT
      </span>
    );
  }
  if ((Number(row.tax_amount) || 0) <= 0) {
    return (
      <span
        translate="no"
        className="notranslate inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-800 text-slate-400 border border-slate-700"
      >
        NIHIL
      </span>
    );
  }
  return (
    <span
      translate="no"
      className="notranslate inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30"
    >
      UNPAID
    </span>
  );
};

const TaxAnnualRecapContent: React.FC<{
  initialYear: number;
  onClose: () => void;
}> = ({ initialYear, onClose }) => {
  const currentYear = new Date().getFullYear();
  const years = [currentYear - 3, currentYear - 2, currentYear - 1, currentYear, currentYear + 1];

  const [selectedYear, setSelectedYear] = useState<number>(initialYear);
  const [recap, setRecap] = useState<TaxAnnualRecapResponse | null>(null);
  const [company, setCompany] = useState<CompanyProfile>(DEFAULT_COMPANY_PROFILE);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPrinting, setIsPrinting] = useState(false);

  const loadData = useCallback(async (yearToLoad: number) => {
    setIsLoading(true);
    setError(null);
    try {
      const [recapRes, companyRes] = await Promise.allSettled([
        taxService.getAnnualRecap(yearToLoad),
        companyService.getCompanyProfile(),
      ]);

      if (recapRes.status === 'fulfilled' && recapRes.value.data) {
        setRecap(recapRes.value.data);
      } else if (recapRes.status === 'rejected') {
        throw recapRes.reason;
      }

      if (companyRes.status === 'fulfilled' && companyRes.value.data) {
        setCompany(companyRes.value.data);
      }
    } catch (err: unknown) {
      setError(extractErrorMessage(err, 'Gagal memuat rekapitulasi SPT tahunan.'));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    Promise.allSettled([
      taxService.getAnnualRecap(selectedYear),
      companyService.getCompanyProfile(),
    ])
      .then(([recapRes, companyRes]) => {
        if (!isMounted) return;
        if (recapRes.status === 'fulfilled' && recapRes.value.data) {
          setRecap(recapRes.value.data);
          setError(null);
        } else if (recapRes.status === 'rejected') {
          setError(extractErrorMessage(recapRes.reason, 'Gagal memuat rekapitulasi SPT tahunan.'));
        }

        if (companyRes.status === 'fulfilled' && companyRes.value.data) {
          setCompany(companyRes.value.data);
        }
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedYear]);

  useEffect(() => {
    if (!isPrinting) return;

    let cancelled = false;
    const onAfterPrint = () => {
      if (!cancelled) setIsPrinting(false);
    };

    window.addEventListener('afterprint', onAfterPrint, { once: true });

    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!cancelled) window.print();
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('afterprint', onAfterPrint);
    };
  }, [isPrinting]);

  const handleYearChange = (nextYear: number) => {
    setIsLoading(true);
    setSelectedYear(nextYear);
  };

  const handleExportCsv = () => {
    if (!recap) return;
    const filename = exportSptAnnualRecapCsv(recap, company);
    triggerGlobalToast({
      type: 'success',
      message: `File ${filename} berhasil diunduh!`,
    });
  };

  const isIndividual = recap?.taxpayer_type === 'Individual';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#141A28] border border-slate-800 rounded-2xl w-full max-w-6xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between gap-3 bg-[#111827] flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 flex-shrink-0">
              <FaTable className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white">
                Rekapitulasi Peredaran Bruto &amp; PPh Final Tahun Pajak{' '}
                <span translate="no" className="notranslate font-mono text-indigo-300">
                  {selectedYear}
                </span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Lampiran Peredaran Bruto PP 55/2022 siap ekspor untuk pelaporan SPT Tahunan di Coretax DJP
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal rekap SPT"
            className="p-1.5 text-slate-400 hover:text-white rounded-lg cursor-pointer"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {/* Taxpayer Identity & Year Selector Bar */}
          <div className="p-3.5 rounded-xl bg-[#080D1A] border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-200">
                <span className="text-slate-400">Usaha:</span>
                <strong translate="no" className="notranslate text-white">
                  {company.business_name}
                </strong>
                {company.owner_name && (
                  <span translate="no" className="notranslate text-slate-400">
                    ({company.owner_name})
                  </span>
                )}
                {company.npwp && (
                  <>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400">
                      NPWP:{' '}
                      <strong translate="no" className="notranslate font-mono text-slate-200">
                        {company.npwp}
                      </strong>
                    </span>
                  </>
                )}
              </div>
              {recap && (
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-semibold ${
                      isIndividual
                        ? 'bg-teal-500/10 text-teal-300 border-teal-500/30'
                        : 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30'
                    }`}
                  >
                    {isIndividual ? (
                      <FaUser className="w-2.5 h-2.5" />
                    ) : (
                      <FaBuilding className="w-2.5 h-2.5" />
                    )}
                    <span>{isIndividual ? 'WP Orang Pribadi' : 'WP Badan Usaha'}</span>
                  </span>
                  <span>
                    Tarif:{' '}
                    <strong translate="no" className="notranslate font-mono text-slate-200">
                      {Number(recap.tax_rate_percent).toFixed(2)}%
                    </strong>
                  </span>
                  {isIndividual && (
                    <span>
                      • Batas Bebas Pajak:{' '}
                      <strong translate="no" className="notranslate font-mono text-teal-300">
                        {formatIdr(recap.tax_free_threshold)}
                      </strong>
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto">
              <label htmlFor="spt-recap-year" className="text-[11px] font-medium text-slate-400">
                Tahun Pajak:
              </label>
              <select
                id="spt-recap-year"
                value={selectedYear}
                onChange={(e) => handleYearChange(parseInt(e.target.value, 10))}
                className="px-3 py-1.5 rounded-xl border border-slate-700 bg-[#141A28] text-slate-100 text-xs font-mono font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => loadData(selectedYear)}
                disabled={isLoading}
                title="Muat ulang data"
                className="p-2 rounded-xl border border-slate-700 bg-[#141A28] text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-50"
              >
                <FaSync className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {/* Error State */}
          {error && !isLoading && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span>⚠️</span>
                <span>{error}</span>
              </div>
              <button
                type="button"
                onClick={() => loadData(selectedYear)}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold cursor-pointer self-start sm:self-auto"
              >
                Coba Muat Ulang
              </button>
            </div>
          )}

          {/* Summary 3 Cards */}
          {recap && !isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-[#080D1A] border border-slate-800 space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Total Omzet Bruto <span translate="no" className="notranslate">{recap.year}</span>
                </p>
                <p translate="no" className="notranslate text-base font-bold font-mono text-white">
                  {formatIdr(recap.totals.total_gross_revenue)}
                </p>
                <p className="text-[11px] text-slate-500">
                  <span translate="no" className="notranslate font-mono text-slate-300">
                    {recap.totals.total_sales_count}
                  </span>{' '}
                  Transaksi Realized
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#080D1A] border border-slate-800 space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Total <span translate="no" className="notranslate">DPP</span> Kena Pajak
                </p>
                <p translate="no" className="notranslate text-base font-bold font-mono text-amber-300">
                  {formatIdr(recap.totals.total_taxable_revenue)}
                </p>
                <p className="text-[11px] text-slate-500">
                  {isIndividual
                    ? 'Kelebihan omzet di atas batas bebas pajak'
                    : 'Seluruh omzet bruto kena pajak'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#080D1A] border border-slate-800 space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Total PPh Final Terutang
                </p>
                <p translate="no" className="notranslate text-base font-bold font-mono text-emerald-400">
                  {formatIdr(recap.totals.total_tax_payable)}
                </p>
                <p className="text-[11px] text-slate-400">
                  Lunas:{' '}
                  <span translate="no" className="notranslate font-mono text-emerald-300">
                    {formatIdr(recap.totals.total_tax_paid)}
                  </span>{' '}
                  | Sisa:{' '}
                  <span translate="no" className="notranslate font-mono text-rose-300">
                    {formatIdr(recap.totals.total_tax_unpaid)}
                  </span>
                </p>
              </div>
            </div>
          )}

          {/* 12-Month Table */}
          <div className="rounded-xl border border-slate-800 bg-[#080D1A] overflow-hidden">
            {isLoading ? (
              <div className="p-4 space-y-2.5 animate-pulse">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="h-8 rounded-lg bg-slate-800/50" />
                ))}
              </div>
            ) : recap ? (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0F1626] border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
                      <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Masa Pajak</th>
                      <th className="px-3 py-2.5 font-semibold text-center whitespace-nowrap">Jml</th>
                      <th className="px-3 py-2.5 font-semibold text-right whitespace-nowrap">Omzet Bruto</th>
                      <th className="px-3 py-2.5 font-semibold text-right whitespace-nowrap">Akumulasi YTD</th>
                      <th className="px-3 py-2.5 font-semibold text-right whitespace-nowrap">DPP Kena Pajak</th>
                      <th className="px-3 py-2.5 font-semibold text-right whitespace-nowrap">PPh Final</th>
                      <th className="px-3 py-2.5 font-semibold text-center whitespace-nowrap">Status</th>
                      <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Kode NTPN / Billing</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {recap.months.map((row) => (
                      <tr
                        key={row.month}
                        className="hover:bg-slate-800/30 transition-colors"
                      >
                        <td className="px-3 py-2 font-medium text-slate-200 whitespace-nowrap">
                          {row.month_name}
                        </td>
                        <td translate="no" className="notranslate px-3 py-2 text-center font-mono text-slate-300">
                          {row.realized_sales_count}
                        </td>
                        <td translate="no" className="notranslate px-3 py-2 text-right font-mono text-slate-200 whitespace-nowrap">
                          {formatIdr(row.gross_revenue)}
                        </td>
                        <td translate="no" className="notranslate px-3 py-2 text-right font-mono text-slate-400 whitespace-nowrap">
                          {formatIdr(row.cumulative_ytd_revenue)}
                        </td>
                        <td translate="no" className="notranslate px-3 py-2 text-right font-mono text-amber-300 whitespace-nowrap">
                          {formatIdr(row.taxable_revenue)}
                        </td>
                        <td translate="no" className="notranslate px-3 py-2 text-right font-mono font-semibold text-white whitespace-nowrap">
                          {formatIdr(row.tax_amount)}
                        </td>
                        <td className="px-3 py-2 text-center whitespace-nowrap">
                          {renderStatusPill(row)}
                        </td>
                        <td translate="no" className="notranslate px-3 py-2 font-mono text-[11px] text-slate-400 whitespace-nowrap">
                          {row.billing_code || '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-[#111827] border-t-2 border-slate-700 font-bold text-white">
                      <td className="px-3 py-3 whitespace-nowrap">
                        TOTAL <span translate="no" className="notranslate">{recap.year}</span>
                      </td>
                      <td translate="no" className="notranslate px-3 py-3 text-center font-mono">
                        {recap.totals.total_sales_count}
                      </td>
                      <td translate="no" className="notranslate px-3 py-3 text-right font-mono whitespace-nowrap">
                        {formatIdr(recap.totals.total_gross_revenue)}
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-slate-500">—</td>
                      <td translate="no" className="notranslate px-3 py-3 text-right font-mono text-amber-300 whitespace-nowrap">
                        {formatIdr(recap.totals.total_taxable_revenue)}
                      </td>
                      <td translate="no" className="notranslate px-3 py-3 text-right font-mono text-emerald-400 whitespace-nowrap">
                        {formatIdr(recap.totals.total_tax_payable)}
                      </td>
                      <td colSpan={2} className="px-3 py-3 text-[11px] text-slate-300 whitespace-nowrap">
                        Lunas:{' '}
                        <span translate="no" className="notranslate font-mono text-emerald-300">
                          {formatIdr(recap.totals.total_tax_paid)}
                        </span>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            ) : null}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-800 bg-[#111827] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-2.5 flex-shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] sm:min-h-0 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
          >
            Tutup
          </button>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <button
              type="button"
              disabled={isLoading || !recap}
              onClick={handleExportCsv}
              className="min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 transition-colors cursor-pointer disabled:opacity-50"
            >
              <FaDownload className="w-3.5 h-3.5" />
              <span>Export CSV (Excel / SPT)</span>
            </button>

            <button
              type="button"
              disabled={isLoading || !recap}
              onClick={() => setIsPrinting(true)}
              className="min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-900/30 transition-colors cursor-pointer disabled:opacity-50"
            >
              <FaPrint className="w-3.5 h-3.5" />
              <span>Cetak / Simpan PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Isolated White-Paper Print Portal (A4 Landscape) */}
      {isPrinting && recap && (
        <PrintPortal orientation="landscape">
          <TaxAnnualPrintDocument recap={recap} company={company} />
        </PrintPortal>
      )}
    </div>
  );
};

export const TaxAnnualRecapModal: React.FC<TaxAnnualRecapModalProps> = ({
  isOpen,
  initialYear,
  onClose,
}) => {
  if (!isOpen) return null;
  return (
    <TaxAnnualRecapContent
      key={`spt-recap-${initialYear}`}
      initialYear={initialYear}
      onClose={onClose}
    />
  );
};
