'use client';

import { useState, useEffect, useCallback } from 'react';
import { triggerGlobalToast } from '@/modules/core/context/ToastContext';
import {
  FarmTask,
  TaskKpi,
  TaskStatus,
  TaskPriority,
  CreateTaskPayload,
  UpdateTaskPayload,
  TASK_STATUSES,
} from '../types';
import * as taskService from '../services/task.service';
import { get } from '@/modules/core/api/axios';

const INITIAL_KPI: TaskKpi = {
  total_tasks: 0,
  completed_tasks: 0,
  overdue_tasks: 0,
  completion_rate_percent: 0,
  total_story_points: 0,
  completed_story_points: 0,
  story_point_velocity_percent: 0,
};

export interface DropdownUser {
  id: string;
  name: string;
  username: string;
}

export interface DropdownSession {
  id: string;
  session_name: string;
}

export interface DropdownSop {
  id: string;
  title: string;
  version: number;
}

export function useTasks() {
  const [tasks, setTasks] = useState<FarmTask[]>([]);
  const [kpi, setKpi] = useState<TaskKpi>(INITIAL_KPI);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'Semua'>('Semua');
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | 'Semua'>('Semua');
  const [assignedToFilter, setAssignedToFilter] = useState<string>('Semua');
  const [sessionIdFilter, setSessionIdFilter] = useState<string>('Semua');
  const [overdueOnly, setOverdueOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'kanban' | 'table'>('kanban');

  // Modals
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [initialStatusForNewTask, setInitialStatusForNewTask] = useState<TaskStatus>('Open');
  const [editingTask, setEditingTask] = useState<FarmTask | null>(null);
  const [detailTask, setDetailTask] = useState<FarmTask | null>(null);
  const [deletingTask, setDeletingTask] = useState<FarmTask | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Dropdown options (resiliently loaded with Promise.allSettled)
  const [users, setUsers] = useState<DropdownUser[]>([]);
  const [sessions, setSessions] = useState<DropdownSession[]>([]);
  const [sops, setSops] = useState<DropdownSop[]>([]);

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await taskService.getTasks({
        status: statusFilter,
        priority: priorityFilter,
        assigned_to: assignedToFilter,
        session_id: sessionIdFilter,
        overdue_only: overdueOnly,
        search: searchQuery.trim() || undefined,
      });
      setTasks(res.items || []);
      setKpi(res.kpi || INITIAL_KPI);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal memuat daftar tugas';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, [statusFilter, priorityFilter, assignedToFilter, sessionIdFilter, overdueOnly, searchQuery]);

  useEffect(() => {
    let isMounted = true;
    taskService
      .getTasks({
        status: statusFilter,
        priority: priorityFilter,
        assigned_to: assignedToFilter,
        session_id: sessionIdFilter,
        overdue_only: overdueOnly,
        search: searchQuery.trim() || undefined,
      })
      .then((res) => {
        if (!isMounted) return;
        setTasks(res.items || []);
        setKpi(res.kpi || INITIAL_KPI);
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        const msg = err instanceof Error ? err.message : 'Gagal memuat daftar tugas';
        setError(msg);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [statusFilter, priorityFilter, assignedToFilter, sessionIdFilter, overdueOnly, searchQuery]);

  // Load dropdown options once with Promise.allSettled for maximum resilience
  useEffect(() => {
    let isMounted = true;
    const loadDropdownOptions = async () => {
      const results = await Promise.allSettled([
        get<{ data: DropdownUser[] }>('/api/v1/masters/users'),
        get<{ data: { items?: DropdownSession[] } | DropdownSession[] }>('/api/v1/production/sessions'),
        get<{ data: { items?: DropdownSop[] } | DropdownSop[] }>('/api/v1/plan/sops'),
      ]);

      if (!isMounted) return;

      if (results[0].status === 'fulfilled') {
        const uData = results[0].value.data;
        setUsers(Array.isArray(uData) ? uData : (uData as { items?: DropdownUser[] }).items || []);
      }

      if (results[1].status === 'fulfilled') {
        const sData = results[1].value.data;
        setSessions(Array.isArray(sData) ? sData : (sData as { items?: DropdownSession[] }).items || []);
      }

      if (results[2].status === 'fulfilled') {
        const sopData = results[2].value.data;
        setSops(Array.isArray(sopData) ? sopData : (sopData as { items?: DropdownSop[] }).items || []);
      }
    };

    loadDropdownOptions();

    return () => {
      isMounted = false;
    };
  }, []);

  // Quick Move Kanban Column with Optimistic UI Update
  const handleQuickMove = async (task: FarmTask, direction: 'prev' | 'next') => {
    const currentIndex = TASK_STATUSES.indexOf(task.status);
    if (currentIndex === -1) return;

    const targetIndex = direction === 'prev' ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= TASK_STATUSES.length) return;

    const newStatus = TASK_STATUSES[targetIndex];

    // Optimistic Update
    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, status: newStatus } : t))
    );

    try {
      await taskService.updateTaskStatus(task.id, { status: newStatus });
      await fetchTasks();
    } catch {
      // Rollback on error
      setTasks((prev) =>
        prev.map((t) => (t.id === task.id ? { ...t, status: task.status } : t))
      );
      triggerGlobalToast({ type: 'error', message: 'Gagal memindahkan status tugas di server.' });
    }
  };

  const handleOpenCreate = (defaultStatus: TaskStatus = 'Open') => {
    setInitialStatusForNewTask(defaultStatus);
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (task: FarmTask) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleSaveTask = async (payload: CreateTaskPayload | UpdateTaskPayload) => {
    setIsSubmitting(true);
    try {
      if (editingTask) {
        await taskService.updateTask(editingTask.id, payload);
      } else {
        await taskService.createTask(payload);
      }
      handleCloseForm();
      await fetchTasks();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan tugas';
      throw new Error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingTask) return;
    setIsSubmitting(true);
    try {
      await taskService.deleteTask(deletingTask.id);
      setDeletingTask(null);
      await fetchTasks();
    } catch (err: unknown) {
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    tasks,
    kpi,
    isLoading,
    error,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    assignedToFilter,
    setAssignedToFilter,
    sessionIdFilter,
    setSessionIdFilter,
    overdueOnly,
    setOverdueOnly,
    searchQuery,
    setSearchQuery,
    viewMode,
    setViewMode,
    isFormOpen,
    initialStatusForNewTask,
    editingTask,
    detailTask,
    setDetailTask,
    deletingTask,
    setDeletingTask,
    isSubmitting,
    users,
    sessions,
    sops,
    fetchTasks,
    handleQuickMove,
    handleOpenCreate,
    handleOpenEdit,
    handleCloseForm,
    handleSaveTask,
    handleConfirmDelete,
  };
}
