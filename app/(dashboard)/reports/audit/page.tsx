// agritech-frontend/app/(dashboard)/reports/audit/page.tsx
import { Metadata } from 'next';
import { Suspense } from 'react';
import { AuditTrailView } from '@/modules/reports/audit/views/AuditTrailView';
import { AuditAction } from '@/modules/reports/types';

export const metadata: Metadata = {
  title: 'Audit Trail Aktivitas Sistem | AgriTech Aeroponik',
  description: 'Rekam jejak mutasi data, audit trigger, dan akuntabilitas keamanan sistem',
};

interface PageProps {
  searchParams: Promise<{
    module?: string;
    action?: string;
    username?: string;
  }>;
}

export default async function ReportsAuditPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;

  return (
    <Suspense fallback={<div className="p-6 text-slate-400 text-xs">Memuat Jejak Audit...</div>}>
      <AuditTrailView
        initialModule={resolvedParams.module}
        initialAction={resolvedParams.action as AuditAction | undefined}
        initialUsername={resolvedParams.username}
      />
    </Suspense>
  );
}
