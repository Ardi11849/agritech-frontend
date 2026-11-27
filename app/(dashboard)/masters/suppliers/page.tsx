import React from 'react';
import { SupplierListView } from '@/modules/masters/suppliers/views/SupplierListView';

export const metadata = {
  title: 'Master Pemasok & Vendor | AgriTech',
  description: 'Direktori rekanan vendor sarana produksi, produsen benih, dan penyedia perlengkapan kebun.',
};

export default function MasterSuppliersPage() {
  return <SupplierListView />;
}
