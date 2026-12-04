import { MainLayout } from '@/modules/core/layouts/MainLayout';
import { LandingView } from '@/modules/landing/views/LandingView';

export default function Home() {
  return (
    <MainLayout>
      <LandingView />
    </MainLayout>
  );
}
