export const TASK_STATUSES = [
  'Open',
  'Set Story Point',
  'In Progress',
  'Resolve',
  'In Review',
  'Complete',
] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

export const TASK_PRIORITIES = ['Low', 'Medium', 'High'] as const;
export type TaskPriority = (typeof TASK_PRIORITIES)[number];

export interface FarmTask extends Record<string, unknown> {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  story_points: number;
  due_date: string | null;
  is_overdue: boolean;
  assigned_to: string | null;
  assigned_username: string | null;
  assigned_name: string | null;
  session_id: string | null;
  session_name: string | null;
  sop_id: string | null;
  sop_title: string | null;
  completed_at: string | null;
  created_at: string;
  created_by: string;
  modify_at: string;
  modify_by: string;
}

export interface TaskKpi {
  total_tasks: number;
  completed_tasks: number;
  overdue_tasks: number;
  completion_rate_percent: number;
  total_story_points: number;
  completed_story_points: number;
  story_point_velocity_percent: number;
}

export interface TaskListResponse {
  kpi: TaskKpi;
  items: FarmTask[];
}

export interface TaskListQuery {
  status?: TaskStatus | 'Semua';
  priority?: TaskPriority | 'Semua';
  assigned_to?: string;
  session_id?: string;
  sop_id?: string;
  overdue_only?: boolean;
  search?: string;
  date?: string;
  sort_order?: 'asc' | 'desc';
}

export interface CreateTaskPayload extends Record<string, unknown> {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  story_points?: number;
  due_date?: string | null;
  assigned_to?: string | null;
  session_id?: string | null;
  sop_id?: string | null;
}

export type UpdateTaskPayload = CreateTaskPayload;

export interface UpdateTaskStatusPayload extends Record<string, unknown> {
  status: TaskStatus;
  story_points?: number;
}
