'use client';

import React, { useState } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import {
  SupplierItem,
  CreateSupplierPayload,
  SUPPLIER_CATEGORY_PRESETS,
} from '../types';
import { validateSupplierForm, SupplierFormErrors } from '../validations/supplier.validation';
import { extractErrorMessage } from '@/modules/core/utils';
import { FaTruck } from 'react-icons/fa';

export interface SupplierFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateSupplierPayload) => Promise<void>;
  supplierToEdit?: SupplierItem | null;
  isLoading?: boolean;
}

interface SupplierFormContentProps {
  supplierToEdit?: SupplierItem | null;
  onSubmit: (payload: CreateSupplierPayload) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const SupplierFormContent = ({
  supplierToEdit,
  onSubmit,
  onClose,
  isLoading = false,
}: SupplierFormContentProps) => {
  const [name, setName] = useState(supplierToEdit?.name || '');
  const [category, setCategory] = useState(supplierToEdit?.category || 'Nutrisi & Pupuk');
  const [contactPerson, setContactPerson] = useState(supplierToEdit?.contact_person || '');
  const [phone, setPhone] = useState(supplierToEdit?.phone || '');
  const [address, setAddress] = useState(supplierToEdit?.address || '');
  const [isActive, setIsActive] = useState<boolean>(supplierToEdit?.is_active ?? true);
  const [errors, setErrors] = useState<SupplierFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const payload: CreateSupplierPayload = {
      name: name.trim(),
      category: category.trim() || 'Lainnya',
      contact_person: contactPerson.trim(),
      phone: phone.trim() ? phone.trim() : null,
      address: address.trim(),
      is_active: isActive,
    };

    const validationErrors = validateSupplierForm(payload);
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

      {/* Nama Toko / Perusahaan */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Nama Pemasok / Toko / Perusahaan <span className="text-rose-400">*</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          placeholder="Contoh: PT Hidroponik Agrikultur Jaya"
          className={`w-full px-3 py-2 text-xs bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
            errors.name
              ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
              : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
          }`}
          disabled={isLoading}
        />
        {errors.name && <p className="text-[11px] text-rose-400 mt-1">{errors.name}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Kategori Pemasok */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Kategori Komoditas <span className="text-rose-400">*</span>
          </label>
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              if (errors.category) setErrors((prev) => ({ ...prev, category: undefined }));
            }}
            className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors"
            disabled={isLoading}
          >
            {SUPPLIER_CATEGORY_PRESETS.map((preset) => (
              <option key={preset} value={preset}>
                {preset}
              </option>
            ))}
          </select>
        </div>

        {/* PIC Kontak */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Nama Kontak PIC
          </label>
          <input
            type="text"
            value={contactPerson}
            onChange={(e) => {
              setContactPerson(e.target.value);
              if (errors.contact_person) {
                setErrors((prev) => ({ ...prev, contact_person: undefined }));
              }
            }}
            placeholder="Contoh: Hendra Wijaya"
            className={`w-full px-3 py-2 text-xs bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
              errors.contact_person
                ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
                : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
            }`}
            disabled={isLoading}
          />
          {errors.contact_person && (
            <p className="text-[11px] text-rose-400 mt-1">{errors.contact_person}</p>
          )}
        </div>
      </div>

      {/* Nomor Telepon / WhatsApp */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Nomor Telepon / WhatsApp
        </label>
        <input
          type="text"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
          }}
          placeholder="Contoh: 0812-3456-7890 atau +6281234567890"
          className={`w-full px-3 py-2 text-xs font-mono bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
            errors.phone
              ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
              : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
          }`}
          disabled={isLoading}
        />
        {errors.phone && <p className="text-[11px] text-rose-400 mt-1">{errors.phone}</p>}
        <p className="text-[10px] text-slate-500 mt-1">
          Format valid: angka, +, -, spasi, kurung (6-25 karakter). Digunakan untuk tombol direct chat WhatsApp.
        </p>
      </div>

      {/* Alamat Lengkap */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Alamat Kantor / Gudang
        </label>
        <textarea
          value={address}
          onChange={(e) => {
            setAddress(e.target.value);
            if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
          }}
          rows={3}
          placeholder="Alamat kantor rekanan atau lokasi gudang pengambilan barang..."
          className={`w-full px-3 py-2 text-xs bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
            errors.address
              ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
              : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
          }`}
          disabled={isLoading}
        />
        {errors.address && (
          <p className="text-[11px] text-rose-400 mt-1">{errors.address}</p>
        )}
      </div>

      {/* Status Operasional */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-2">
          Status Operasional Rekanan
        </label>
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
            <input
              type="radio"
              name="supplier_is_active"
              checked={isActive}
              onChange={() => setIsActive(true)}
              className="text-emerald-500 focus:ring-emerald-500 h-3.5 w-3.5 bg-slate-900 border-slate-700"
              disabled={isLoading}
            />
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Aktif (Siap Order PO)
            </span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-400">
            <input
              type="radio"
              name="supplier_is_active"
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
            <span>{supplierToEdit ? 'Simpan Perubahan' : 'Daftarkan Pemasok'}</span>
          )}
        </button>
      </div>
    </form>
  );
};

export const SupplierFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  supplierToEdit,
  isLoading = false,
}: SupplierFormModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={supplierToEdit ? 'Edit Pemasok / Vendor' : 'Tambah Pemasok Baru'}
      size="lg"
    >
      <div className="flex items-center gap-3 p-3 mb-4 rounded-xl bg-slate-800/40 border border-slate-800 text-xs text-slate-400">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-400">
          <FaTruck className="w-4 h-4" />
        </div>
        <div>
          <span className="font-medium text-slate-200">
            {supplierToEdit ? 'Perbarui Data Rekanan Pemasok' : 'Pendaftaran Rekanan Pengadaan Kebun'}
          </span>
          <p className="text-[11px] text-slate-500">
            Data kontak pemasok digunakan untuk pemesanan sarana produksi, benih, dan nutrisi tanaman.
          </p>
        </div>
      </div>

      <SupplierFormContent
        key={supplierToEdit?.id || 'new_supplier'}
        supplierToEdit={supplierToEdit}
        onSubmit={onSubmit}
        onClose={onClose}
        isLoading={isLoading}
      />
    </Modal>
  );
};
