// agritech-frontend/app/(dashboard)/reports/ai-audit/page.tsx
import { Metadata } from 'next';
import { AiAuditDashboardView } from '@/modules/reports/ai-audit/views/AiAuditDashboardView';

export const metadata: Metadata = {
  title: 'AI Audit Intelligence & Deteksi Anomali | AgriTech Aeroponik',
  description: 'Pemindaian cerdas deviasi harga beli, kebocoran HPP, dan kesehatan stok gudang',
};

export default function ReportsAiAuditPage() {
  return <AiAuditDashboardView />;
}
