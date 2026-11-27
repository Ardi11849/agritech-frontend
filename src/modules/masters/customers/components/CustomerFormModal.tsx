'use client';

import React, { useState } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import {
  CustomerItem,
  CreateCustomerPayload,
  CUSTOMER_SEGMENT_PRESETS,
} from '../types';
import { validateCustomerForm, CustomerFormErrors } from '../validations/customer.validation';
import { extractErrorMessage } from '@/modules/core/utils';
import { FaUsers } from 'react-icons/fa';

export interface CustomerFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateCustomerPayload) => Promise<void>;
  customerToEdit?: CustomerItem | null;
  isLoading?: boolean;
}

interface CustomerFormContentProps {
  customerToEdit?: CustomerItem | null;
  onSubmit: (payload: CreateCustomerPayload) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const CustomerFormContent = ({
  customerToEdit,
  onSubmit,
  onClose,
  isLoading = false,
}: CustomerFormContentProps) => {
  const [name, setName] = useState(customerToEdit?.name || '');
  const [category, setCategory] = useState(customerToEdit?.category || 'Restoran & Cafe');
  const [contactPerson, setContactPerson] = useState(customerToEdit?.contact_person || '');
  const [phone, setPhone] = useState(customerToEdit?.phone || '');
  const [address, setAddress] = useState(customerToEdit?.address || '');
  const [isActive, setIsActive] = useState<boolean>(customerToEdit?.is_active ?? true);
  const [errors, setErrors] = useState<CustomerFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const payload: CreateCustomerPayload = {
      name: name.trim(),
      category: category.trim() || 'End-User',
      contact_person: contactPerson.trim(),
      phone: phone.trim() ? phone.trim() : null,
      address: address.trim(),
      is_active: isActive,
    };

    const validationErrors = validateCustomerForm(payload);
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

      {/* Nama Pelanggan / Institusi */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Nama Pelanggan / Perusahaan / Mitra <span className="text-rose-400">*</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          placeholder="Contoh: Salad Fresh Bistro Bandung"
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
        {/* Segmen Pasar */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Segmen Komersial / Pasar <span className="text-rose-400">*</span>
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
            {CUSTOMER_SEGMENT_PRESETS.map((preset) => (
              <option key={preset} value={preset}>
                {preset}
              </option>
            ))}
          </select>
        </div>

        {/* PIC Kontak */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Nama PIC / Manajer Pembelian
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
            placeholder="Contoh: Siti Rahmawati"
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
          placeholder="Contoh: 0811-2233-4455 atau +6281122334455"
          className={`w-full px-3 py-2 text-xs font-mono bg-slate-900 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
            errors.phone
              ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
              : 'border-slate-800 focus:border-emerald-500 focus:ring-emerald-500'
          }`}
          disabled={isLoading}
        />
        {errors.phone && <p className="text-[11px] text-rose-400 mt-1">{errors.phone}</p>}
        <p className="text-[10px] text-slate-500 mt-1">
          Format valid: angka, +, -, spasi, kurung (6-25 karakter). Digunakan untuk notifikasi panen dan pengiriman via WhatsApp.
        </p>
      </div>

      {/* Alamat Pengiriman */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">
          Alamat Pengiriman / Drop Point
        </label>
        <textarea
          value={address}
          onChange={(e) => {
            setAddress(e.target.value);
            if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
          }}
          rows={3}
          placeholder="Alamat restoran, outlet cabang, atau titik serah terima hasil panen..."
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

      {/* Status Kemitraan */}
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-2">
          Status Kemitraan Pelanggan
        </label>
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
            <input
              type="radio"
              name="customer_is_active"
              checked={isActive}
              onChange={() => setIsActive(true)}
              className="text-emerald-500 focus:ring-emerald-500 h-3.5 w-3.5 bg-slate-900 border-slate-700"
              disabled={isLoading}
            />
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Aktif (Siap Menerima Panen)
            </span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-400">
            <input
              type="radio"
              name="customer_is_active"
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
            <span>{customerToEdit ? 'Simpan Perubahan' : 'Daftarkan Pelanggan'}</span>
          )}
        </button>
      </div>
    </form>
  );
};

export const CustomerFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  customerToEdit,
  isLoading = false,
}: CustomerFormModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={customerToEdit ? 'Edit Pelanggan / Mitra Pembeli' : 'Tambah Pelanggan Baru'}
      size="lg"
    >
      <div className="flex items-center gap-3 p-3 mb-4 rounded-xl bg-slate-800/40 border border-slate-800 text-xs text-slate-400">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-400">
          <FaUsers className="w-4 h-4" />
        </div>
        <div>
          <span className="font-medium text-slate-200">
            {customerToEdit ? 'Perbarui Data Mitra Distribusi' : 'Registrasi Mitra Pembeli Hasil Panen'}
          </span>
          <p className="text-[11px] text-slate-500">
            Data pelanggan menentukan segmen komersial, titik antar drop point sayuran segar, dan koordinasi panen.
          </p>
        </div>
      </div>

      <CustomerFormContent
        key={customerToEdit?.id || 'new_customer'}
        customerToEdit={customerToEdit}
        onSubmit={onSubmit}
        onClose={onClose}
        isLoading={isLoading}
      />
    </Modal>
  );
};
