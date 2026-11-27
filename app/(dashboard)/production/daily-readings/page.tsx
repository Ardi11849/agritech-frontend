import { DailyReadingsOverviewView } from '@/modules/production/daily-readings/views/DailyReadingsOverviewView';

export const metadata = {
  title: 'Monitoring Data Harian | Agritech OS',
  description: 'Monitoring telemetri sensor hidroponik harian, kepatuhan input, dan kondisi nutrisi.',
};

export default function DailyReadingsPage() {
  return <DailyReadingsOverviewView />;
}
