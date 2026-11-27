import React from 'react';
import { CustomerListView } from '@/modules/masters/customers/views/CustomerListView';

export const metadata = {
  title: 'Master Pelanggan & Mitra Pembeli | AgriTech',
  description: 'Direktori segmen pembeli B2B, Horeka, supermarket, reseller, & konsumen hasil panen kebun.',
};

export default function MasterCustomersPage() {
  return <CustomerListView />;
}
