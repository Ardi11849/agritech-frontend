import { LocationListView } from '@/modules/masters/locations/views/LocationListView';

export const metadata = {
  title: 'Lokasi Kebun & Greenhouse - AgriTech',
  description: 'Pusat tata kelola cabang operasional kebun, kompleks greenhouse, dan agregasi kapasitas lubang tanam.',
};

export default function MasterLocationsPage() {
  return <LocationListView />;
}
