'use client';

import React, { useState } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import { SystemGroupItem, CreateGroupPayload, UpdateGroupPayload } from '../types';
import { IconPreview } from './IconPreview';
import { validateGroupForm } from '../validations/module.validation';
import { extractErrorMessage } from '@/modules/core/utils';

export interface GroupFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateGroupPayload | UpdateGroupPayload) => Promise<void>;
  groupToEdit?: SystemGroupItem | null;
  isLoading?: boolean;
}

interface GroupFormContentProps {
  groupToEdit?: SystemGroupItem | null;
  onSubmit: (payload: CreateGroupPayload | UpdateGroupPayload) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const GroupFormContent = ({
  groupToEdit,
  onSubmit,
  onClose,
  isLoading = false,
}: GroupFormContentProps) => {
  const [name, setName] = useState(groupToEdit?.name || '');
  const [icon, setIcon] = useState(groupToEdit?.icon || 'LuFolder');
  const [isActive, setIsActive] = useState(groupToEdit?.is_active ?? true);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateGroupForm(name, icon);
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setError('');
      await onSubmit({
        name: name.trim(),
        icon: icon.trim(),
        is_active: isActive,
      });
      onClose();
    } catch (err: unknown) {
      setError(extractErrorMessage(err, 'Gagal menyimpan grup navigasi.'));
    }
  };

  return (
    <>
      <form id="group-form" onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Nama Grup Navigasi *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Master Data, Operasional Kebun"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Nama Ikon (Lucide / FontAwesome) *
          </label>
          <input
            type="text"
            required
            value={icon}
            onChange={(e) => setIcon(e.target.value)}
            placeholder="Contoh: LuDatabase, LuFolder, FaTractor"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm font-mono transition-colors"
          />
          <div className="mt-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="text-[11px] text-slate-400 mb-2 font-medium">Pratinjau Ikon Live:</div>
            <IconPreview iconName={icon} showBadge={true} />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Status Grup
          </label>
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-300">
              <input
                type="radio"
                name="is_active"
                checked={isActive}
                onChange={() => setIsActive(true)}
                className="w-4 h-4 text-emerald-500 focus:ring-emerald-500 bg-slate-900 border-slate-700"
              />
              <span>Aktif</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-300">
              <input
                type="radio"
                name="is_active"
                checked={!isActive}
                onChange={() => setIsActive(false)}
                className="w-4 h-4 text-emerald-500 focus:ring-emerald-500 bg-slate-900 border-slate-700"
              />
              <span>Nonaktif</span>
            </label>
          </div>
        </div>
      </form>

      <div className="flex items-center justify-end gap-3 w-full pt-4 border-t border-slate-800/60 mt-4">
        <button
          type="button"
          onClick={onClose}
          disabled={isLoading}
          className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors disabled:opacity-50 cursor-pointer"
        >
          Batal
        </button>
        <button
          type="submit"
          form="group-form"
          disabled={isLoading}
          className="px-5 py-2 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-600/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Menyimpan...</span>
            </>
          ) : (
            <span>{groupToEdit ? 'Simpan Perubahan' : 'Tambah Grup'}</span>
          )}
        </button>
      </div>
    </>
  );
};

export const GroupFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  groupToEdit,
  isLoading = false,
}: GroupFormModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={groupToEdit ? 'Ubah Grup Navigasi' : 'Tambah Grup Navigasi Baru'}
      description="Grup navigasi mengelompokkan beberapa modul pada menu Sidebar."
      size="md"
    >
      {isOpen && (
        <GroupFormContent
          key={groupToEdit ? groupToEdit.id : 'create-group'}
          groupToEdit={groupToEdit}
          onSubmit={onSubmit}
          onClose={onClose}
          isLoading={isLoading}
        />
      )}
    </Modal>
  );
};
