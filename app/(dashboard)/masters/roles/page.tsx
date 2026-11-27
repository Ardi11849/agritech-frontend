import { RoleSettingsView } from '@/modules/masters/roles/views/RoleSettingsView';

export const metadata = {
  title: 'Peran & Hak Akses (RBAC) - AgriTech',
  description: 'Kelola izin akses detail per modul (Lihat, Tambah, Ubah, Hapus) dengan pembaruan real-time.',
};

export default function RolesSettingsPage() {
  return <RoleSettingsView />;
}
