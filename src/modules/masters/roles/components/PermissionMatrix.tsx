'use client';

import React, { useMemo, useState, useTransition } from 'react';
import {
  FaCheckCircle,
  FaSpinner,
  FaExclamationCircle,
  FaLock,
  FaFolder,
  FaToggleOn,
  FaToggleOff,
} from 'react-icons/fa';
import { RoleItem, RolePermissionItem, UpsertRolePermissionPayload } from '../types';
import { SystemGroupItem, SystemModuleItem } from '@/modules/masters/modulesettings/types';
import { renderIconElement } from '@/modules/core/utils';
import { DEFAULT_ADMIN_ROLE_ID } from './RoleCard';
import { normalizePermissions } from '../utils/permission.utils';

export interface PermissionMatrixProps {
  role: RoleItem | null;
  groups: SystemGroupItem[];
  permissions: RolePermissionItem[];
  onUpsertPermission: (payload: UpsertRolePermissionPayload) => Promise<void>;
  isLoading?: boolean;
}

interface ModulePermissionState {
  can_create: boolean;
  can_read: boolean;
  can_update: boolean;
  can_delete: boolean;
}

export const PermissionMatrix = ({
  role,
  groups,
  permissions,
  onUpsertPermission,
  isLoading = false,
}: PermissionMatrixProps) => {
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('saved');
  const [, startTransition] = useTransition();

  // Map permissions by module_id
  const permissionsMap = useMemo(() => {
    const map = new Map<string, ModulePermissionState>();
    permissions.forEach((p) => {
      map.set(p.module_id, {
        can_create: p.can_create,
        can_read: p.can_read,
        can_update: p.can_update,
        can_delete: p.can_delete,
      });
    });
    return map;
  }, [permissions]);

  const isAdministrator = role ? (role.id === DEFAULT_ADMIN_ROLE_ID || role.name === 'ADMINISTRATOR') : false;

  // Toggle single permission action
  const handleToggle = async (
    moduleId: string,
    groupId: string,
    action: 'can_read' | 'can_create' | 'can_update' | 'can_delete'
  ) => {
    if (!role || isAdministrator) return;

    const current = permissionsMap.get(moduleId) || {
      can_read: false,
      can_create: false,
      can_update: false,
      can_delete: false,
    };

    let nextRead = current.can_read;
    let nextCreate = current.can_create;
    let nextUpdate = current.can_update;
    let nextDelete = current.can_delete;

    const newValue = !current[action];
    if (action === 'can_read') nextRead = newValue;
    if (action === 'can_create') nextCreate = newValue;
    if (action === 'can_update') nextUpdate = newValue;
    if (action === 'can_delete') nextDelete = newValue;

    // Normalisasi aturan ketergantungan RBAC (Auto-Enable Read & Cascade Disable)
    const normalized = normalizePermissions(nextRead, nextCreate, nextUpdate, nextDelete);

    setSaveStatus('saving');
    try {
      await onUpsertPermission({
        role_id: role.id,
        module_id: moduleId,
        module_group_id: groupId,
        can_create: normalized.can_create,
        can_read: normalized.can_read,
        can_update: normalized.can_update,
        can_delete: normalized.can_delete,
      });
      startTransition(() => {
        setSaveStatus('saved');
      });
    } catch (err) {
      console.error('Failed to save permission:', err);
      setSaveStatus('error');
    }
  };

  // Toggle row all permissions
  const handleToggleRowAll = async (moduleId: string, groupId: string) => {
    if (!role || isAdministrator) return;

    const current = permissionsMap.get(moduleId) || {
      can_read: false,
      can_create: false,
      can_update: false,
      can_delete: false,
    };

    const isAllChecked = current.can_read && current.can_create && current.can_update && current.can_delete;
    const targetState = !isAllChecked;

    setSaveStatus('saving');
    try {
      await onUpsertPermission({
        role_id: role.id,
        module_id: moduleId,
        module_group_id: groupId,
        can_create: targetState,
        can_read: targetState,
        can_update: targetState,
        can_delete: targetState,
      });
      startTransition(() => {
        setSaveStatus('saved');
      });
    } catch (err) {
      console.error('Failed to toggle all module permissions:', err);
      setSaveStatus('error');
    }
  };

  // Global toggle all modules for this role
  const handleGlobalToggle = async (enableAll: boolean) => {
    if (!role || isAdministrator) return;

    setSaveStatus('saving');
    try {
      // Gather all modules across all groups
      const allModules: { moduleId: string; groupId: string }[] = [];
      groups.forEach((g) => {
        (g.modules || []).forEach((m) => {
          allModules.push({ moduleId: m.id, groupId: g.id });
          (m.sub_modules || []).forEach((sm) => {
            allModules.push({ moduleId: sm.id, groupId: g.id });
          });
        });
      });

      for (const item of allModules) {
        await onUpsertPermission({
          role_id: role.id,
          module_id: item.moduleId,
          module_group_id: item.groupId,
          can_create: enableAll,
          can_read: enableAll,
          can_update: enableAll,
          can_delete: enableAll,
        });
      }

      setSaveStatus('saved');
    } catch (err) {
      console.error('Failed global toggle:', err);
      setSaveStatus('error');
    }
  };

  if (!role) {
    return (
      <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-8 text-center bg-[#141A28] rounded-2xl border border-slate-800/80">
        <FaLock className="w-12 h-12 text-slate-600 mb-4" />
        <h3 className="text-lg font-bold text-white mb-1">Pilih Peran Terlebih Dahulu</h3>
        <p className="text-sm text-slate-400 max-w-sm">
          Pilih salah satu peran di panel kiri untuk meninjau dan mengonfigurasi matriks hak akses.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[#141A28] rounded-2xl border border-slate-800/80 overflow-hidden shadow-xl flex flex-col">
      {/* Matrix Header */}
      <div className="p-5 border-b border-slate-800/60 bg-slate-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h3 className="text-lg font-bold text-white tracking-tight">
              Matriks Hak Akses: <span className="text-emerald-400">{role.name}</span>
            </h3>
            {isAdministrator && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 border border-amber-500/30 text-amber-400">
                <FaLock className="w-2.5 h-2.5" /> Full Superadmin
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Perubahan hak akses disimpan otomatis secara real-time ke sistem otorisasi.
          </p>
        </div>

        {/* Global Controls & Status */}
        <div className="flex items-center flex-wrap gap-3">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-slate-800/80 border border-slate-700/60">
            {saveStatus === 'saving' ? (
              <>
                <FaSpinner className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
                <span className="text-cyan-400">Menyimpan...</span>
              </>
            ) : saveStatus === 'error' ? (
              <>
                <FaExclamationCircle className="w-3.5 h-3.5 text-rose-400" />
                <span className="text-rose-400">Gagal Tersimpan</span>
              </>
            ) : (
              <>
                <FaCheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Tersimpan Otomatis</span>
              </>
            )}
          </div>

          {!isAdministrator && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleGlobalToggle(true)}
                disabled={isLoading}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-emerald-400 hover:text-white bg-emerald-500/10 hover:bg-emerald-600 border border-emerald-500/30 transition-colors disabled:opacity-50 cursor-pointer"
              >
                Aktifkan Semua
              </button>
              <button
                type="button"
                onClick={() => handleGlobalToggle(false)}
                disabled={isLoading}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700/60 transition-colors disabled:opacity-50 cursor-pointer"
              >
                Matikan Semua
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Matrix Body: Module Groups */}
      <div className="p-5 space-y-6 max-h-[calc(100vh-280px)] overflow-y-auto">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 animate-pulse space-y-3">
                <div className="w-32 h-4 rounded bg-slate-800" />
                <div className="w-full h-12 rounded bg-slate-800/60" />
              </div>
            ))}
          </div>
        ) : groups.length === 0 ? (
          <div className="py-12 text-center text-slate-500 text-sm">
            Belum ada grup modul yang terkonfigurasi di sistem.
          </div>
        ) : (
          groups.map((group) => {
            const modules = group.modules || [];

            return (
              <div
                key={group.id}
                className="rounded-xl border border-slate-800/80 bg-slate-900/30 overflow-hidden shadow-sm"
              >
                {/* Group Title Bar */}
                <div className="px-4 py-3 bg-slate-900/60 border-b border-slate-800/60 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                      {group.icon ? (
                        renderIconElement(group.icon, 'w-3.5 h-3.5 text-emerald-400')
                      ) : (
                        <FaFolder className="w-3.5 h-3.5 text-slate-400" />
                      )}
                    </div>
                    <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                      {group.name}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      ({modules.length} Modul)
                    </span>
                  </div>
                </div>

                {/* Modules Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800/60 text-slate-400 font-semibold bg-slate-900/20">
                        <th className="py-2.5 px-4">Nama Modul</th>
                        <th className="py-2.5 px-4 text-center w-24">Lihat</th>
                        <th className="py-2.5 px-4 text-center w-24">Tambah</th>
                        <th className="py-2.5 px-4 text-center w-24">Ubah</th>
                        <th className="py-2.5 px-4 text-center w-24">Hapus</th>
                        <th className="py-2.5 px-4 text-center w-20">Semua</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/40">
                      {modules.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-3 px-4 text-center text-slate-500">
                            Tidak ada modul dalam grup ini.
                          </td>
                        </tr>
                      ) : (
                        modules.map((module) => (
                          <React.Fragment key={module.id}>
                            <ModuleRow
                              module={module}
                              groupId={group.id}
                              isAdministrator={isAdministrator}
                              permissionsMap={permissionsMap}
                              onToggle={handleToggle}
                              onToggleRowAll={handleToggleRowAll}
                              level={1}
                            />
                            {/* Render Sub Modules if any */}
                            {(module.sub_modules || []).map((subModule) => (
                              <ModuleRow
                                key={subModule.id}
                                module={subModule}
                                groupId={group.id}
                                isAdministrator={isAdministrator}
                                permissionsMap={permissionsMap}
                                onToggle={handleToggle}
                                onToggleRowAll={handleToggleRowAll}
                                level={2}
                              />
                            ))}
                          </React.Fragment>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

interface ModuleRowProps {
  module: SystemModuleItem;
  groupId: string;
  isAdministrator: boolean;
  permissionsMap: Map<string, ModulePermissionState>;
  onToggle: (
    moduleId: string,
    groupId: string,
    action: 'can_read' | 'can_create' | 'can_update' | 'can_delete'
  ) => void;
  onToggleRowAll: (moduleId: string, groupId: string) => void;
  level?: number;
}

const ModuleRow = ({
  module,
  groupId,
  isAdministrator,
  permissionsMap,
  onToggle,
  onToggleRowAll,
  level = 1,
}: ModuleRowProps) => {
  const current = permissionsMap.get(module.id) || {
    can_read: isAdministrator,
    can_create: isAdministrator,
    can_update: isAdministrator,
    can_delete: isAdministrator,
  };

  const isAllChecked =
    current.can_read && current.can_create && current.can_update && current.can_delete;

  return (
    <tr className="hover:bg-slate-800/30 transition-colors">
      <td className="py-3 px-4">
        <div className={`flex items-center gap-2.5 ${level > 1 ? 'pl-6' : ''}`}>
          {level > 1 && <span className="text-slate-600 font-mono text-sm">└─</span>}
          <div className="w-6 h-6 rounded-md bg-slate-800 flex items-center justify-center flex-shrink-0 text-slate-300">
            {module.icon ? (
              renderIconElement(module.icon, 'w-3.5 h-3.5 text-slate-300')
            ) : (
              <span className="text-[10px]">📄</span>
            )}
          </div>
          <div>
            <span className="font-semibold text-slate-200">{module.name}</span>
            <span className="block text-[11px] font-mono text-slate-500">{module.path}</span>
          </div>
        </div>
      </td>

      {/* 4 Switch Toggles */}
      <td className="py-3 px-4 text-center">
        <SwitchButton
          checked={isAdministrator || current.can_read}
          disabled={isAdministrator}
          onChange={() => onToggle(module.id, groupId, 'can_read')}
        />
      </td>

      <td className="py-3 px-4 text-center">
        <SwitchButton
          checked={isAdministrator || current.can_create}
          disabled={isAdministrator}
          onChange={() => onToggle(module.id, groupId, 'can_create')}
        />
      </td>

      <td className="py-3 px-4 text-center">
        <SwitchButton
          checked={isAdministrator || current.can_update}
          disabled={isAdministrator}
          onChange={() => onToggle(module.id, groupId, 'can_update')}
        />
      </td>

      <td className="py-3 px-4 text-center">
        <SwitchButton
          checked={isAdministrator || current.can_delete}
          disabled={isAdministrator}
          onChange={() => onToggle(module.id, groupId, 'can_delete')}
        />
      </td>

      <td className="py-3 px-4 text-center">
        <button
          type="button"
          disabled={isAdministrator}
          onClick={() => onToggleRowAll(module.id, groupId)}
          title={isAllChecked ? 'Matikan semua izin baris ini' : 'Aktifkan semua izin baris ini'}
          className={`p-1.5 rounded-lg transition-colors ${
            isAllChecked
              ? 'text-emerald-400 hover:text-emerald-300 bg-emerald-500/10'
              : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
          } disabled:opacity-40 disabled:cursor-not-allowed`}
        >
          {isAllChecked ? <FaToggleOn className="w-5 h-5" /> : <FaToggleOff className="w-5 h-5" />}
        </button>
      </td>
    </tr>
  );
};

interface SwitchButtonProps {
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
}

const SwitchButton = ({ checked, disabled = false, onChange }: SwitchButtonProps) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={onChange}
      className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none disabled:cursor-not-allowed disabled:opacity-40 ${
        checked ? 'bg-emerald-600' : 'bg-slate-700'
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
          checked ? 'translate-x-4' : 'translate-x-0'
        }`}
      />
    </button>
  );
};
