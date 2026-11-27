import React, { ReactNode } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

interface MainLayoutProps {
  children: ReactNode;
  hideNavbar?: boolean;
  hideFooter?: boolean;
}

export const MainLayout = ({ children, hideNavbar = false, hideFooter = false }: MainLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B1121] text-slate-100 selection:bg-emerald-500/30">
      {!hideNavbar && <Navbar />}
      <main className={`flex-grow ${!hideNavbar ? 'pt-16' : ''}`}>
        {children}
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
};
