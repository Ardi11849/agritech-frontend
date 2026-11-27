'use client';

import React, { useState } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import {
  MasterItem,
  CreateMasterItemPayload,
  ItemCategoryItem,
  ITEM_UNIT_PRESETS,
} from '../types';
import { validateItemForm, ItemFormErrors } from '../validations/item.validation';
import { extractErrorMessage } from '@/modules/core/utils';
import { FaBox, FaExclamationTriangle, FaPlus } from 'react-icons/fa';

export interface ItemFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateMasterItemPayload) => Promise<void>;
  itemToEdit?: MasterItem | null;
  categories: ItemCategoryItem[];
  onOpenCreateCategory?: () => void;
  isLoading?: boolean;
}

interface ItemFormContentProps {
  itemToEdit?: MasterItem | null;
  categories: ItemCategoryItem[];
  onOpenCreateCategory?: () => void;
  onSubmit: (payload: CreateMasterItemPayload) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const ItemFormContent = ({
  itemToEdit,
  categories,
  onOpenCreateCategory,
  onSubmit,
  onClose,
  isLoading = false,
}: ItemFormContentProps) => {
  const [name, setName] = useState(itemToEdit?.name || '');
  const [categoryId, setCategoryId] = useState(
    itemToEdit?.category_id || (categories.length > 0 ? categories[0].id : '')
  );
  const [defaultUnit, setDefaultUnit] = useState(itemToEdit?.default_unit || 'PCS');
  const [minStockLevel, setMinStockLevel] = useState<string>(
    itemToEdit?.min_stock_level !== undefined ? String(itemToEdit.min_stock_level) : '0'
  );
  const [isActive, setIsActive] = useState<boolean>(itemToEdit?.is_active ?? true);
  const [errors, setErrors] = useState<ItemFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleUnitSelect = (unit: string) => {
    setDefaultUnit(unit);
    if (errors.default_unit) {
      setErrors((prev) => ({ ...prev, default_unit: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const parsedMinStock = minStockLevel.trim() === '' ? 0 : Number(minStockLevel);

    const payload: CreateMasterItemPayload = {
      name: name.trim(),
      category_id: categoryId,
      default_unit: defaultUnit.trim().toUpperCase() || 'PCS',
      min_stock_level: parsedMinStock,
      is_active: isActive,
    };

    const validationErrors = validateItemForm(payload);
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

  const hasNoCategories = categories.length === 0;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {submitError && (
        <div className="p-3 text-xs rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300">
          {submitError}
        </div>
      )}

      {hasNoCategories && (
        <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FaExclamationTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>Belum ada kategori barang yang terdaftar. Buat kategori terlebih dahulu.</span>
          </div>
          {onOpenCreateCategory && (
            <button
              type="button"
              onClick={onOpenCreateCategory}
              className="px-2.5 py-1 text-[11px] font-medium bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 rounded-md transition-colors flex items-center gap-1 cursor-pointer"
            >
              <FaPlus className="w-3 h-3" />
              <span>Kategori Baru</span>
            </button>
          )}
        </div>
      )}

      {/* Nama Barang */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Nama Barang <span className="text-rose-400">*</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          placeholder="Contoh: Nutrisi AB Mix Pekatan Sayuran Daun 5L"
          className={`w-full px-3 py-2 text-xs bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
            errors.name
              ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
              : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
          }`}
          disabled={isLoading}
        />
        {errors.name && <p className="text-[11px] text-rose-400 mt-1">{errors.name}</p>}
      </div>

      {/* Kategori Barang */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Kategori Barang <span className="text-rose-400">*</span>
        </label>
        <select
          value={categoryId}
          onChange={(e) => {
            setCategoryId(e.target.value);
            if (errors.category_id) setErrors((prev) => ({ ...prev, category_id: undefined }));
          }}
          className={`w-full px-3 py-2 text-xs bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
            errors.category_id
              ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
              : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
          }`}
          disabled={isLoading || hasNoCategories}
        >
          {hasNoCategories && <option value="">(Belum ada kategori)</option>}
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name} {!cat.is_active ? '(Nonaktif)' : ''}
            </option>
          ))}
        </select>
        {errors.category_id && (
          <p className="text-[11px] text-rose-400 mt-1">{errors.category_id}</p>
        )}
      </div>

      {/* Satuan Dasar & Preset Chips */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Satuan Dasar <span className="text-rose-400">*</span>
        </label>
        <input
          type="text"
          value={defaultUnit}
          onChange={(e) => {
            setDefaultUnit(e.target.value.toUpperCase());
            if (errors.default_unit) setErrors((prev) => ({ ...prev, default_unit: undefined }));
          }}
          placeholder="Contoh: PCS, KG, LITER"
          className={`w-full px-3 py-2 text-xs uppercase font-mono bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
            errors.default_unit
              ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
              : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
          }`}
          disabled={isLoading}
        />
        {errors.default_unit && (
          <p className="text-[11px] text-rose-400 mt-1">{errors.default_unit}</p>
        )}

        {/* Quick Chips Satuan */}
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] text-slate-500 mr-1">Pilihan Cepat:</span>
          {ITEM_UNIT_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handleUnitSelect(preset)}
              className={`px-2 py-0.5 text-[10px] font-mono rounded transition-colors cursor-pointer ${
                defaultUnit === preset
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-700/50'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>
        <p className="text-[10px] text-slate-500 mt-1">
          Satuan otomatis dinormalisasi menjadi huruf kapital (UPPERCASE).
        </p>
      </div>

      {/* Ambang Batas Minimum Stok */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Ambang Batas Minimum Stok (Low Stock Alert)
        </label>
        <div className="relative">
          <input
            type="number"
            step="0.01"
            min="0"
            value={minStockLevel}
            onChange={(e) => {
              setMinStockLevel(e.target.value);
              if (errors.min_stock_level) {
                setErrors((prev) => ({ ...prev, min_stock_level: undefined }));
              }
            }}
            placeholder="0.00"
            className={`w-full px-3 py-2 text-xs bg-slate-900 border rounded-lg text-white font-mono focus:outline-none focus:ring-1 transition-colors ${
              errors.min_stock_level
                ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
                : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
            }`}
            disabled={isLoading}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-mono pointer-events-none">
            {defaultUnit || 'SATUAN'}
          </div>
        </div>
        {errors.min_stock_level && (
          <p className="text-[11px] text-rose-400 mt-1">{errors.min_stock_level}</p>
        )}
        <p className="text-[10px] text-slate-500 mt-1">
          Peringatan otomatis muncul di modul Inventori jika saldo stok barang kurang dari atau sama dengan ambang ini.
        </p>
      </div>

      {/* Status Operasional */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-2">
          Status Operasional
        </label>
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
            <input
              type="radio"
              name="item_is_active"
              checked={isActive}
              onChange={() => setIsActive(true)}
              className="text-emerald-500 focus:ring-emerald-500 h-3.5 w-3.5 bg-slate-900 border-slate-700"
              disabled={isLoading}
            />
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Aktif (Siap Transaksi)
            </span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-400">
            <input
              type="radio"
              name="item_is_active"
              checked={!isActive}
              onChange={() => setIsActive(false)}
              className="text-emerald-500 focus:ring-emerald-500 h-3.5 w-3.5 bg-slate-900 border-slate-700"
              disabled={isLoading}
            />
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-500" />
              Nonaktif
            </span>
          </label>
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
          disabled={isLoading || (hasNoCategories && !itemToEdit)}
          className="px-4 py-2 text-xs font-medium rounded-lg text-white bg-emerald-600 hover:bg-emerald-500 focus:ring-2 focus:ring-emerald-500/50 transition-colors disabled:opacity-50 flex items-center gap-2 cursor-pointer"
        >
          {isLoading ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Menyimpan...</span>
            </>
          ) : (
            <span>{itemToEdit ? 'Simpan Perubahan' : 'Simpan Barang'}</span>
          )}
        </button>
      </div>
    </form>
  );
};

export const ItemFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  itemToEdit,
  categories,
  onOpenCreateCategory,
  isLoading = false,
}: ItemFormModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={itemToEdit ? 'Edit Master Barang' : 'Tambah Barang Baru'}
      size="lg"
    >
      <div className="flex items-center gap-3 p-3 mb-4 rounded-xl bg-slate-800/40 border border-slate-800 text-xs text-slate-400">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-400">
          <FaBox className="w-4 h-4" />
        </div>
        <div>
          <span className="font-medium text-slate-200">
            {itemToEdit ? 'Perbarui Spesifikasi Barang' : 'Katalog Sarana Pertanian Baru'}
          </span>
          <p className="text-[11px] text-slate-500">
            Katalog barang menentukan satuan transaksi dan ambang alert restock inventori kebun.
          </p>
        </div>
      </div>

      <ItemFormContent
        key={itemToEdit?.id || 'new_item'}
        itemToEdit={itemToEdit}
        categories={categories}
        onOpenCreateCategory={onOpenCreateCategory}
        onSubmit={onSubmit}
        onClose={onClose}
        isLoading={isLoading}
      />
    </Modal>
  );
};
