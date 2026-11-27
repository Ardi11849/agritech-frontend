'use client';

import React from 'react';
import { useStockCard } from '../hooks/useStockCard';
import { StockHealthBadge } from './StockHealthBadge';
import { StatusBadge } from '@/modules/core/components/ui/StatusBadge';
import { formatDecimal } from '@/modules/core/utils';
import {
  FaTimes,
  FaScroll,
  FaSortAmountDown,
  FaSortAmountUp,
  FaBox,
  FaTag,
} from 'react-icons/fa';
import { MovementType } from '../types';

export interface StockCardDrawerProps {
  itemId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export const StockCardDrawer = ({
  itemId,
  isOpen,
  onClose,
}: StockCardDrawerProps) => {
  const {
    data,
    isLoading,
    errorMessage,
    sortOrder,
    toggleSortOrder,
    movementTypeFilter,
    setMovementTypeFilter,
    loadStockCard,
  } = useStockCard(isOpen ? itemId : null);

  if (!isOpen) return null;

  const item = data?.item;
  const movements = data?.movements || [];

  const getMovementBadge = (type: MovementType) => {
    switch (type) {
      case 'STOCK_IN':
        return <StatusBadge status="success" label="Masuk (IN)" size="sm" />;
      case 'STOCK_OUT':
        return <StatusBadge status="info" label="Keluar (OUT)" size="sm" />;
      case 'RETURN_IN':
        return <StatusBadge status="warning" label="Retur Masuk" size="sm" />;
      case 'RETURN_OUT':
        return <StatusBadge status="neutral" label="Retur Keluar" size="sm" />;
      case 'OPNAME_ADJUSTMENT':
        return <StatusBadge status="warning" label="Stok Opname" size="sm" />;
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl bg-[#0F1626] border-l border-slate-800 shadow-2xl h-full flex flex-col animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-[#141A28] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <FaScroll className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">Buku Besar Kartu Stok</h3>
                {item && <StockHealthBadge status={item.stock_health} interactive={false} />}
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {item ? (
                  <span>
                    {item.name} • <span className="text-slate-300">{item.category_name}</span>
                  </span>
                ) : (
                  'Riwayat mutasi saldo inventori'
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        </div>

        {/* Mini KPI Ringkasan Barang */}
        {item && (
          <div className="p-4 bg-slate-900/80 border-b border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-[#141A28] border border-slate-800">
              <span className="text-[11px] text-slate-400 font-medium">SALDO SAAT INI</span>
              <div className="text-lg font-extrabold text-white font-mono mt-0.5">
                {formatDecimal(item.current_stock)} {item.default_unit}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#141A28] border border-slate-800">
              <span className="text-[11px] text-slate-400 font-medium">AMBANG MIN. STOK</span>
              <div className="text-lg font-bold text-slate-300 font-mono mt-0.5">
                {formatDecimal(item.min_stock_level)} {item.default_unit}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#141A28] border border-slate-800">
              <span className="text-[11px] text-slate-400 font-medium">HARGA POKOK RATA2</span>
              <div className="text-lg font-bold text-emerald-400 font-mono mt-0.5">
                Rp {formatDecimal(item.average_unit_cost)}
              </div>
            </div>
          </div>
        )}

        {/* Filter & Sort Bar */}
        <div className="p-3 border-b border-slate-800 bg-[#141A28]/50 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Filter Tipe:</span>
            <select
              value={movementTypeFilter}
              onChange={(e) => setMovementTypeFilter(e.target.value as MovementType | '')}
              className="px-2.5 py-1 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              <option value="">Semua Pergerakan ({movements.length})</option>
              <option value="STOCK_IN">Masuk (STOCK_IN)</option>
              <option value="STOCK_OUT">Keluar (STOCK_OUT)</option>
              <option value="RETURN_IN">Retur Masuk</option>
              <option value="RETURN_OUT">Retur Keluar</option>
              <option value="OPNAME_ADJUSTMENT">Stok Opname</option>
            </select>
          </div>

          <button
            type="button"
            onClick={toggleSortOrder}
            className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Ubah urutan tanggal transaksi"
          >
            {sortOrder === 'desc' ? (
              <>
                <FaSortAmountDown className="w-3 h-3 text-emerald-400" />
                <span>Terbaru ke Terlama</span>
              </>
            ) : (
              <>
                <FaSortAmountUp className="w-3 h-3 text-cyan-400" />
                <span>Terlama ke Terbaru</span>
              </>
            )}
          </button>
        </div>

        {/* Content Body: Timeline Ledger Table */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {errorMessage && (
            <div className="p-3 text-xs rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 flex items-center justify-between">
              <span>{errorMessage}</span>
              <button
                type="button"
                onClick={loadStockCard}
                className="underline hover:text-white"
              >
                Coba lagi
              </button>
            </div>
          )}

          {isLoading ? (
            <div className="space-y-3 animate-pulse">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <div className="w-32 h-4 bg-slate-800 rounded" />
                  <div className="w-48 h-3 bg-slate-800/60 rounded" />
                </div>
              ))}
            </div>
          ) : movements.length === 0 ? (
            <div className="text-center py-12 space-y-2 text-slate-500">
              <FaBox className="w-8 h-8 mx-auto opacity-40 text-slate-400" />
              <p className="text-sm font-semibold text-slate-400">Belum Ada Riwayat Mutasi</p>
              <p className="text-xs">Barang ini belum pernah mengalami pergerakan stok di buku besar gudang.</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {movements.map((mov) => {
                const isPositive = mov.delta_quantity > 0;
                const isZero = mov.delta_quantity === 0;

                return (
                  <div
                    key={mov.id}
                    className="p-3.5 rounded-xl bg-[#141A28] border border-slate-800 hover:border-slate-700 transition-colors text-xs space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getMovementBadge(mov.movement_type)}
                        <span className="font-mono text-slate-400">{formatDate(mov.transaction_date)}</span>
                      </div>
                      <div className="text-right">
                        <span
                          className={`font-mono font-bold text-sm ${
                            isZero
                              ? 'text-cyan-400'
                              : isPositive
                              ? 'text-emerald-400'
                              : 'text-rose-400'
                          }`}
                        >
                          {isPositive ? '+' : ''}
                          {formatDecimal(mov.delta_quantity)} {mov.default_unit}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-800/80 text-slate-400 text-[11px]">
                      <div>
                        <span className="text-slate-500">Saldo Berjalan:</span>{' '}
                        <span className="font-mono text-slate-300">
                          {formatDecimal(mov.balance_before)} ➔{' '}
                          <span className="font-bold text-white">{formatDecimal(mov.balance_after)}</span>
                        </span>
                      </div>

                      <div>
                        <span className="text-slate-500">Beban / Valuasi:</span>{' '}
                        <span className="font-mono text-emerald-400">
                          Rp {formatDecimal(mov.total_cost_value)}
                        </span>
                      </div>

                      <div>
                        <span className="text-slate-500">Petugas:</span>{' '}
                        <span className="text-slate-300">{mov.created_by}</span>
                      </div>
                    </div>

                    {/* Referensi / Dokumen / Catatan */}
                    {(mov.supplier_name ||
                      mov.installation_name ||
                      mov.customer_name ||
                      mov.reference_no ||
                      mov.notes) && (
                      <div className="pt-1.5 text-[11px] text-slate-400 bg-slate-900/60 p-2 rounded-lg border border-slate-800/60">
                        {mov.supplier_name && (
                          <div className="flex items-center gap-1.5 text-slate-300">
                            <FaTag className="w-2.5 h-2.5 text-slate-500" />
                            <span>Pemasok: {mov.supplier_name}</span>
                          </div>
                        )}
                        {mov.installation_name && (
                          <div className="flex items-center gap-1.5 text-slate-300">
                            <FaTag className="w-2.5 h-2.5 text-slate-500" />
                            <span>Instalasi: {mov.installation_name}</span>
                          </div>
                        )}
                        {mov.customer_name && (
                          <div className="flex items-center gap-1.5 text-slate-300">
                            <FaTag className="w-2.5 h-2.5 text-slate-500" />
                            <span>Pelanggan: {mov.customer_name}</span>
                          </div>
                        )}
                        {mov.reference_no && (
                          <div className="text-slate-400">Ref: {mov.reference_no}</div>
                        )}
                        {mov.notes && (
                          <div className="text-slate-300 italic mt-0.5">&ldquo;{mov.notes}&rdquo;</div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-3 border-t border-slate-800 bg-[#141A28] flex items-center justify-between text-xs text-slate-400">
          <span>Menampilkan {movements.length} transaksi</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-medium rounded-lg text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
