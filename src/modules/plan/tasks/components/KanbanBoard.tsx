'use client';

import React from 'react';
import { FarmTask, TASK_STATUSES, TaskStatus } from '../types';
import { KanbanColumn } from './KanbanColumn';

interface KanbanBoardProps {
  tasks: FarmTask[];
  onOpenCreate: (status: TaskStatus) => void;
  onViewDetail: (task: FarmTask) => void;
  onEdit: (task: FarmTask) => void;
  onDelete: (task: FarmTask) => void;
  onQuickMove: (task: FarmTask, direction: 'prev' | 'next') => void;
}

export const KanbanBoard = ({
  tasks,
  onOpenCreate,
  onViewDetail,
  onEdit,
  onDelete,
  onQuickMove,
}: KanbanBoardProps) => {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4 pt-1 items-start scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
      {TASK_STATUSES.map((status) => {
        const columnTasks = tasks.filter((t) => t.status === status);
        return (
          <KanbanColumn
            key={status}
            status={status}
            tasks={columnTasks}
            onOpenCreate={onOpenCreate}
            onViewDetail={onViewDetail}
            onEdit={onEdit}
            onDelete={onDelete}
            onQuickMove={onQuickMove}
          />
        );
      })}
    </div>
  );
};
