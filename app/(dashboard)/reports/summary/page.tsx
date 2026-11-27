// agritech-frontend/app/(dashboard)/reports/summary/page.tsx
import { Metadata } from 'next';
import { SummaryReportView } from '@/modules/reports/summary/views/SummaryReportView';

export const metadata: Metadata = {
  title: 'Laporan Arus Kas & Buku Besar | AgriTech Aeroponik',
  description: 'Rekapitulasi keuangan kas masuk penjualan dan kas keluar belanja sarana produksi',
};

export default function ReportsSummaryPage() {
  return <SummaryReportView />;
}
