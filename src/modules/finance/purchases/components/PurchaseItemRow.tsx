import React from 'react';
import { FaTrash } from 'react-icons/fa';
import { DropdownItem, DropdownSession } from '../hooks/usePurchases';
import { AllocationType, ALLOCATION_TYPES } from '../types';

export interface FormItemRowState {
  item_id: string;
  item_name: string;
  category: string;
  unit: string;
  quantity: number;
  price_per_unit: number;
  allocation_type: AllocationType;
  session_id: string;
  allocation_days: number;
}

interface PurchaseItemRowProps {
  index: number;
  row: FormItemRowState;
  items: DropdownItem[];
  sessions: DropdownSession[];
  canDelete: boolean;
  onChange: (index: number, updated: Partial<FormItemRowState>) => void;
  onDelete: (index: number) => void;
}

export const PurchaseItemRow: React.FC<PurchaseItemRowProps> = ({
  index,
  row,
  items,
  sessions,
  canDelete,
  onChange,
  onDelete,
}) => {
  const handleItemSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    if (!selectedId) {
      onChange(index, { item_id: '', item_name: '', unit: '', category: '' });
      return;
    }
    const found = items.find((i) => i.id === selectedId);
    if (found) {
      onChange(index, {
        item_id: found.id,
        item_name: found.name,
        category: found.category_name || found.category || 'Umum',
        unit: found.default_unit || 'UNIT',
      });
    }
  };

  const handleAllocationTypeChange = (type: AllocationType) => {
    let days = row.allocation_days;
    if (type === 'Shared' && (!days || days === 730)) {
      days = 365;
    } else if (type === 'Asset' && (!days || days === 365)) {
      days = 730;
    }
    onChange(index, {
      allocation_type: type,
      allocation_days: days,
      session_id: type === 'Direct' ? row.session_id : '',
    });
  };

  const itemSubtotal = (row.quantity || 0) * (row.price_per_unit || 0);

  return (
    <div className="p-4 rounded-xl bg-[#080D1A]/70 border border-slate-800 space-y-3.5 relative transition-colors hover:border-slate-700/80">
      {/* Header Bar Baris Item */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[11px] font-bold flex items-center justify-center">
            #{index + 1}
          </span>
          <span className="text-xs font-semibold text-slate-200">
            {row.item_name || 'Barang Baru'}
          </span>
        </div>
        {canDelete && (
          <button
            type="button"
            onClick={() => onDelete(index)}
            className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
            title="Hapus baris barang"
          >
            <FaTrash className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Grid Pemilihan Katalog Barang & Detail */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        <div className="sm:col-span-2">
          <label htmlFor={`purchase-item-catalog-${index}`} className="block text-[11px] font-medium text-slate-400 mb-1">
            Pilih Barang dari Katalog (Opsional):
          </label>
          <select
            id={`purchase-item-catalog-${index}`}
            name={`items[${index}].catalog_id`}
            value={row.item_id}
            onChange={handleItemSelect}
            className="w-full px-3 py-1.5 rounded-lg border border-slate-800 bg-[#141A28] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            <option value="">-- Non-Katalog (Input Manual) --</option>
            {items.map((i) => (
              <option key={i.id} value={i.id}>
                {i.name} ({i.default_unit || 'UNIT'})
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`purchase-item-name-${index}`} className="block text-[11px] font-medium text-slate-400 mb-1">
            Nama Barang *:
          </label>
          <input
            id={`purchase-item-name-${index}`}
            name={`items[${index}].name`}
            type="text"
            required
            value={row.item_name}
            onChange={(e) => onChange(index, { item_name: e.target.value })}
            placeholder="Contoh: Nutrisi AB Mix Pekatan"
            className="w-full px-3 py-1.5 rounded-lg border border-slate-800 bg-[#141A28] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label htmlFor={`purchase-item-qty-${index}`} className="block text-[11px] font-medium text-slate-400 mb-1">
            Kuantitas *:
          </label>
          <input
            id={`purchase-item-qty-${index}`}
            name={`items[${index}].quantity`}
            type="number"
            step="any"
            min="0.01"
            required
            value={row.quantity || ''}
            onChange={(e) => onChange(index, { quantity: parseFloat(e.target.value) || 0 })}
            placeholder="0"
            className="w-full px-3 py-1.5 rounded-lg border border-slate-800 bg-[#141A28] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label htmlFor={`purchase-item-unit-${index}`} className="block text-[11px] font-medium text-slate-400 mb-1">
            Satuan *:
          </label>
          <input
            id={`purchase-item-unit-${index}`}
            name={`items[${index}].unit`}
            type="text"
            required
            translate="no"
            value={row.unit}
            onChange={(e) => onChange(index, { unit: e.target.value.toUpperCase() })}
            placeholder="LTR / KG / PACK"
            className="notranslate w-full px-3 py-1.5 rounded-lg border border-slate-800 bg-[#141A28] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 uppercase"
          />
        </div>

        <div>
          <label htmlFor={`purchase-item-price-${index}`} className="block text-[11px] font-medium text-slate-400 mb-1">
            Harga Satuan (Rp) *:
          </label>
          <input
            id={`purchase-item-price-${index}`}
            name={`items[${index}].price_per_unit`}
            type="number"
            step="any"
            min="0"
            required
            value={row.price_per_unit !== undefined && row.price_per_unit !== null ? row.price_per_unit : ''}
            onChange={(e) => onChange(index, { price_per_unit: parseFloat(e.target.value) || 0 })}
            placeholder="Rp 0"
            className="w-full px-3 py-1.5 rounded-lg border border-slate-800 bg-[#141A28] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        <div>
          <span className="block text-[11px] font-medium text-slate-400 mb-1">
            Subtotal Baris:
          </span>
          <div className="px-3 py-1.5 rounded-lg border border-slate-800/80 bg-[#141A28]/50 text-emerald-400 font-mono text-xs flex items-center justify-between">
            <span translate="no" className="notranslate">Rp</span>
            <span translate="no" className="notranslate font-semibold">
              {itemSubtotal.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>

      {/* Alokasi Biaya HPP */}
      <div className="pt-2 border-t border-slate-800/40 space-y-2">
        <label className="block text-[11px] font-semibold text-slate-300">
          Tipe Alokasi Biaya HPP *:
        </label>
        <div className="flex flex-wrap items-center gap-2">
          {ALLOCATION_TYPES.map((type) => {
            const isSelected = row.allocation_type === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => handleAllocationTypeChange(type)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  isSelected
                    ? type === 'Direct'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : type === 'Shared'
                      ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-[#141A28] text-slate-400 border border-slate-800 hover:text-slate-200'
                }`}
              >
                {type === 'Direct' && '🎯 Direct (Langsung Sesi)'}
                {type === 'Shared' && '📦 Shared (Bersama)'}
                {type === 'Asset' && '🏛️ Asset (Aset Tetap)'}
              </button>
            );
          })}
        </div>

        {/* Input Kondisional Terkait Alokasi */}
        {row.allocation_type === 'Direct' ? (
          <div>
            <label htmlFor={`purchase-item-session-${index}`} className="block text-[11px] font-medium text-emerald-400 mb-1">
              Pilih Sesi Tanam Aktif Terkait *:
            </label>
            <select
              id={`purchase-item-session-${index}`}
              name={`items[${index}].session_id`}
              required
              value={row.session_id}
              onChange={(e) => onChange(index, { session_id: e.target.value })}
              className="w-full px-3 py-1.5 rounded-lg border border-slate-800 bg-[#141A28] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              <option value="">-- Pilih Sesi Tanam --</option>
              {sessions.map((s) => (
                <option key={s.id} value={s.id} disabled={s.is_locked}>
                  {s.session_name} {s.is_locked ? '(Terkunci/Selesai)' : ''}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <label htmlFor={`purchase-item-days-${index}`} className="block text-[11px] font-medium text-slate-400 mb-1">
                Durasi Amortisasi / Penyusutan (Hari) *:
              </label>
              <input
                id={`purchase-item-days-${index}`}
                name={`items[${index}].allocation_days`}
                type="number"
                min="1"
                max="3650"
                required
                value={row.allocation_days || ''}
                onChange={(e) => onChange(index, { allocation_days: parseInt(e.target.value, 10) || 1 })}
                placeholder={row.allocation_type === 'Shared' ? '365' : '730'}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-800 bg-[#141A28] text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
            <div className="text-xs text-slate-500 pt-5">
              {row.allocation_type === 'Shared' ? '(Default 365 hr / 1 th)' : '(Default 730 hr / 2 th)'}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
