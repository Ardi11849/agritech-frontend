'use client';

import React from 'react';
import { FaShieldAlt, FaLock, FaEdit, FaTrash } from 'react-icons/fa';
import { RoleItem } from '../types';

export const DEFAULT_ADMIN_ROLE_ID = '00000000-0000-0000-0000-000000000001';

export interface RoleCardProps {
  role: RoleItem;
  isSelected: boolean;
  onSelect: (role: RoleItem) => void;
  onEdit: (role: RoleItem) => void;
  onDelete: (role: RoleItem) => void;
}

export const RoleCard = ({
  role,
  isSelected,
  onSelect,
  onEdit,
  onDelete,
}: RoleCardProps) => {
  const isProtectedAdmin = role.id === DEFAULT_ADMIN_ROLE_ID || role.name === 'ADMINISTRATOR';

  return (
    <div
      onClick={() => onSelect(role)}
      className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 group relative ${
        isSelected
          ? 'bg-emerald-500/10 border-emerald-500/50 shadow-lg shadow-emerald-500/5 ring-1 ring-emerald-500/30'
          : 'bg-[#141A28] border-slate-800/80 hover:border-slate-700 hover:bg-slate-800/40'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
              isSelected
                ? 'bg-emerald-500/20 text-emerald-400'
                : 'bg-slate-800 text-slate-400 group-hover:text-slate-300'
            }`}
          >
            <FaShieldAlt className="w-4 h-4" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-white tracking-wide">
                {role.name}
              </h4>
              {isProtectedAdmin && (
                <span
                  title="Role Administrator dilindungi sistem"
                  className="p-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400"
                >
                  <FaLock className="w-2.5 h-2.5" />
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 mt-1">
              <span
                className={`inline-block w-2 h-2 rounded-full ${
                  role.is_active ? 'bg-emerald-400' : 'bg-rose-400'
                }`}
              />
              <span className="text-[11px] text-slate-400">
                {role.is_active ? 'Aktif' : 'Nonaktif'}
              </span>
              {typeof role.user_count === 'number' && (
                <span className="text-[11px] text-slate-500">
                  • {role.user_count} Pengguna
                </span>
              )}
            </div>
          </div>
        </div>

        {isSelected && (
          <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
            Terpilih <span className="text-emerald-500">▶</span>
          </span>
        )}
      </div>

      {/* Role Actions */}
      <div className="mt-3 pt-3 border-t border-slate-800/60 flex items-center justify-between">
        <span className="text-[10px] text-slate-500 truncate max-w-[150px]">
          ID: {role.id.slice(0, 8)}...
        </span>

        <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => onEdit(role)}
            disabled={isProtectedAdmin}
            title={isProtectedAdmin ? 'Role Administrator tidak dapat diubah namanya' : 'Ubah nama role'}
            className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <FaEdit className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onDelete(role)}
            disabled={isProtectedAdmin}
            title={isProtectedAdmin ? 'Role Administrator dilindungi sistem' : 'Hapus role'}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <FaTrash className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
