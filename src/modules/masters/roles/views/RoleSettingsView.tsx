'use client';

import React from 'react';
import { PageHeader } from '@/modules/core/components/ui/PageHeader';
import { FaPlus, FaSearch, FaShieldAlt } from 'react-icons/fa';
import { RoleCard } from '../components/RoleCard';
import { RoleModal } from '../components/RoleModal';
import { DeleteRoleModal } from '../components/DeleteRoleModal';
import { PermissionMatrix } from '../components/PermissionMatrix';
import { useRoleSettings } from '../hooks/useRoleSettings';

export const RoleSettingsView = () => {
  const {
    roles,
    groups,
    selectedRole,
    setSelectedRole,
    permissions,
    searchRole,
    setSearchRole,
    isLoadingRoles,
    filteredRoles,
    toastMessage,
    errorMessage,
    isRoleModalOpen,
    setIsRoleModalOpen,
    roleToEdit,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    roleToDelete,
    isSubmitting,
    isDeleting,
    refreshData,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleOpenDeleteModal,
    handleRoleFormSubmit,
    handleDeleteRoleConfirm,
    handleUpsertPermission,
  } = useRoleSettings();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-emerald-500 text-white font-medium text-sm shadow-xl shadow-emerald-500/20 flex items-center gap-2 animate-in slide-in-from-bottom-2 duration-200">
          <span>✓</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Global Error Banner */}
      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm flex items-center justify-between">
          <span>{errorMessage}</span>
          <button
            onClick={() => refreshData()}
            className="text-xs underline hover:text-white cursor-pointer"
          >
            Muat Ulang
          </button>
        </div>
      )}

      {/* Page Header */}
      <PageHeader
        title="Peran & Hak Akses (RBAC)"
        description="Kelola izin akses detail per modul (Lihat, Tambah, Ubah, Hapus) dengan pembaruan real-time."
        breadcrumbItems={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Pengaturan' },
          { label: 'Peran & Hak Akses' },
        ]}
        actions={[
          {
            label: 'Tambah Role Baru',
            icon: <FaPlus className="w-3.5 h-3.5" />,
            onClick: handleOpenCreateModal,
            variant: 'primary',
          },
        ]}
      />

      {/* Split-View Master-Detail Container */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* LEFT PANEL: Master Role List */}
        <div className="w-full lg:w-[320px] flex-shrink-0 space-y-4">
          <div className="bg-[#141A28] rounded-2xl border border-slate-800/80 p-4 space-y-4 shadow-xl">
            {/* Header & Counter */}
            <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
              <div className="flex items-center gap-2">
                <FaShieldAlt className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-bold text-white">Daftar Peran</h3>
              </div>
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700/60">
                {roles.length}
              </span>
            </div>

            {/* Search Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-500">
                <FaSearch className="w-3.5 h-3.5" />
              </span>
              <input
                type="text"
                value={searchRole}
                onChange={(e) => setSearchRole(e.target.value)}
                placeholder="Cari peran..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            {/* Role Cards List */}
            <div className="space-y-2.5 max-h-[calc(100vh-320px)] overflow-y-auto pr-1">
              {isLoadingRoles ? (
                <div className="space-y-2">
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 animate-pulse space-y-2"
                    >
                      <div className="w-24 h-4 rounded bg-slate-800" />
                      <div className="w-16 h-3 rounded bg-slate-800/60" />
                    </div>
                  ))}
                </div>
              ) : filteredRoles.length === 0 ? (
                <div className="py-8 text-center text-slate-500 text-xs">
                  Tidak ada peran yang cocok.
                </div>
              ) : (
                filteredRoles.map((role) => (
                  <RoleCard
                    key={role.id}
                    role={role}
                    isSelected={selectedRole?.id === role.id}
                    onSelect={(r) => setSelectedRole(r)}
                    onEdit={handleOpenEditModal}
                    onDelete={handleOpenDeleteModal}
                  />
                ))
              )}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Detail Permission Matrix */}
        <div className="flex-1 w-full">
          <PermissionMatrix
            role={selectedRole}
            groups={groups}
            permissions={permissions}
            onUpsertPermission={handleUpsertPermission}
          />
        </div>
      </div>

      {/* Modals */}
      <RoleModal
        isOpen={isRoleModalOpen}
        onClose={() => setIsRoleModalOpen(false)}
        onSubmit={handleRoleFormSubmit}
        roleToEdit={roleToEdit}
        isLoading={isSubmitting}
      />

      <DeleteRoleModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteRoleConfirm}
        role={roleToDelete}
        isLoading={isDeleting}
      />
    </div>
  );
};
