import { PlantListView } from '@/modules/masters/plant/views/PlantListView';

export const metadata = {
  title: 'Master Tanaman & Parameter Nutrisi - AgriTech',
  description: 'Katalog profil varietas tanaman aeroponik/hidroponik, kurva nutrisi PPM, dan target hasil panen.',
};

export default function MasterPlantPage() {
  return <PlantListView />;
}
