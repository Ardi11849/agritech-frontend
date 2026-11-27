import { SessionListView } from '@/modules/production/sessions/views/SessionListView';

export const metadata = {
  title: 'Siklus Sesi Tanam | Agritech OS',
  description: 'Kelola sesi tanam hidroponik, tracking HST, dan pencatatan hasil panen.',
};

export default function SessionsPage() {
  return <SessionListView />;
}
