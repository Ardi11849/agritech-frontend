'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  RoleItem,
  CreateRolePayload,
  UpdateRolePayload,
  RolePermissionItem,
  UpsertRolePermissionPayload,
} from '../types';
import { SystemGroupItem } from '@/modules/masters/modulesettings/types';
import {
  getRoles,
  createRole,
  updateRole,
  deleteRole,
  getPermissionsByRole,
  upsertRolePermission,
} from '../services/role.service';
import { getModuleGroups } from '@/modules/masters/modulesettings/services/module.service';
import { extractErrorMessage } from '@/modules/core/utils';

export const useRoleSettings = () => {
  const [roles, setRoles] = useState<RoleItem[]>([]);
  const [groups, setGroups] = useState<SystemGroupItem[]>([]);
  const [selectedRole, setSelectedRole] = useState<RoleItem | null>(null);
  const [permissions, setPermissions] = useState<RolePermissionItem[]>([]);

  const [searchRole, setSearchRole] = useState('');
  const [isLoadingRoles, setIsLoadingRoles] = useState(true);
  const [toastMessage, setToastMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Modals state
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [roleToEdit, setRoleToEdit] = useState<RoleItem | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [roleToDelete, setRoleToDelete] = useState<RoleItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3500);
  };

  // Re-fetch function after mutations
  const refreshData = useCallback(async () => {
    try {
      setIsLoadingRoles(true);
      setErrorMessage('');
      const [fetchedRoles, fetchedGroups] = await Promise.all([
        getRoles(),
        getModuleGroups(),
      ]);
      setRoles(fetchedRoles);
      setGroups(fetchedGroups);
      if (fetchedRoles.length > 0) {
        setSelectedRole((prev) => {
          if (!prev) return fetchedRoles[0];
          const found = fetchedRoles.find((r) => r.id === prev.id);
          return found || fetchedRoles[0];
        });
      }
    } catch (err) {
      console.error('Failed to load roles/groups:', err);
      setErrorMessage('Gagal memuat data peran atau navigasi sistem dari server.');
    } finally {
      setIsLoadingRoles(false);
    }
  }, []);

  // Initial load on mount
  useEffect(() => {
    let isMounted = true;
    Promise.all([getRoles(), getModuleGroups()])
      .then(([fetchedRoles, fetchedGroups]) => {
        if (isMounted) {
          setRoles(fetchedRoles);
          setGroups(fetchedGroups);
          if (fetchedRoles.length > 0) {
            setSelectedRole((prev) => {
              if (!prev) return fetchedRoles[0];
              const found = fetchedRoles.find((r) => r.id === prev.id);
              return found || fetchedRoles[0];
            });
          }
        }
      })
      .catch((err) => {
        console.error('Failed to load roles/groups on mount:', err);
        if (isMounted) {
          setErrorMessage('Gagal memuat data peran atau navigasi sistem dari server.');
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoadingRoles(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Load permissions whenever selectedRole changes
  useEffect(() => {
    if (!selectedRole) {
      return;
    }
    let isMounted = true;
    getPermissionsByRole(selectedRole.id)
      .then((perms) => {
        if (isMounted) {
          setPermissions(perms);
        }
      })
      .catch((err) => {
        console.error('Failed to load permissions:', err);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedRole]);

  // Search filter on roles list
  const filteredRoles = useMemo(() => {
    if (!searchRole.trim()) return roles;
    const lower = searchRole.toLowerCase();
    return roles.filter((r) => r.name.toLowerCase().includes(lower));
  }, [roles, searchRole]);

  const handleOpenCreateModal = () => {
    setRoleToEdit(null);
    setIsRoleModalOpen(true);
  };

  const handleOpenEditModal = (role: RoleItem) => {
    setRoleToEdit(role);
    setIsRoleModalOpen(true);
  };

  const handleOpenDeleteModal = (role: RoleItem) => {
    setRoleToDelete(role);
    setIsDeleteModalOpen(true);
  };

  const handleRoleFormSubmit = async (payload: CreateRolePayload | UpdateRolePayload) => {
    setIsSubmitting(true);
    try {
      if (roleToEdit) {
        const updated = await updateRole(roleToEdit.id, payload as UpdateRolePayload);
        showToast(`Role ${updated.name} berhasil diperbarui!`);
        if (selectedRole?.id === roleToEdit.id) {
          setSelectedRole(updated);
        }
      } else {
        const created = await createRole(payload as CreateRolePayload);
        showToast(`Role ${created.name} berhasil ditambahkan!`);
        setSelectedRole(created);
      }
      setIsRoleModalOpen(false);
      await refreshData();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteRoleConfirm = async () => {
    if (!roleToDelete) return;
    setIsDeleting(true);
    try {
      await deleteRole(roleToDelete.id);
      showToast(`Role ${roleToDelete.name} berhasil dihapus!`);
      setIsDeleteModalOpen(false);
      if (selectedRole?.id === roleToDelete.id) {
        setSelectedRole(null);
      }
      setRoleToDelete(null);
      await refreshData();
    } catch (err: unknown) {
      alert(extractErrorMessage(err, 'Gagal menghapus role. Pastikan tidak ada user yang menggunakan role ini.'));
    } finally {
      setIsDeleting(false);
    }
  };

  const handleUpsertPermission = async (payload: UpsertRolePermissionPayload) => {
    const saved = await upsertRolePermission(payload);
    setPermissions((prev) => {
      const idx = prev.findIndex((p) => p.module_id === saved.module_id);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = saved;
        return updated;
      }
      return [...prev, saved];
    });
  };

  return {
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
    // Modals state
    isRoleModalOpen,
    setIsRoleModalOpen,
    roleToEdit,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    roleToDelete,
    isSubmitting,
    isDeleting,
    // Handlers
    refreshData,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleOpenDeleteModal,
    handleRoleFormSubmit,
    handleDeleteRoleConfirm,
    handleUpsertPermission,
  };
};
