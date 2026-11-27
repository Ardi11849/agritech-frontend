'use client';

import React from 'react';
import {
  PageHeader,
  StatCard,
  DataTable,
  StatusBadge,
  ColumnDef,
} from '@/modules/core/components/ui';
import { FaPlus, FaUsers, FaUserCheck, FaUserTimes, FaShieldAlt, FaEdit, FaTrash, FaLock } from 'react-icons/fa';
import { UserItem } from '../types';
import { UserFormModal } from '../components/UserFormModal';
import { DeleteUserModal } from '../components/DeleteUserModal';
import { formatDate, getInitials } from '@/modules/core/utils';
import { useUsers, SUPERADMIN_ID } from '../hooks/useUsers';

export const UserListView = () => {
  const {
    users,
    roles,
    isLoading,
    toastMessage,
    errorMessage,
    currentUserId,
    stats,
    isFormModalOpen,
    setIsFormModalOpen,
    selectedUser,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    userToDelete,
    isSubmitting,
    isDeleting,
    loadData,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleOpenDeleteModal,
    handleFormSubmit,
    handleDeleteConfirm,
  } = useUsers();

  // DataTable column definitions
  const columns: ColumnDef<UserItem>[] = [
    {
      header: 'Pengguna',
      cell: (item) => {
        const initials = getInitials(item.name);
        const isSelf = currentUserId && item.id === currentUserId;
        const isSuperadmin = item.id === SUPERADMIN_ID;

        return (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 text-white font-bold flex items-center justify-center text-xs shadow-md border border-emerald-500/30 flex-shrink-0">
              {initials}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white tracking-wide">
                  {item.name}
                </span>
                {isSelf && (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    Anda
                  </span>
                )}
                {isSuperadmin && (
                  <span
                    title="Akun Superadmin Utama (Dilindungi)"
                    className="p-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400"
                  >
                    <FaLock className="w-2.5 h-2.5" />
                  </span>
                )}
              </div>
              <div className="text-xs text-slate-400 font-mono">@{item.username}</div>
            </div>
          </div>
        );
      },
    },
    {
      header: 'Email Perusahaan',
      cell: (item) => (
        <a
          href={`mailto:${item.email}`}
          className="text-xs text-slate-300 hover:text-emerald-400 transition-colors font-mono"
        >
          {item.email}
        </a>
      ),
    },
    {
      header: 'Peran / Role',
      cell: (item) => (
        <StatusBadge
          status="info"
          label={item.role_name || 'Tanpa Role'}
          dot={false}
          size="sm"
        />
      ),
    },
    {
      header: 'Status Akses',
      cell: (item) => (
        <StatusBadge
          status={item.is_active ? 'success' : 'danger'}
          label={item.is_active ? 'Aktif' : 'Nonaktif'}
          size="sm"
        />
      ),
    },
    {
      header: 'Terakhir Diperbarui',
      cell: (item) => (
        <span className="text-xs text-slate-400 font-mono">
          {formatDate(item.modify_at || item.created_at)}
        </span>
      ),
    },
    {
      header: 'Aksi',
      className: 'text-right',
      cell: (item) => {
        const isSelf = currentUserId && item.id === currentUserId;
        const isSuperadmin = item.id === SUPERADMIN_ID;
        const cannotDelete = isSelf || isSuperadmin;

        return (
          <div className="flex items-center justify-end gap-1.5">
            <button
              onClick={() => handleOpenEditModal(item)}
              title="Ubah data pengguna"
              className="p-2 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <FaEdit className="w-4 h-4" />
            </button>

            <button
              onClick={() => handleOpenDeleteModal(item)}
              disabled={Boolean(cannotDelete)}
              title={
                isSuperadmin
                  ? 'Akun Superadmin tidak dapat dihapus'
                  : isSelf
                  ? 'Anda tidak dapat menghapus akun Anda sendiri'
                  : 'Hapus pengguna'
              }
              className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <FaTrash className="w-4 h-4" />
            </button>
          </div>
        );
      },
    },
  ];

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
            onClick={() => loadData()}
            className="text-xs underline hover:text-white cursor-pointer"
          >
            Muat Ulang
          </button>
        </div>
      )}

      {/* Page Header */}
      <PageHeader
        title="Manajemen Pengguna"
        description="Kelola akun internal, penugasan role, dan kendali status akses sistem AgriTech."
        breadcrumbItems={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Master Data' },
          { label: 'Pengguna' },
        ]}
        actions={[
          {
            label: 'Tambah Pengguna',
            icon: <FaPlus className="w-3.5 h-3.5" />,
            onClick: handleOpenCreateModal,
            variant: 'primary',
          },
        ]}
      />

      {/* 4 Summary Metrics (StatCard) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Pengguna"
          value={`${stats.total} User`}
          icon={<FaUsers className="w-5 h-5" />}
          subtext="Terdaftar di sistem"
          loading={isLoading}
        />
        <StatCard
          title="Pengguna Aktif"
          value={`${stats.active} User`}
          icon={<FaUserCheck className="w-5 h-5" />}
          trend={{
            value: stats.activePercentage,
            isPositive: true,
            label: `${stats.activePercentage}% aktif`,
          }}
          subtext="Memiliki akses login"
          loading={isLoading}
        />
        <StatCard
          title="Pengguna Nonaktif"
          value={`${stats.inactive} User`}
          icon={<FaUserTimes className="w-5 h-5" />}
          status={stats.inactive > 0 ? 'warning' : 'optimal'}
          subtext={stats.inactive > 0 ? 'Perlu tinjauan akses' : 'Semua akun aktif'}
          loading={isLoading}
        />
        <StatCard
          title="Total Peran / Role"
          value={`${stats.totalRoles} Role`}
          icon={<FaShieldAlt className="w-5 h-5" />}
          subtext="Matriks RBAC terdaftar"
          loading={isLoading}
        />
      </div>

      {/* Data Table Section */}
      <DataTable<UserItem>
        columns={columns}
        data={users}
        isLoading={isLoading}
        searchPlaceholder="Cari nama, username, atau email pengguna..."
        emptyTitle="Belum Ada Pengguna Terdaftar"
        emptyDescription="Mulai daftarkan akun operator kebun atau agronomist ke dalam sistem."
      />

      {/* Form Modal (Tambah / Edit) */}
      <UserFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={selectedUser}
        roles={roles}
        isSubmitting={isSubmitting}
      />

      {/* Delete Confirmation Modal */}
      <DeleteUserModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        user={userToDelete}
        isDeleting={isDeleting}
      />
    </div>
  );
};
