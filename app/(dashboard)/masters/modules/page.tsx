import { ModuleSettingsView } from '@/modules/masters/modulesettings/views/ModuleSettingsView';

export const metadata = {
  title: 'Manajemen Modul & Navigasi - AgriTech',
  description: 'Konfigurasi grup navigasi, sub-modul berjenjang, dan pratinjau ikon dinamis.',
};

export default function ModulesSettingsPage() {
  return <ModuleSettingsView />;
}
