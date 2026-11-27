import React, { useState } from 'react';
import { FaTimes, FaPlus, FaSave, FaReceipt } from 'react-icons/fa';
import {
  DropdownLocation,
  DropdownSupplier,
  DropdownItem,
  DropdownSession,
} from '../hooks/usePurchases';
import { CreatePurchasePayload, CreatePurchaseItemPayload } from '../types';
import { PurchaseItemRow, FormItemRowState } from './PurchaseItemRow';
import { CostDistributionPreview } from './CostDistributionPreview';

interface PurchaseFormModalProps {
  isOpen: boolean;
  locations: DropdownLocation[];
  suppliers: DropdownSupplier[];
  items: DropdownItem[];
  sessions: DropdownSession[];
  onClose: () => void;
  onSave: (payload: CreatePurchasePayload) => Promise<void>;
  isSubmitting: boolean;
}

type PurchaseFormContentProps = Omit<PurchaseFormModalProps, 'isOpen'>;

const INITIAL_ROW: FormItemRowState = {
  item_id: '',
  item_name: '',
  category: 'Umum',
  unit: 'KG',
  quantity: 1,
  price_per_unit: 0,
  allocation_type: 'Direct',
  session_id: '',
  allocation_days: 365,
};

const PurchaseFormContent: React.FC<PurchaseFormContentProps> = ({
  locations,
  suppliers,
  items,
  sessions,
  onClose,
  onSave,
  isSubmitting,
}) => {
  const [transactionDate, setTransactionDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [locationId, setLocationId] = useState<string>(locations[0]?.id || '');
  const [supplierId, setSupplierId] = useState<string>('');
  const [supplierName, setSupplierName] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [globalDiscount, setGlobalDiscount] = useState<number>(0);
  const [globalShipping, setGlobalShipping] = useState<number>(0);
  const [rows, setRows] = useState<FormItemRowState[]>([INITIAL_ROW]);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSupplierChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSupplierId(val);
    const sup = suppliers.find((s) => s.id === val);
    if (sup) {
      setSupplierName(sup.name);
    } else {
      setSupplierName('');
    }
  };

  const handleAddRow = () => {
    if (rows.length >= 100) return;
    setRows((prev) => [
      ...prev,
      {
        item_id: '',
        item_name: '',
        category: 'Umum',
        unit: 'KG',
        quantity: 1,
        price_per_unit: 0,
        allocation_type: 'Direct',
        session_id: '',
        allocation_days: 365,
      },
    ]);
  };

  const handleRemoveRow = (index: number) => {
    if (rows.length <= 1) return;
    setRows((prev) => prev.filter((_, i) => i !== index));
  };

  const handleRowChange = (index: number, updated: Partial<FormItemRowState>) => {
    setRows((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], ...updated };
      return copy;
    });
  };

  const subtotalHeader = rows.reduce(
    (sum, r) => sum + (r.quantity || 0) * (r.price_per_unit || 0),
    0
  );
  const totalAmount = Math.max(0, subtotalHeader - (globalDiscount || 0) + (globalShipping || 0));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!locationId) {
      setFormError('Lokasi kebun tujuan pengadaan wajib dipilih.');
      return;
    }

    if (rows.length === 0) {
      setFormError('Nota wajib memiliki minimal 1 baris barang.');
      return;
    }

    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (!r.item_name.trim()) {
        setFormError(`Baris #${i + 1}: Nama barang wajib diisi.`);
        return;
      }
      if (!r.quantity || r.quantity <= 0) {
        setFormError(`Baris #${i + 1}: Kuantitas barang harus lebih dari 0.`);
        return;
      }
      if (!r.unit.trim()) {
        setFormError(`Baris #${i + 1}: Satuan barang wajib diisi.`);
        return;
      }
      if (r.price_per_unit < 0) {
        setFormError(`Baris #${i + 1}: Harga satuan tidak boleh negatif.`);
        return;
      }
      if (r.allocation_type === 'Direct' && !r.session_id) {
        setFormError(
          `Baris #${i + 1}: Tipe alokasi Direct wajib menautkan sesi tanam aktif.`
        );
        return;
      }
      if (
        r.allocation_type !== 'Direct' &&
        (!r.allocation_days || r.allocation_days < 1 || r.allocation_days > 3650)
      ) {
        setFormError(
          `Baris #${i + 1}: Durasi alokasi untuk ${r.allocation_type} harus 1 sampai 3650 hari.`
        );
        return;
      }
    }

    if (globalDiscount > subtotalHeader) {
      setFormError('Diskon global tidak boleh melebihi subtotal seluruh item.');
      return;
    }

    const payloadItems: CreatePurchaseItemPayload[] = rows.map((r) => ({
      item_id: r.item_id ? r.item_id : null,
      item_name: r.item_name.trim(),
      category: r.category || 'Umum',
      unit: r.unit.trim(),
      quantity: r.quantity,
      price_per_unit: r.price_per_unit,
      allocation_type: r.allocation_type,
      session_id: r.allocation_type === 'Direct' ? r.session_id : null,
      allocation_days: r.allocation_type !== 'Direct' ? r.allocation_days : undefined,
    }));

    const payload: CreatePurchasePayload = {
      transaction_date: transactionDate,
      supplier_id: supplierId ? supplierId : null,
      supplier_name: supplierName.trim() || undefined,
      location_id: locationId,
      global_discount: globalDiscount || 0,
      global_shipping: globalShipping || 0,
      notes: notes.trim() || undefined,
      items: payloadItems,
    };

    try {
      await onSave(payload);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan nota pembelian';
      setFormError(msg);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#141A28] border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111827]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <FaReceipt className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Buat Nota Pembelian Baru (Multi-Item)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Pengadaan sarana produksi, alokasi HPP ke sesi tanam, dan auto-sync stok gudang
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

        {/* Modal Form Content */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {formError && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
              <span>⚠️</span>
              <span>{formError}</span>
            </div>
          )}

          {/* Section 1: Informasi Nota */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              1. Informasi Nota Pengadaan
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label htmlFor="purchase-date" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Tanggal Transaksi *:
                </label>
                <input
                  id="purchase-date"
                  name="transactionDate"
                  type="date"
                  required
                  value={transactionDate}
                  onChange={(e) => setTransactionDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label htmlFor="purchase-location" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Lokasi Kebun Tujuan *:
                </label>
                <select
                  id="purchase-location"
                  name="locationId"
                  required
                  value={locationId}
                  onChange={(e) => setLocationId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="">-- Pilih Lokasi Kebun --</option>
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="purchase-supplier" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Pemasok / Vendor:
                </label>
                <select
                  id="purchase-supplier"
                  name="supplierId"
                  value={supplierId}
                  onChange={handleSupplierChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="">-- Non-Vendor Terdaftar --</option>
                  {suppliers.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {!supplierId && (
              <div>
                <label htmlFor="purchase-manual-supplier" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Nama Pemasok Manual (Opsional):
                </label>
                <input
                  id="purchase-manual-supplier"
                  name="supplierName"
                  type="text"
                  value={supplierName}
                  onChange={(e) => setSupplierName(e.target.value)}
                  placeholder="Contoh: Toko Tani Makmur Mandiri"
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
            )}

            <div>
              <label htmlFor="purchase-notes" className="block text-[11px] font-medium text-slate-400 mb-1">
                Catatan / Keterangan Nota:
              </label>
              <textarea
                id="purchase-notes"
                name="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Catatan pengadaan, no referensi faktur fisik, dsb."
                rows={2}
                className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 resize-none"
              />
            </div>
          </div>

          {/* Section 2: Daftar Baris Barang */}
          <div className="space-y-3 pt-3 border-t border-slate-800/80">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                2. Daftar Item Pengadaan ({rows.length} Baris)
              </h4>
              <button
                type="button"
                onClick={handleAddRow}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600/30 transition-all cursor-pointer"
              >
                <FaPlus className="w-3 h-3" />
                <span>Tambah Baris Barang</span>
              </button>
            </div>

            <div className="space-y-3">
              {rows.map((row, idx) => (
                <PurchaseItemRow
                  key={idx}
                  index={idx}
                  row={row}
                  items={items}
                  sessions={sessions}
                  canDelete={rows.length > 1}
                  onChange={handleRowChange}
                  onDelete={handleRemoveRow}
                />
              ))}
            </div>
          </div>

          {/* Section 3: Biaya Global Nota & Preview */}
          <div className="space-y-3 pt-3 border-t border-slate-800/80">
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              3. Biaya Global & Penyesuaian Nota
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Subtotal Seluruh Item:
                </label>
                <div className="px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-300 font-mono text-xs font-semibold">
                  Rp {subtotalHeader.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                </div>
              </div>

              <div>
                <label htmlFor="purchase-global-discount" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Diskon Global Nota (Rp):
                </label>
                <input
                  id="purchase-global-discount"
                  name="globalDiscount"
                  type="number"
                  min="0"
                  step="any"
                  value={globalDiscount || ''}
                  onChange={(e) => setGlobalDiscount(Math.max(0, parseFloat(e.target.value) || 0))}
                  placeholder="Rp 0"
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                />
              </div>

              <div>
                <label htmlFor="purchase-global-shipping" className="block text-[11px] font-medium text-slate-400 mb-1">
                  Ongkos Kirim Global (Rp):
                </label>
                <input
                  id="purchase-global-shipping"
                  name="globalShipping"
                  type="number"
                  min="0"
                  step="any"
                  value={globalShipping || ''}
                  onChange={(e) => setGlobalShipping(Math.max(0, parseFloat(e.target.value) || 0))}
                  placeholder="Rp 0"
                  className="w-full px-3 py-2 rounded-lg border border-slate-800 bg-[#080D1A] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                />
              </div>
            </div>

            {/* Live Distribution Math Preview */}
            <CostDistributionPreview
              items={rows}
              globalDiscount={globalDiscount}
              globalShipping={globalShipping}
            />

            {/* Grand Total Bar */}
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <span className="text-xs font-semibold text-emerald-300">
                Total Pembayaran Nota (Grand Total):
              </span>
              <span translate="no" className="notranslate font-mono font-bold text-base text-emerald-400">
                Rp {totalAmount.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Footer Submit */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-lg shadow-emerald-900/30 cursor-pointer disabled:opacity-50"
            >
              <FaSave className="w-3.5 h-3.5" />
              <span>{isSubmitting ? 'Menyimpan...' : 'Simpan Nota Pembelian'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const PurchaseFormModal: React.FC<PurchaseFormModalProps> = (props) => {
  if (!props.isOpen) return null;
  return <PurchaseFormContent key="create-purchase-form" {...props} />;
};
