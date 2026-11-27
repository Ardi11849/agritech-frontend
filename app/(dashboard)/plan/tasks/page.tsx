import { Metadata } from 'next';
import { TaskKanbanView } from '@/modules/plan/tasks/views/TaskKanbanView';

export const metadata: Metadata = {
  title: 'Tugas & Kanban Kebun | AgriTech',
  description: 'Papan manajemen alur kerja tugas kebun cerdas 6 kolom dengan Story Points dan pelacakan tenggat.',
};

export default function TasksPage() {
  return <TaskKanbanView />;
}
