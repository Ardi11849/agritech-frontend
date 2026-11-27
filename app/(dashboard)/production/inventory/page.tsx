import React from 'react';
import { InventoryDashboardView } from '@/modules/production/inventory/views/InventoryDashboardView';

export const metadata = {
  title: 'Inventori & Buku Besar Gudang | AgriTech',
  description: 'Monitoring posisi saldo stok riil, pencatatan mutasi transaksi, dan valuasi rata-rata moving average.',
};

export default function InventoryPage() {
  return <InventoryDashboardView />;
}
