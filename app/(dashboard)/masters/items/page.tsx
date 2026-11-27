import React from 'react';
import { ItemListView } from '@/modules/masters/items/views/ItemListView';

export const metadata = {
  title: 'Master Barang & Kategori | AgriTech',
  description: 'Katalog sarana produksi pertanian, benih, nutrisi, media tanam, dan ambang batas minimum inventori.',
};

export default function MasterItemsPage() {
  return <ItemListView />;
}
