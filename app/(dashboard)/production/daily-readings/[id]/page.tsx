import { SessionDailyReadingsDetailView } from '@/modules/production/daily-readings/views/SessionDailyReadingsDetailView';

export const metadata = {
  title: 'Riwayat Data Harian Sesi | Agritech OS',
  description: 'Detail pencatatan sensor harian dan evaluasi diagnostik target pertumbuhan.',
};

export default async function SessionDailyReadingsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  return <SessionDailyReadingsDetailView sessionId={resolvedParams.id} />;
}
