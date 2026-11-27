// agritech-frontend/app/(dashboard)/reports/page.tsx
import { redirect } from 'next/navigation';

export default function ReportsIndexPage() {
  redirect('/reports/summary');
}
