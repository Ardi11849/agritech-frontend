import { Metadata } from 'next';
import { SaleListView } from '@/modules/finance/sales/views/SaleListView';

export const metadata: Metadata = {
  title: 'Penjualan Hasil Panen & Piutang | AgriTech',
  description: 'Pencatatan transaksi penjualan panen, monitoring piutang dagang, dan subsidi ongkos kirim.',
};

export default function SalesPage() {
  return <SaleListView />;
}
