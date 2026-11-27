'use client';

import React, { useState, useMemo } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import {
  InventoryItem,
  CreateMovementPayload,
} from '../types';
import { validateMovementForm, MovementFormErrors } from '../validations/inventory.validation';
import { extractErrorMessage, formatDecimal } from '@/modules/core/utils';
import {
  FaBoxes,
  FaArrowDown,
  FaArrowUp,
  FaUndoAlt,
  FaExchangeAlt,
  FaExclamationTriangle,
} from 'react-icons/fa';

export interface MovementFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateMovementPayload) => Promise<void>;
  items: InventoryItem[];
  preselectedItemId?: string | null;
  suppliers?: Array<{ id: string; name: string }>;
  installations?: Array<{ id: string; name: string }>;
  customers?: Array<{ id: string; name: string }>;
  isLoading?: boolean;
}

interface MovementFormContentProps {
  items: InventoryItem[];
  preselectedItemId?: string | null;
  suppliers: Array<{ id: string; name: string }>;
  installations: Array<{ id: string; name: string }>;
  customers: Array<{ id: string; name: string }>;
  onSubmit: (payload: CreateMovementPayload) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const MovementFormContent = ({
  items,
  preselectedItemId,
  suppliers,
  installations,
  customers,
  onSubmit,
  onClose,
  isLoading = false,
}: MovementFormContentProps) => {
  const [movementType, setMovementType] = useState<
    'STOCK_IN' | 'STOCK_OUT' | 'RETURN_IN' | 'RETURN_OUT'
  >('STOCK_IN');

  const [itemId, setItemId] = useState<string>(
    preselectedItemId || (items.length > 0 ? items[0].id : '')
  );

  const [quantity, setQuantity] = useState<string>('');
  const [unitCost, setUnitCost] = useState<string>('');
  const [supplierId, setSupplierId] = useState<string>('');
  const [outTargetType, setOutTargetType] = useState<'installation' | 'customer'>('installation');
  const [installationId, setInstallationId] = useState<string>('');
  const [customerId, setCustomerId] = useState<string>('');
  const [referenceNo, setReferenceNo] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [errors, setErrors] = useState<MovementFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Selected item object
  const selectedItem = useMemo(() => {
    return items.find((i) => i.id === itemId) || null;
  }, [items, itemId]);

  const availableStock = selectedItem ? Number(selectedItem.current_stock) : 0;
  const numQuantity = Number(quantity) || 0;

  // Kalkulasi Saldo Sesudah Mutasi
  const projectedBalance = useMemo(() => {
    if (!selectedItem) return 0;
    if (movementType === 'STOCK_IN' || movementType === 'RETURN_IN') {
      return availableStock + numQuantity;
    } else {
      return Math.max(0, availableStock - numQuantity);
    }
  }, [selectedItem, availableStock, movementType, numQuantity]);

  const isOverdraft =
    (movementType === 'STOCK_OUT' || movementType === 'RETURN_OUT') &&
    numQuantity > availableStock;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const payload: CreateMovementPayload = {
      item_id: itemId,
      movement_type: movementType,
      quantity: numQuantity,
      unit_cost: movementType === 'STOCK_IN' && unitCost.trim() ? Number(unitCost) : 0,
      supplier_id:
        movementType === 'STOCK_IN' || movementType === 'RETURN_OUT'
          ? supplierId || null
          : null,
      installation_id:
        (movementType === 'STOCK_OUT' || movementType === 'RETURN_IN') &&
        outTargetType === 'installation'
          ? installationId || null
          : null,
      customer_id:
        (movementType === 'STOCK_OUT' || movementType === 'RETURN_IN') &&
        outTargetType === 'customer'
          ? customerId || null
          : null,
      reference_no: referenceNo.trim(),
      notes: notes.trim(),
    };

    const validationErrors = validateMovementForm(payload, availableStock);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await onSubmit(payload);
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

      {/* Segmented Control 4 Tipe Mutasi */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1.5">
          Tipe Pergerakan Mutasi Stok <span className="text-rose-400">*</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => {
              setMovementType('STOCK_IN');
              setErrors({});
            }}
            className={`px-3 py-2 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              movementType === 'STOCK_IN'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm shadow-emerald-500/20'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <FaArrowDown className="w-3 h-3 text-emerald-400" />
            <span>Masuk (IN)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMovementType('STOCK_OUT');
              setErrors({});
            }}
            className={`px-3 py-2 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              movementType === 'STOCK_OUT'
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <FaArrowUp className="w-3 h-3 text-cyan-400" />
            <span>Keluar (OUT)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMovementType('RETURN_IN');
              setErrors({});
            }}
            className={`px-3 py-2 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              movementType === 'RETURN_IN'
                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40 shadow-sm shadow-amber-500/20'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <FaUndoAlt className="w-3 h-3 text-amber-400" />
            <span>Retur Masuk</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMovementType('RETURN_OUT');
              setErrors({});
            }}
            className={`px-3 py-2 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              movementType === 'RETURN_OUT'
                ? 'bg-purple-500/20 text-purple-400 border border-purple-500/40 shadow-sm shadow-purple-500/20'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <FaExchangeAlt className="w-3 h-3 text-purple-400" />
            <span>Retur Keluar</span>
          </button>
        </div>
      </div>

      {/* Pilih Barang */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Barang yang Dimutasi <span className="text-rose-400">*</span>
        </label>
        <select
          value={itemId}
          onChange={(e) => {
            setItemId(e.target.value);
            if (errors.item_id) setErrors((prev) => ({ ...prev, item_id: undefined }));
          }}
          className={`w-full px-3 py-2 text-xs bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
            errors.item_id
              ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
              : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
          }`}
          disabled={isLoading}
        >
          {items.length === 0 ? (
            <option value="" disabled>Belum ada barang terdaftar di katalog</option>
          ) : (
            items.map((it) => (
              <option key={it.id} value={it.id}>
                {it.name} • (Saldo: {formatDecimal(it.current_stock)} {it.default_unit})
              </option>
            ))
          )}
        </select>
        {errors.item_id && <p className="text-[11px] text-rose-400 mt-1">{errors.item_id}</p>}
      </div>

      {/* Info Status Saldo Terpilih */}
      {selectedItem && (
        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
          <div>
            <span className="text-slate-400">Saldo Stok Saat Ini:</span>
            <div className="text-sm font-bold text-white font-mono mt-0.5">
              {formatDecimal(selectedItem.current_stock)} {selectedItem.default_unit}
            </div>
          </div>
          <div className="text-right">
            <span className="text-slate-400">Ambang Min. Stok:</span>
            <div className="text-sm font-semibold text-slate-300 font-mono mt-0.5">
              {formatDecimal(selectedItem.min_stock_level)} {selectedItem.default_unit}
            </div>
          </div>
        </div>
      )}

      {/* Pilihan Pihak Terkait (Relasi Kondisional) */}
      {(movementType === 'STOCK_IN' || movementType === 'RETURN_OUT') && (
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Rekanan Pemasok (Supplier)
          </label>
          <select
            value={supplierId}
            onChange={(e) => setSupplierId(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
            disabled={isLoading}
          >
            <option value="">Pilih Pemasok (Opsional / Pengadaan Sendiri)</option>
            {suppliers.map((sup) => (
              <option key={sup.id} value={sup.id}>
                {sup.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {(movementType === 'STOCK_OUT' || movementType === 'RETURN_IN') && (
        <div className="space-y-2">
          <div className="flex items-center gap-4 text-xs">
            <span className="text-slate-400">Tujuan / Sumber Mutasi:</span>
            <label className="flex items-center gap-1.5 cursor-pointer text-slate-300">
              <input
                type="radio"
                name="out_target_type"
                checked={outTargetType === 'installation'}
                onChange={() => setOutTargetType('installation')}
                className="text-emerald-500"
              />
              <span>Unit Instalasi Kebun</span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer text-slate-300">
              <input
                type="radio"
                name="out_target_type"
                checked={outTargetType === 'customer'}
                onChange={() => setOutTargetType('customer')}
                className="text-emerald-500"
              />
              <span>Mitra Pelanggan</span>
            </label>
          </div>

          {outTargetType === 'installation' ? (
            <select
              value={installationId}
              onChange={(e) => setInstallationId(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
              disabled={isLoading}
            >
              <option value="">Pilih Unit Instalasi Kebun</option>
              {installations.map((ins) => (
                <option key={ins.id} value={ins.id}>
                  {ins.name}
                </option>
              ))}
            </select>
          ) : (
            <select
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
              disabled={isLoading}
            >
              <option value="">Pilih Mitra Pelanggan</option>
              {customers.map((cus) => (
                <option key={cus.id} value={cus.id}>
                  {cus.name}
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      {/* Kuantitas & Harga Beli */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Kuantitas Mutasi */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Kuantitas Mutasi ({selectedItem?.default_unit || 'Satuan'}) <span className="text-rose-400">*</span>
          </label>
          <input
            type="number"
            step="0.01"
            min="0.01"
            value={quantity}
            onChange={(e) => {
              setQuantity(e.target.value);
              if (errors.quantity) setErrors((prev) => ({ ...prev, quantity: undefined }));
            }}
            placeholder="0.00"
            className={`w-full px-3 py-2 text-xs font-mono bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
              errors.quantity || isOverdraft
                ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
                : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
            }`}
            disabled={isLoading}
          />
          {errors.quantity && <p className="text-[11px] text-rose-400 mt-1">{errors.quantity}</p>}
          {isOverdraft && (
            <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
              <FaExclamationTriangle className="w-3 h-3 flex-shrink-0" />
              <span>Kuantitas melebihi stok yang tersedia ({formatDecimal(availableStock)})</span>
            </p>
          )}
        </div>

        {/* Harga Beli Satuan (Khusus STOCK_IN) */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            {movementType === 'STOCK_IN' ? (
              <>
                Harga Beli Satuan (Rp) <span className="text-slate-500">(Opsional)</span>
              </>
            ) : (
              'Harga Pokok Satuan (HPP)'
            )}
          </label>
          {movementType === 'STOCK_IN' ? (
            <input
              type="number"
              step="100"
              min="0"
              value={unitCost}
              onChange={(e) => {
                setUnitCost(e.target.value);
                if (errors.unit_cost) setErrors((prev) => ({ ...prev, unit_cost: undefined }));
              }}
              placeholder="Contoh: 25000"
              className={`w-full px-3 py-2 text-xs font-mono bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
                errors.unit_cost
                  ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
                  : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
              }`}
              disabled={isLoading}
            />
          ) : (
            <div className="w-full px-3 py-2 text-xs font-mono bg-slate-900/60 border border-slate-800/80 rounded-lg text-slate-400">
              Rp {formatDecimal(selectedItem?.average_unit_cost || 0)} / {selectedItem?.default_unit || 'SATUAN'}
            </div>
          )}
          {errors.unit_cost && <p className="text-[11px] text-rose-400 mt-1">{errors.unit_cost}</p>}
        </div>
      </div>

      {/* Saldo Sesudah Mutasi Preview */}
      {selectedItem && numQuantity > 0 && (
        <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/60 flex items-center justify-between text-xs">
          <span className="text-slate-300">Estimasi Saldo Akhir Setelah Mutasi:</span>
          <span
            className={`font-mono font-bold ${
              isOverdraft
                ? 'text-rose-400'
                : projectedBalance <= Number(selectedItem.min_stock_level)
                ? 'text-amber-400'
                : 'text-emerald-400'
            }`}
          >
            {formatDecimal(projectedBalance)} {selectedItem.default_unit}
          </span>
        </div>
      )}

      {/* No Referensi & Catatan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Nomor Referensi Dokumen / PO / DO
          </label>
          <input
            type="text"
            value={referenceNo}
            onChange={(e) => setReferenceNo(e.target.value)}
            placeholder="Contoh: PO-2026/1101 atau SPK-042"
            className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Catatan / Keperluan Mutasi
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Keterangan singkat mutasi..."
            className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
            disabled={isLoading}
          />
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
          disabled={isLoading || isOverdraft}
          className="px-4 py-2 text-xs font-medium rounded-lg text-white bg-emerald-600 hover:bg-emerald-500 focus:ring-2 focus:ring-emerald-500/50 transition-colors disabled:opacity-50 flex items-center gap-2 cursor-pointer"
        >
          {isLoading ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Memproses Mutasi...</span>
            </>
          ) : (
            <span>Simpan Mutasi Stok</span>
          )}
        </button>
      </div>
    </form>
  );
};

export const MovementFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  items,
  preselectedItemId,
  suppliers = [],
  installations = [],
  customers = [],
  isLoading = false,
}: MovementFormModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Catat Mutasi Pergerakan Stok Gudang"
      size="lg"
    >
      <div className="flex items-center gap-3 p-3 mb-4 rounded-xl bg-slate-800/40 border border-slate-800 text-xs text-slate-400">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-400">
          <FaBoxes className="w-4 h-4" />
        </div>
        <div>
          <span className="font-medium text-slate-200">
            Transaksi Buku Besar Mutasi Gudang
          </span>
          <p className="text-[11px] text-slate-500">
            Setiap mutasi dicatat secara atomik dan memperbarui saldo fisik serta moving average cost secara instan.
          </p>
        </div>
      </div>

      <MovementFormContent
        key={`${preselectedItemId || 'new'}-${isOpen}`}
        items={items}
        preselectedItemId={preselectedItemId}
        suppliers={suppliers}
        installations={installations}
        customers={customers}
        onSubmit={onSubmit}
        onClose={onClose}
        isLoading={isLoading}
      />
    </Modal>
  );
};
