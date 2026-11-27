'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { UserItem, CreateUserPayload, UpdateUserPayload } from '../types';
import { RoleItem } from '@/modules/masters/roles/types';
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  getRolesForDropdown,
} from '../services/user.service';
import { getCookie, extractErrorMessage } from '@/modules/core/utils';

// ID akun Superadmin bawaan seeder yang dilindungi dari penghapusan dan penonaktifan
export const SUPERADMIN_ID = '00000000-0000-0000-0000-000000000002';

export const useUsers = () => {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [roles, setRoles] = useState<RoleItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Modals state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserItem | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<UserItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Current logged in user ID from cookie (lazy init)
  const [currentUserId] = useState<string | null>(() => getCookie('user_id'));

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3500);
  };

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorMessage('');
      const [fetchedUsers, fetchedRoles] = await Promise.all([
        getUsers(),
        getRolesForDropdown(),
      ]);
      setUsers(fetchedUsers);
      setRoles(fetchedRoles);
    } catch (err: unknown) {
      console.error('Failed to load users/roles:', err);
      setErrorMessage('Gagal memuat data pengguna dari server. Pastikan koneksi backend aktif.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial fetch on mount
  useEffect(() => {
    let isMounted = true;
    Promise.all([getUsers(), getRolesForDropdown()])
      .then(([fetchedUsers, fetchedRoles]) => {
        if (isMounted) {
          setUsers(fetchedUsers);
          setRoles(fetchedRoles);
        }
      })
      .catch((err) => {
        console.error('Failed to load users/roles on mount:', err);
        if (isMounted) {
          setErrorMessage('Gagal memuat data pengguna dari server. Pastikan koneksi backend aktif.');
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Metrics computation (PRD Section 3.3)
  const stats = useMemo(() => {
    const total = users.length;
    const active = users.filter((u) => u.is_active).length;
    const inactive = total - active;
    const activePercentage = total > 0 ? Math.round((active / total) * 100) : 0;
    const totalRoles = roles.length;
    return { total, active, inactive, activePercentage, totalRoles };
  }, [users, roles]);

  const handleOpenCreateModal = () => {
    setSelectedUser(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (user: UserItem) => {
    setSelectedUser(user);
    setIsFormModalOpen(true);
  };

  const handleOpenDeleteModal = (user: UserItem) => {
    setUserToDelete(user);
    setIsDeleteModalOpen(true);
  };

  const handleFormSubmit = async (payload: CreateUserPayload | UpdateUserPayload) => {
    setIsSubmitting(true);
    try {
      if (selectedUser) {
        await updateUser(selectedUser.id, payload as UpdateUserPayload);
        showToast('Data pengguna berhasil diperbarui!');
      } else {
        await createUser(payload as CreateUserPayload);
        showToast('Pengguna baru berhasil ditambahkan!');
      }
      setIsFormModalOpen(false);
      await loadData();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!userToDelete) return;
    setIsDeleting(true);
    try {
      await deleteUser(userToDelete.id);
      showToast('Pengguna berhasil dihapus!');
      setIsDeleteModalOpen(false);
      setUserToDelete(null);
      await loadData();
    } catch (err: unknown) {
      alert(extractErrorMessage(err, 'Penghapusan ditolak oleh sistem keamanan.'));
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    users,
    roles,
    isLoading,
    toastMessage,
    errorMessage,
    currentUserId,
    stats,
    // Modals & Selection
    isFormModalOpen,
    setIsFormModalOpen,
    selectedUser,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    userToDelete,
    isSubmitting,
    isDeleting,
    // Handlers
    loadData,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleOpenDeleteModal,
    handleFormSubmit,
    handleDeleteConfirm,
  };
};
