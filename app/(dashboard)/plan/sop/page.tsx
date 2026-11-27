import { Metadata } from 'next';
import { SOPListView } from '@/modules/plan/sop/views/SOPListView';

export const metadata: Metadata = {
  title: 'Standard Operating Procedures (SOP) | AgriTech',
  description: 'Repositori standar kerja dan panduan operasional budidaya kebun berstruktur versi.',
};

export default function SOPPage() {
  return <SOPListView />;
}
