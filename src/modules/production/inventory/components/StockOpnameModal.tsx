'use client';

import React, { useState, useMemo } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import { InventoryItem, CreateStockOpnamePayload } from '../types';
import {
  validateStockOpnameForm,
  StockOpnameFormErrors,
} from '../validations/inventory.validation';
import { extractErrorMessage, formatDecimal } from '@/modules/core/utils';
import { FaClipboardCheck, FaCheckCircle, FaMinusCircle, FaPlusCircle } from 'react-icons/fa';

export interface StockOpnameModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateStockOpnamePayload) => Promise<void>;
  item?: InventoryItem | null;
  items?: InventoryItem[];
  isLoading?: boolean;
}

interface StockOpnameContentProps {
  item?: InventoryItem | null;
  items?: InventoryItem[];
  onSubmit: (payload: CreateStockOpnamePayload) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const StockOpnameContent = ({
  item,
  items = [],
  onSubmit,
  onClose,
  isLoading = false,
}: StockOpnameContentProps) => {
  const [selectedItemId, setSelectedItemId] = useState<string>(item?.id || '');

  const activeItem = useMemo(() => {
    if (item && item.id === selectedItemId) return item;
    return items.find((i) => i.id === selectedItemId) || item || null;
  }, [item, items, selectedItemId]);

  const systemStock = activeItem ? Number(activeItem.current_stock) : 0;
  const unitCost = activeItem ? Number(activeItem.average_unit_cost) : 0;

  const [actualStock, setActualStock] = useState<string>(
    item ? String(item.current_stock) : '0'
  );
  const [referenceNo, setReferenceNo] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [errors, setErrors] = useState<StockOpnameFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const numActualStock = actualStock.trim() === '' ? 0 : Number(actualStock);
  const delta = numActualStock - systemStock;
  const totalDifferenceCost = Math.abs(delta) * unitCost;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const targetItemId = activeItem ? activeItem.id : (selectedItemId || '');
    const numActual = actualStock.trim() === '' ? NaN : Number(actualStock);

    const payload: Partial<CreateStockOpnamePayload> = {
      item_id: targetItemId,
      actual_physical_stock: isNaN(numActual) ? undefined : numActual,
      reference_no: referenceNo.trim(),
      notes: notes.trim(),
    };

    const validationErrors = validateStockOpnameForm(payload);
    if (!targetItemId) {
      validationErrors.item_id = 'Barang yang diopname wajib dipilih';
    }
    if (actualStock.trim() === '' || isNaN(numActual)) {
      validationErrors.actual_physical_stock = 'Hasil hitung fisik aktual wajib diisi dengan angka valid';
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await onSubmit(payload as CreateStockOpnamePayload);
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

      {/* Pilihan Barang (Jika tidak dipassing dari row table) */}
      {!item && (
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Pilih Barang untuk Stok Opname <span className="text-rose-400">*</span>
          </label>
          <select
            value={selectedItemId}
            onChange={(e) => {
              setSelectedItemId(e.target.value);
              if (errors.item_id) {
                setErrors((prev) => ({ ...prev, item_id: undefined }));
              }
              const found = items.find((i) => i.id === e.target.value);
              if (found) {
                setActualStock(String(found.current_stock));
              } else {
                setActualStock('0');
              }
            }}
            className={`w-full px-3 py-2 text-xs bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
              errors.item_id
                ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
                : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
            }`}
            disabled={isLoading}
          >
            <option value="">-- Pilih Barang Gudang --</option>
            {items.length === 0 ? (
              <option value="" disabled>Belum ada barang di katalog gudang</option>
            ) : (
              items.map((it) => (
                <option key={it.id} value={it.id}>
                  {it.name} • (Stok Sistem: {formatDecimal(it.current_stock)} {it.default_unit})
                </option>
              ))
            )}
          </select>
          {errors.item_id && (
            <p className="text-[11px] text-rose-400 mt-1">{errors.item_id}</p>
          )}
        </div>
      )}

      {/* Info Barang & Saldo Sistem */}
      {activeItem && (
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Nama Barang:</span>
            <span className="font-semibold text-white">{activeItem.name}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Kategori / Satuan:</span>
            <span className="text-slate-300">
              {activeItem.category_name} • <span className="font-mono">{activeItem.default_unit}</span>
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Harga Pokok Rata-rata:</span>
            <span className="font-mono text-emerald-400">
              Rp {formatDecimal(unitCost)} / {activeItem.default_unit}
            </span>
          </div>
          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
            <span className="text-slate-300 font-medium">Stok Sistem Saat Ini:</span>
            <span className="text-base font-bold text-white font-mono">
              {formatDecimal(systemStock)} {activeItem.default_unit}
            </span>
          </div>
        </div>
      )}

      {/* Input Hasil Perhitungan Fisik Aktual */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Hasil Perhitungan Fisik Aktual di Gudang ({activeItem?.default_unit || 'Satuan'}){' '}
          <span className="text-rose-400">*</span>
        </label>
        <input
          type="number"
          step="0.01"
          min="0"
          value={actualStock}
          onChange={(e) => {
            setActualStock(e.target.value);
            if (errors.actual_physical_stock) {
              setErrors((prev) => ({ ...prev, actual_physical_stock: undefined }));
            }
          }}
          placeholder="0.00"
          className={`w-full px-3 py-2 text-sm font-mono font-bold bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
            errors.actual_physical_stock
              ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
              : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
          }`}
          disabled={isLoading}
        />
        {errors.actual_physical_stock && (
          <p className="text-[11px] text-rose-400 mt-1">{errors.actual_physical_stock}</p>
        )}
      </div>

      {/* Live Preview Penyesuaian Selisih (Delta) */}
      {activeItem && (
        <div
          className={`p-3 rounded-xl border text-xs space-y-1 ${
            delta < 0
              ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
              : delta > 0
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'
          }`}
        >
          <div className="flex items-center gap-2 font-semibold">
            {delta < 0 ? (
              <>
                <FaMinusCircle className="w-3.5 h-3.5 text-rose-400" />
                <span>Selisih Kurang (Defisit Stok): {formatDecimal(delta)} {activeItem.default_unit}</span>
              </>
            ) : delta > 0 ? (
              <>
                <FaPlusCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>Selisih Lebih (Surplus Stok): +{formatDecimal(delta)} {activeItem.default_unit}</span>
              </>
            ) : (
              <>
                <FaCheckCircle className="w-3.5 h-3.5 text-cyan-400" />
                <span>Stok Fisik Cocok dengan Sistem (Δ = 0.00 {activeItem.default_unit})</span>
              </>
            )}
          </div>
          <div className="text-[11px] opacity-90">
            Nilai Valuasi Selisih: <span className="font-mono font-bold">Rp {formatDecimal(totalDifferenceCost)}</span> •
            Saldo Akhir Terkunci: <span className="font-mono font-bold">{formatDecimal(numActualStock)} {activeItem.default_unit}</span>
          </div>
        </div>
      )}

      {/* No Referensi & Catatan */}
      <div className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Nomor Berita Acara / Referensi Opname
          </label>
          <input
            type="text"
            value={referenceNo}
            onChange={(e) => setReferenceNo(e.target.value)}
            placeholder="Contoh: BA-OPNAME-2026/1122"
            className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Alasan / Catatan Berita Acara Opname <span className="text-rose-400">*</span>
          </label>
          <textarea
            value={notes}
            onChange={(e) => {
              setNotes(e.target.value);
              if (errors.notes) setErrors((prev) => ({ ...prev, notes: undefined }));
            }}
            rows={2}
            placeholder="Contoh: Hasil hitung akhir bulan, penyusutan wajar atau kebocoran kecil..."
            className={`w-full px-3 py-2 text-xs bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
              errors.notes
                ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
                : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
            }`}
            disabled={isLoading}
          />
          {errors.notes && <p className="text-[11px] text-rose-400 mt-1">{errors.notes}</p>}
        </div>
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
          disabled={isLoading}
          className="px-4 py-2 text-xs font-medium rounded-lg text-white bg-emerald-600 hover:bg-emerald-500 focus:ring-2 focus:ring-emerald-500/50 transition-colors disabled:opacity-50 flex items-center gap-2 cursor-pointer"
        >
          {isLoading ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Merekonsiliasi Opname...</span>
            </>
          ) : (
            <span>Konfirmasi Stok Opname</span>
          )}
        </button>
      </div>
    </form>
  );
};

export const StockOpnameModal = ({
  isOpen,
  onClose,
  onSubmit,
  item,
  items,
  isLoading = false,
}: StockOpnameModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Rekonsiliasi Stok Opname Fisik Gudang"
      size="md"
    >
      <div className="flex items-center gap-3 p-3 mb-4 rounded-xl bg-slate-800/40 border border-slate-800 text-xs text-slate-400">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-400">
          <FaClipboardCheck className="w-4 h-4" />
        </div>
        <div>
          <span className="font-medium text-slate-200">
            Penyesuaian Fisik vs Sistem
          </span>
          <p className="text-[11px] text-slate-500">
            Sistem secara transparan mencatat mutasi penyesuaian (delta) agar saldo buku besar tetap seimbang.
          </p>
        </div>
      </div>

      <StockOpnameContent
        key={`${item?.id || 'opname'}-${isOpen}`}
        item={item}
        items={items}
        onSubmit={onSubmit}
        onClose={onClose}
        isLoading={isLoading}
      />
    </Modal>
  );
};
