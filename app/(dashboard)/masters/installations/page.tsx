import { InstallationListView } from '@/modules/masters/installations/views/InstallationListView';

export const metadata = {
  title: 'Unit Instalasi Tanam - AgriTech',
  description: 'Manajemen unit meja hidroponik, piramida aeroponik, dan kesiapan kapasitas lubang tanam operasional.',
};

export default function MasterInstallationsPage() {
  return <InstallationListView />;
}
