'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  SystemGroupItem,
  SystemModuleItem,
  CreateGroupPayload,
  UpdateGroupPayload,
  CreateModulePayload,
  UpdateModulePayload,
} from '../types';
import {
  getModuleGroups,
  createGroup,
  updateGroup,
  deleteGroup,
  createModule,
  updateModule,
  deleteModule,
} from '../services/module.service';
import { extractErrorMessage } from '@/modules/core/utils';

export interface FlattenedModuleItem extends SystemModuleItem {
  level: number;
}

export const useModuleSettings = () => {
  const [activeTab, setActiveTab] = useState<'modules' | 'groups'>('modules');
  const [groups, setGroups] = useState<SystemGroupItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedGroupFilter, setSelectedGroupFilter] = useState<string>('all');
  const [toastMessage, setToastMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Modals state: Group
  const [isGroupModalOpen, setIsGroupModalOpen] = useState(false);
  const [groupToEdit, setGroupToEdit] = useState<SystemGroupItem | null>(null);
  const [isDeleteGroupModalOpen, setIsDeleteGroupModalOpen] = useState(false);
  const [groupToDelete, setGroupToDelete] = useState<SystemGroupItem | null>(null);

  // Modals state: Module
  const [isModuleModalOpen, setIsModuleModalOpen] = useState(false);
  const [moduleToEdit, setModuleToEdit] = useState<SystemModuleItem | null>(null);
  const [isDeleteModuleModalOpen, setIsDeleteModuleModalOpen] = useState(false);
  const [moduleToDelete, setModuleToDelete] = useState<SystemModuleItem | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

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
      const fetchedGroups = await getModuleGroups();
      setGroups(fetchedGroups);
    } catch (err) {
      console.error('Failed to load groups/modules:', err);
      setErrorMessage('Gagal memuat struktur navigasi dan modul sistem dari server.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load on mount
  useEffect(() => {
    let isMounted = true;
    getModuleGroups()
      .then((fetchedGroups) => {
        if (isMounted) {
          setGroups(fetchedGroups);
        }
      })
      .catch((err) => {
        console.error('Failed to load groups/modules on mount:', err);
        if (isMounted) {
          setErrorMessage('Gagal memuat struktur navigasi dan modul sistem dari server.');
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

  // Flatten all modules with group names and hierarchy level
  const { allModules, flattenedModules } = useMemo(() => {
    const rawList: SystemModuleItem[] = [];
    const flatList: FlattenedModuleItem[] = [];

    // Map parent names
    const moduleMap = new Map<string, string>();
    groups.forEach((g) => {
      (g.modules || []).forEach((m) => {
        moduleMap.set(m.id, m.name);
        (m.sub_modules || []).forEach((sm) => {
          moduleMap.set(sm.id, sm.name);
        });
      });
    });

    groups.forEach((group) => {
      if (selectedGroupFilter !== 'all' && group.id !== selectedGroupFilter) {
        return;
      }

      (group.modules || []).forEach((mod) => {
        const enrichedMod: FlattenedModuleItem = {
          ...mod,
          group_name: group.name,
          parent_name: mod.parent_id ? moduleMap.get(mod.parent_id) || 'Parent Modul' : undefined,
          level: 1,
        };
        rawList.push(enrichedMod);
        flatList.push(enrichedMod);

        (mod.sub_modules || []).forEach((sub) => {
          const enrichedSub: FlattenedModuleItem = {
            ...sub,
            group_name: group.name,
            parent_name: mod.name,
            level: 2,
          };
          rawList.push(enrichedSub);
          flatList.push(enrichedSub);
        });
      });
    });

    return { allModules: rawList, flattenedModules: flatList };
  }, [groups, selectedGroupFilter]);

  // Group items list for Tab 2
  const enrichedGroups = useMemo(() => {
    return groups.map((g) => {
      const directModulesCount = (g.modules || []).length;
      let subModulesCount = 0;
      (g.modules || []).forEach((m) => {
        subModulesCount += (m.sub_modules || []).length;
      });
      return {
        ...g,
        module_count: directModulesCount + subModulesCount,
      };
    });
  }, [groups]);

  // Handlers for Group
  const handleOpenCreateGroup = () => {
    setGroupToEdit(null);
    setIsGroupModalOpen(true);
  };

  const handleOpenEditGroup = (group: SystemGroupItem) => {
    setGroupToEdit(group);
    setIsGroupModalOpen(true);
  };

  const handleOpenDeleteGroup = (group: SystemGroupItem) => {
    setGroupToDelete(group);
    setIsDeleteGroupModalOpen(true);
  };

  const handleGroupSubmit = async (payload: CreateGroupPayload | UpdateGroupPayload) => {
    setIsSubmitting(true);
    try {
      if (groupToEdit) {
        await updateGroup(groupToEdit.id, payload as UpdateGroupPayload);
        showToast('Grup navigasi berhasil diperbarui!');
      } else {
        await createGroup(payload as CreateGroupPayload);
        showToast('Grup navigasi baru berhasil ditambahkan!');
      }
      setIsGroupModalOpen(false);
      await loadData();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteGroupConfirm = async () => {
    if (!groupToDelete) return;
    setIsDeleting(true);
    try {
      await deleteGroup(groupToDelete.id);
      showToast('Grup navigasi berhasil dihapus!');
      setIsDeleteGroupModalOpen(false);
      setGroupToDelete(null);
      await loadData();
    } catch (err: unknown) {
      alert(extractErrorMessage(err, 'Gagal menghapus grup navigasi.'));
    } finally {
      setIsDeleting(false);
    }
  };

  // Handlers for Module
  const handleOpenCreateModule = () => {
    setModuleToEdit(null);
    setIsModuleModalOpen(true);
  };

  const handleOpenEditModule = (mod: SystemModuleItem) => {
    setModuleToEdit(mod);
    setIsModuleModalOpen(true);
  };

  const handleOpenDeleteModule = (mod: SystemModuleItem) => {
    setModuleToDelete(mod);
    setIsDeleteModuleModalOpen(true);
  };

  const handleModuleSubmit = async (payload: CreateModulePayload | UpdateModulePayload) => {
    setIsSubmitting(true);
    try {
      if (moduleToEdit) {
        await updateModule(moduleToEdit.id, payload as UpdateModulePayload);
        showToast('Modul sistem berhasil diperbarui!');
      } else {
        await createModule(payload as CreateModulePayload);
        showToast('Modul sistem baru berhasil ditambahkan!');
      }
      setIsModuleModalOpen(false);
      await loadData();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteModuleConfirm = async () => {
    if (!moduleToDelete) return;
    setIsDeleting(true);
    try {
      await deleteModule(moduleToDelete.id);
      showToast('Modul sistem berhasil dihapus!');
      setIsDeleteModuleModalOpen(false);
      setModuleToDelete(null);
      await loadData();
    } catch (err: unknown) {
      alert(extractErrorMessage(err, 'Gagal menghapus modul sistem.'));
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    activeTab,
    setActiveTab,
    groups,
    isLoading,
    selectedGroupFilter,
    setSelectedGroupFilter,
    toastMessage,
    errorMessage,
    allModules,
    flattenedModules,
    enrichedGroups,
    // Modals: Group
    isGroupModalOpen,
    setIsGroupModalOpen,
    groupToEdit,
    isDeleteGroupModalOpen,
    setIsDeleteGroupModalOpen,
    groupToDelete,
    // Modals: Module
    isModuleModalOpen,
    setIsModuleModalOpen,
    moduleToEdit,
    isDeleteModuleModalOpen,
    setIsDeleteModuleModalOpen,
    moduleToDelete,
    isSubmitting,
    isDeleting,
    // Handlers
    loadData,
    handleOpenCreateGroup,
    handleOpenEditGroup,
    handleOpenDeleteGroup,
    handleGroupSubmit,
    handleDeleteGroupConfirm,
    handleOpenCreateModule,
    handleOpenEditModule,
    handleOpenDeleteModule,
    handleModuleSubmit,
    handleDeleteModuleConfirm,
  };
};
