'use client';

import React, { useState } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import { ItemCategoryItem, CreateItemCategoryPayload } from '../types';
import { validateCategoryForm, CategoryFormErrors } from '../validations/item.validation';
import { extractErrorMessage } from '@/modules/core/utils';
import { FaFolderPlus, FaFolder } from 'react-icons/fa';

export interface CategoryFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateItemCategoryPayload) => Promise<void>;
  categoryToEdit?: ItemCategoryItem | null;
  isLoading?: boolean;
}

interface CategoryFormContentProps {
  categoryToEdit?: ItemCategoryItem | null;
  onSubmit: (payload: CreateItemCategoryPayload) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const CategoryFormContent = ({
  categoryToEdit,
  onSubmit,
  onClose,
  isLoading = false,
}: CategoryFormContentProps) => {
  const [name, setName] = useState(categoryToEdit?.name || '');
  const [description, setDescription] = useState(categoryToEdit?.description || '');
  const [isActive, setIsActive] = useState<boolean>(categoryToEdit?.is_active ?? true);
  const [errors, setErrors] = useState<CategoryFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const payload: CreateItemCategoryPayload = {
      name: name.trim(),
      description: description.trim(),
      is_active: isActive,
    };

    const validationErrors = validateCategoryForm(payload);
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

      {/* Nama Kategori */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Nama Kategori <span className="text-rose-400">*</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          placeholder="Contoh: Nutrisi & Pupuk"
          className={`w-full px-3 py-2 text-xs bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
            errors.name
              ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
              : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
          }`}
          disabled={isLoading}
        />
        {errors.name && <p className="text-[11px] text-rose-400 mt-1">{errors.name}</p>}
      </div>

      {/* Deskripsi */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Deskripsi Kategori
        </label>
        <textarea
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
          }}
          rows={3}
          placeholder="Keterangan singkat cakupan jenis barang pada kategori ini..."
          className={`w-full px-3 py-2 text-xs bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
            errors.description
              ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
              : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
          }`}
          disabled={isLoading}
        />
        {errors.description && (
          <p className="text-[11px] text-rose-400 mt-1">{errors.description}</p>
        )}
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
              name="cat_is_active"
              checked={isActive}
              onChange={() => setIsActive(true)}
              className="text-emerald-500 focus:ring-emerald-500 h-3.5 w-3.5 bg-slate-900 border-slate-700"
              disabled={isLoading}
            />
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Aktif
            </span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-400">
            <input
              type="radio"
              name="cat_is_active"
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
          disabled={isLoading}
          className="px-4 py-2 text-xs font-medium rounded-lg text-white bg-emerald-600 hover:bg-emerald-500 focus:ring-2 focus:ring-emerald-500/50 transition-colors disabled:opacity-50 flex items-center gap-2 cursor-pointer"
        >
          {isLoading ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Menyimpan...</span>
            </>
          ) : (
            <span>{categoryToEdit ? 'Simpan Perubahan' : 'Buat Kategori'}</span>
          )}
        </button>
      </div>
    </form>
  );
};

export const CategoryFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  categoryToEdit,
  isLoading = false,
}: CategoryFormModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={categoryToEdit ? 'Edit Kategori Barang' : 'Tambah Kategori Barang Baru'}
      size="md"
    >
      <div className="flex items-center gap-3 p-3 mb-4 rounded-xl bg-slate-800/40 border border-slate-800 text-xs text-slate-400">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-400">
          {categoryToEdit ? <FaFolder className="w-4 h-4" /> : <FaFolderPlus className="w-4 h-4" />}
        </div>
        <div>
          <span className="font-medium text-slate-200">
            {categoryToEdit ? 'Perbarui Taksonomi Kategori' : 'Struktur Taksonomi Barang Baru'}
          </span>
          <p className="text-[11px] text-slate-500">
            Kategori mengelompokkan barang saprotan dan membatasi penghapusan jika masih berelasi.
          </p>
        </div>
      </div>

      <CategoryFormContent
        key={categoryToEdit?.id || 'new_category'}
        categoryToEdit={categoryToEdit}
        onSubmit={onSubmit}
        onClose={onClose}
        isLoading={isLoading}
      />
    </Modal>
  );
};
