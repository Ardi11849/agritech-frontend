import { LoginView } from '@/modules/auth/views/LoginView';
import { MainLayout } from '@/modules/core/layouts/MainLayout';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login - AgriTech',
  description: 'Sign in to your AgriTech dashboard',
};

export default function LoginPage() {
  return (
    <MainLayout hideNavbar hideFooter>
      <LoginView />
    </MainLayout>
  );
}
