'use client';

import React, { useState, useMemo } from 'react';
import { Modal } from '@/modules/core/components/ui/Modal';
import {
  SystemModuleItem,
  SystemGroupItem,
  CreateModulePayload,
  UpdateModulePayload,
} from '../types';
import {
  validateModuleForm,
  filterValidParentModules,
} from '../validations/module.validation';
import { extractErrorMessage } from '@/modules/core/utils';
import { IconPreview } from './IconPreview';

export interface ModuleFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateModulePayload | UpdateModulePayload) => Promise<void>;
  moduleToEdit?: SystemModuleItem | null;
  groups: SystemGroupItem[];
  allModules: SystemModuleItem[];
  isLoading?: boolean;
}

interface ModuleFormContentProps {
  moduleToEdit?: SystemModuleItem | null;
  groups: SystemGroupItem[];
  allModules: SystemModuleItem[];
  onSubmit: (payload: CreateModulePayload | UpdateModulePayload) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const ModuleFormContent = ({
  moduleToEdit,
  groups,
  allModules,
  onSubmit,
  onClose,
  isLoading = false,
}: ModuleFormContentProps) => {
  const [name, setName] = useState(moduleToEdit?.name || '');
  const [path, setPath] = useState(moduleToEdit?.path || '');
  const [groupId, setGroupId] = useState(moduleToEdit?.group_id || groups[0]?.id || '');
  const [parentId, setParentId] = useState<string | null>(moduleToEdit?.parent_id || null);
  const [icon, setIcon] = useState(moduleToEdit?.icon || 'LuFileText');
  const [isActive, setIsActive] = useState(moduleToEdit?.is_active ?? true);
  const [error, setError] = useState('');

  // Hitung kandidat parent valid sesuai grup terpilih dan Level 1 Root (AC-5 & PRD §3.3)
  const availableParents = useMemo(() => {
    return filterValidParentModules(allModules, groupId, moduleToEdit?.id);
  }, [allModules, groupId, moduleToEdit]);

  // Nama grup yang sedang aktif untuk caption penjelas
  const selectedGroupName = useMemo(() => {
    const found = groups.find((g) => g.id === groupId);
    return found ? found.name : 'Terpilih';
  }, [groups, groupId]);

  // Handler pergantian grup navigasi: auto-reset parentId jika tidak valid di grup baru (Edge case #3)
  const handleGroupChange = (newGroupId: string) => {
    setGroupId(newGroupId);
    const validInNewGroup = filterValidParentModules(allModules, newGroupId, moduleToEdit?.id);
    if (parentId && !validInNewGroup.some((p) => p.id === parentId)) {
      setParentId(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateModuleForm(
      name,
      path,
      groupId,
      icon,
      moduleToEdit?.id,
      parentId
    );

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setError('');
      await onSubmit({
        group_id: groupId,
        parent_id: parentId || null,
        name: name.trim(),
        path: path.trim(),
        icon: icon.trim(),
        is_active: isActive,
      });
      onClose();
    } catch (err: unknown) {
      setError(extractErrorMessage(err, 'Gagal menyimpan modul sistem.'));
    }
  };

  return (
    <>
      <form id="module-form" onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Nama Modul *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Tanaman, Lokasi & Lahan"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Path URL Rute *
            </label>
            <input
              type="text"
              required
              translate="no"
              value={path}
              onChange={(e) => setPath(e.target.value)}
              placeholder="Contoh: /masters/plant"
              className="notranslate w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm font-mono transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Grup Navigasi *
            </label>
            <select
              required
              value={groupId}
              onChange={(e) => handleGroupChange(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white focus:outline-none focus:border-emerald-500 text-sm transition-colors cursor-pointer"
            >
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Modul Parent (Hierarki)
            </label>
            <select
              value={parentId || ''}
              onChange={(e) => setParentId(e.target.value ? e.target.value : null)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white focus:outline-none focus:border-emerald-500 text-sm transition-colors cursor-pointer"
            >
              <option value="">-- Modul Utama (Root / Level 1) --</option>
              {availableParents.map((p) => (
                <option key={p.id} value={p.id}>
                  ↳ {p.name} ({p.path})
                </option>
              ))}
            </select>
            {/* Contextual Guidance Caption (PRD §3.3 & UI/UX §4.1) */}
            <p className="text-[11px] text-slate-400 mt-1.5 flex items-center gap-1.5">
              <span className="text-emerald-400 font-medium">ℹ️</span>
              {availableParents.length > 0 ? (
                <span>
                  Menampilkan modul Root di grup <strong className="text-slate-200">&quot;{selectedGroupName}&quot;</strong>
                </span>
              ) : (
                <span>
                  Belum ada modul Root di grup <strong className="text-slate-200">&quot;{selectedGroupName}&quot;</strong> (akan disimpan sebagai Modul Utama)
                </span>
              )}
            </p>
          </div>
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
            placeholder="Contoh: LuSprout, LuMapPin, FaTractor"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm font-mono transition-colors"
          />
          <div className="mt-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="text-[11px] text-slate-400 mb-2 font-medium">Pratinjau Ikon Live:</div>
            <IconPreview iconName={icon} showBadge={true} />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Status Modul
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
              <span>Aktif (Ditampilkan di Navigasi)</span>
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
          form="module-form"
          disabled={isLoading}
          className="px-5 py-2 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-600/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Menyimpan...</span>
            </>
          ) : (
            <span>{moduleToEdit ? 'Simpan Perubahan' : 'Tambah Modul'}</span>
          )}
        </button>
      </div>
    </>
  );
};

export const ModuleFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  moduleToEdit,
  groups,
  allModules,
  isLoading = false,
}: ModuleFormModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={moduleToEdit ? 'Ubah Modul Sistem' : 'Tambah Modul Sistem Baru'}
      description="Konfigurasikan endpoint dan posisi penempatan menu pada Sidebar aplikasi."
      size="lg"
    >
      {isOpen && (
        <ModuleFormContent
          key={moduleToEdit ? moduleToEdit.id : 'create-module'}
          moduleToEdit={moduleToEdit}
          groups={groups}
          allModules={allModules}
          onSubmit={onSubmit}
          onClose={onClose}
          isLoading={isLoading}
        />
      )}
    </Modal>
  );
};
