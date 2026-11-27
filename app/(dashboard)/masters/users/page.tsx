import { UserListView } from '@/modules/masters/users/views/UserListView';

export const metadata = {
  title: 'Manajemen Pengguna - AgriTech',
  description: 'Kelola akun operasional, penugasan role, dan status akses.',
};

export default function MasterUsersPage() {
  return <UserListView />;
}
