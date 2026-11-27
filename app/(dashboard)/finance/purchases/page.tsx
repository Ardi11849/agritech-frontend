import { Metadata } from 'next';
import { PurchaseListView } from '@/modules/finance/purchases/views/PurchaseListView';

export const metadata: Metadata = {
  title: 'Pembelian & Pengadaan Sarana | AgriTech',
  description: 'Pencatatan nota pembelian sarana produksi, alokasi biaya HPP ke sesi tanam, dan auto-sync stok gudang.',
};

export default function PurchasesPage() {
  return <PurchaseListView />;
}
